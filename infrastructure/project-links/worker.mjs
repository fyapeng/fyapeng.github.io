// Routes are limited to the former project URLs and reader directory on fyapeng.com.
const sites = new Map(Object.entries({
  ume: "理解现代经济学", senlab: "文献星图", nber: "NBER Weekly", top5papers: "五大期刊",
  healthecon: "健康经济学研究观察", "senecon-see": "结构估计导论", "senecon-ote": "最优运输理论",
  cuelab: "CueLab", "wechat-editor": "公众号排版编辑器", liuren: "小六壬起卦",
  liuyao: "六爻排盘", xliuren: "小六壬起卦", senfate: "命理", fate: "命理",
  med: "申椿诊疗手册", ocw: "公开课", methods: "研究方法", senecon: "申椿经济学",
  sheng: "生", lao: "老", bing: "病", si: "死", life: "生活",
}));
const withBrowserData = new Set(["ume", "wechat-editor", "nber"]);
const launch = Date.parse("2026-12-01T12:31:37Z");
const cutoff = launch + 90 * 24 * 60 * 60 * 1000;
const displayDate = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai", year: "numeric", month: "long", day: "numeric",
  hour: "2-digit", minute: "2-digit", hour12: false,
}).format(cutoff);

// Only offer the known application's local export. No browser data is transmitted.
const exportScript = `
  const link = document.querySelector("#continue");
  const target = new URL(link.href);
  target.hash = location.hash;
  link.href = target.href;
  const backup = document.querySelector("#backup");
  if (backup) {
    try {
      const files = [];
      const site = backup.dataset.site;
      if (site === "ume") {
        const data = localStorage.getItem("ume-reading-progress-v1");
        if (data) files.push(["ume-progress.json", data]);
      } else if (site === "wechat-editor") {
        const saved = JSON.parse(localStorage.getItem("wechat-article-editor-v1") || "{}");
        if (saved.markdown) files.push(["wechat-draft.md", saved.markdown]);
      } else if (site === "nber") {
        const draft = localStorage.getItem("nber-wechat-editor-content-v4");
        if (draft) files.push(["nber-draft.md", draft]);
        const issues = localStorage.getItem("nber-wechat-editor-issues-v5");
        if (issues) files.push(["nber-issues.json", issues]);
      }
      for (const [name, content] of files) {
        const anchor = document.createElement("a");
        anchor.href = URL.createObjectURL(new Blob([content], { type: "application/octet-stream" }));
        anchor.download = name;
        anchor.textContent = "保存 " + name;
        backup.append(anchor, document.createTextNode(" "));
        backup.hidden = false;
      }
    } catch { /* Storage can be unavailable in private browsing. */ }
  }`;
function escapeAttribute(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
export function handle(request, now = Date.now()) {
  const old = new URL(request.url);
  const personalPath = old.hostname === "fyapeng.com";
  const project = personalPath ? old.pathname.split("/")[1] : old.hostname.split(".")[0];
  if (personalPath && project === "sencium") {
    const destination = new URL("https://sencium.org");
    destination.pathname = old.pathname.slice("/sencium".length) || "/";
    destination.search = old.search;
    return Response.redirect(destination.href, 308);
  }
  if (!sites.has(project) || (!personalPath && old.hostname !== project + ".fyapeng.com")) return null;
  if (personalPath && /^\/senfate\/api(?:\/|$)/.test(old.pathname)) return null;
  const target = new URL("https://" + (project === "senfate" ? "fate" : project) + ".sencium.org");
  target.pathname = personalPath ? old.pathname.slice(project.length + 1) || "/" : old.pathname;
  target.search = old.search;
  // Existing books and external citations retain their full destination, including URL fragments inherited by browsers.
  // Keep the promised local export window only for apps with saved browser data.
  if (!withBrowserData.has(project)) return Response.redirect(target.href, 301);
  const isPage = !/\/[^/]*\.[^/]+$/.test(target.pathname) || /\.html?$/i.test(target.pathname);
  const accept = request.headers.get("Accept") || "*/*";
  if (now >= cutoff || !isPage || !/text\/html|\*\/\*/i.test(accept) || !["GET", "HEAD"].includes(request.method)) {
    return new Response(null, { status: now >= cutoff ? 308 : 307, headers: {
      Location: target.href, "Cache-Control": now >= cutoff ? "public, max-age=86400" : "no-store",
    }});
  }
  const backup = withBrowserData.has(project)
    ? '<p id="backup" data-site="' + project + '" hidden>此浏览器在旧网址保存过内容，可先下载备份。<br></p>' : "";
  const title = sites.get(project);
  const href = escapeAttribute(target.href);
  const html = `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}已迁址</title><link rel="canonical" href="${href}">
<style>body{max-width:36rem;margin:15vh auto;padding:0 1.4rem;font:1.05rem/1.8 system-ui,sans-serif;color:#183536}h1{font:600 1.8rem/1.3 system-ui,sans-serif}a{color:#075b58;overflow-wrap:anywhere}#continue{display:inline-block;padding:.55rem 1rem;background:#105650;color:white;border-radius:.35rem;text-decoration:none}small{color:#465a59}</style>
<main><h1>${title}已迁至新网址</h1><p>请将书签更新为 <a href="${href}" id="address">${href}</a>。</p>
<p><a id="continue" href="${href}">前往对应页面</a></p>${backup}
<p><small>北京时间 ${displayDate} 起，旧链接将自动跳转至对应页面。</small></p></main>
<script>${exportScript}
document.querySelector("#address").href = target.href;
document.querySelector("#address").textContent = target.href;</script></html>`;
  return new Response(request.method === "HEAD" ? null : html, { headers: {
    "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store",
    "Referrer-Policy": "no-referrer", "X-Robots-Tag": "noindex, follow", "X-Content-Type-Options": "nosniff",
  }});
}
export default { fetch(request) { return handle(request) || fetch(request); } };
