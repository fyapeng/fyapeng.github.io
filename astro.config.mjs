import { defineConfig } from "astro/config";
import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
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
          const versions = new Map();
          for (const file of ["cv_en.pdf", "cv_zh.pdf"]) {
            const pdf = new URL("files/" + file, dir);
            await copyFile(pdf, new URL("assets/cv/" + file, dir));
            versions.set("/files/" + file, createHash("sha256").update(await readFile(pdf)).digest("hex").slice(0, 12));
          }
          // Keep stable PDF endpoints, but bypass cached older editions on download.
          for (const page of ["index.html", "research/index.html", "zh/index.html", "404.html", "cv/index.html", "cv.html", "en/cv.html"]) {
            const url = new URL(page, dir);
            const html = await readFile(url, "utf8");
            const updated = html.replace(/(href="|url=)(\/files\/cv_(?:en|zh)\.pdf)(?=")/gi,
              (_, prefix, path) => prefix + path + "?v=" + versions.get(path));
            if (html !== updated) await writeFile(url, updated);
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
