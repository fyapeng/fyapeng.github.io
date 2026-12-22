import { defineConfig } from "astro/config";
import { copyFile, mkdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import sitemap from "@astrojs/sitemap";

// Pages from earlier versions of the site; send visitors and search engines to the new homepage.
const legacy = [
  "/bio/",
  "/recent-research/",
  "/essays/",
  "/essays/heterogeneity-model-misspecification/",
  "/essays/heterogeneous-did-weights/",
  "/essays/optimal-transport-in-economics/",
  "/unwritten/",
  "/senecon/"
];

export default defineConfig({
  site: "https://fyapeng.com",
  output: "static",
  trailingSlash: "always",
  redirects: {
    ...Object.fromEntries(legacy.map((path) => [path, "/"])),
    "/cv/": "/files/cv_en.pdf", "/en/research/": "/research/"
  },
  integrations: [
    {
      name: "handwriting-fonts",
      hooks: {
        "astro:server:setup"() { prepareFonts("--dev"); },
        "astro:build:done"({ dir }) { prepareFonts(fileURLToPath(dir)); }
      }
    },
    {
      name: "legacy-cv-links",
      hooks: {
        async "astro:build:done"({ dir }) {
          // GitHub Pages serves the former PDF URLs directly. Keep just one source per language.
          await mkdir(new URL("assets/cv/", dir), { recursive: true });
          for (const file of ["cv_en.pdf", "cv_zh.pdf"]) {
            await copyFile(new URL("files/" + file, dir), new URL("assets/cv/" + file, dir));
          }
        }
      }
    },
    sitemap({
      filter: (page) => ["/", "/research/", "/zh/"].includes(new URL(page).pathname),
      i18n: { defaultLocale: "en", locales: { zh: "zh-CN", en: "en" } }
    })
  ]
});

function prepareFonts(target) {
  const local = join(homedir(), "miniforge3", "envs", "codex", "python.exe");
  const python = process.env.FONT_PYTHON || (process.platform === "win32"
    ? (existsSync(local) ? local : "python")
    : "python3");
  execFileSync(python, ["scripts/prepare_fonts.py", target], { stdio: "inherit" });
}
