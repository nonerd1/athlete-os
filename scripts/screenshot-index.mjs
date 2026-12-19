// Writes screenshots/index.html: every capture, grouped by page, iPhone and Mac side by side per theme.
import fs from "node:fs";
import path from "node:path";

const root = "screenshots";
const themes = ["glass", "calm", "editorial", "night"];
const pages = fs.readdirSync(path.join(root, "mac", "glass")).filter((f) => f.endsWith(".png")).sort();
const empty = fs.existsSync(path.join(root, "empty")) ? fs.readdirSync(path.join(root, "empty")).sort() : [];
const label = (f) => f.replace(/^\d+-/, "").replace(".png", "").replace(/-/g, " ");

const section = (p) => `
<section id="${p}"><h2>${label(p)}</h2>
${themes.map((t) => `<div class="row"><h3>${t}</h3>
  <a href="iphone/${t}/${p}"><img loading="lazy" class="phone" src="iphone/${t}/${p}" alt="${label(p)}, ${t}, iPhone"></a>
  <a href="mac/${t}/${p}"><img loading="lazy" class="mac" src="mac/${t}/${p}" alt="${label(p)}, ${t}, Mac"></a></div>`).join("")}
</section>`;

const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>Athlete OS · Phase 0 screenshots</title>
<style>
body{font:15px/1.5 system-ui,sans-serif;margin:0;background:#15181c;color:#e9ecef}
header{position:sticky;top:0;background:#15181ce6;padding:12px 24px;border-bottom:1px solid #2a2f36;z-index:1}
nav a{color:#9fc8ff;margin-right:14px;white-space:nowrap}
main{padding:0 24px 64px}h2{margin:40px 0 8px;text-transform:capitalize}h3{width:90px;margin:0;font-size:13px;color:#a3a9b0;text-transform:capitalize}
.row{display:flex;gap:16px;align-items:flex-start;margin:12px 0}
img{border:1px solid #2a2f36;border-radius:6px;display:block;max-height:900px;object-fit:cover;object-position:top}
.phone{width:260px}.mac{width:820px}.empty img{width:260px}
</style>
<header><strong>Athlete OS · Phase 0 review set</strong> · iPhone 390×844 (left) and Mac 1440×900 (right), demo data, Tue Mar 9 2027. Click any image for full size.<br>
<nav>${pages.map((p) => `<a href="#${p}">${label(p)}</a>`).join("")}<a href="#empty">empty states</a></nav></header>
<main>${pages.map(section).join("")}
<section id="empty" class="empty"><h2>Empty states (demo off, real date)</h2><div class="row" style="flex-wrap:wrap">
${empty.map((f) => `<a href="empty/${f}"><img loading="lazy" src="empty/${f}" alt="${f}"></a>`).join("")}</div></section></main></html>`;
fs.writeFileSync(path.join(root, "index.html"), html);
console.log(`screenshots/index.html: ${pages.length} pages × ${themes.length} themes × 2 sizes + ${empty.length} empty states`);
