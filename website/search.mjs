import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { questions } from "./questions.mjs";
const json = (file) => JSON.parse(readFileSync(file, "utf8"));
const { skills } = json("catalog.json"),
  guides = json("guides.json");
const escape = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const schema = (data) =>
  '<script type="application/ld+json">' +
  JSON.stringify(data).replaceAll("<", "\\u003c") +
  "</script>";
const pages = "https://harshmakwana17.github.io/corekit/";
export function landing(html, out) {
  const hosted = out === "../dist";
  const site = hosted ? productionURL() : pages;
  const studio = out === "dist" ? pages + "studio/" : "./studio/";
  const targets = skills.map((s) =>
    hosted ? "./skills/" + s.slug + "/" : studio + "#skill/" + s.slug,
  );
  const graph = [
    {
      "@type": "WebSite",
      name: "CoreKit",
      url: site,
      author: {
        "@type": "Person",
        name: "Harsh Makwana",
        url: "https://github.com/harshmakwana17",
      },
      inLanguage: "en",
    },
    {
      "@type": "ItemList",
      name: "CoreKit skill library",
      numberOfItems: skills.length,
      itemListElement: skills.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.title,
        url: new URL(targets[i], site).href,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: questions.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ];
  const start = `<section id="home"><div class="world"></div><div class="hero"><small>Open source skill library</small><h1>CoreKit</h1><p>39 reusable skills for AI coding agents. From project planning<br class="wide"> to production, across Claude Code, Codex, Cursor and Antigravity.</p><div class="actions"><a class="primary" href="#domains">Explore skills</a><a href="#quick-start">Quick install</a></div></div></section>
 <main><section class="panel" id="domains"><h2>Explore skills</h2><p>CoreKit is an open-source library by Harsh Makwana. Each package contains SKILL.md instructions and supporting files. Explore 680 reference guides and 82 project templates in <a href="${studio}">CoreKit Studio</a>.</p>
 <ul>${skills.map((s, i) => `<li><a href="${targets[i]}">${escape(s.title)}</a> · ${escape(s.tagline)}</li>`).join("")}</ul></section>
 <section id="quick-start" class="panel"><h2>Quick install</h2><p>Download the <a href="./downloads/debugging.zip">Debugging skill</a>. Extract its folder into the project directory for your tool and review SKILL.md.</p></section>
 <section class="panel"><h2>Security &amp; FAQ</h2>${questions.map(([q, a]) => `<h3>${escape(q)}</h3><p>${escape(a)}</p>`).join("")}</section></main>`;
  if (hosted) writeDirectory(out, site);
  return html
    .replaceAll(pages, site)
    .replace(
      "</head>",
      schema({ "@context": "https://schema.org", "@graph": graph }) + "</head>",
    )
    .replace('<div id="root"></div>', '<div id="root">' + start + "</div>");
}
function productionURL() {
  const host =
    process.env.SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    "localhost:4180";
  const url = new URL(host.startsWith("http") ? host : "https://" + host);
  if (
    url.protocol !== "https:" ||
    url.pathname !== "/" ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  )
    throw Error("Set SITE_URL to the HTTPS origin of the production site.");
  return url.origin + "/";
}
function writeDirectory(out, site) {
  const paths = ["", "studio/"];
  const catalog = json(out + "/explorer-data.json");
  const index = [];
  for (const { slug, title, tagline, version } of skills) {
    const path = "skills/" + slug + "/",
      url = site + path;
    const skill = catalog.skills.find((item) => item.slug === slug);
    const links = guides[slug]
      .map(
        ([file, label]) =>
          `<li><a href="../../studio/#ref/${slug}/${encodeURIComponent(file)}">${escape(label)}</a></li>`,
      )
      .join("");
    const name = escape(title);
    mkdirSync(out + "/" + path, { recursive: true });
    writeFileSync(
      out + "/" + path + "index.html",
      `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${name} skill | CoreKit</title><meta name="description" content="${escape(tagline)}"><link rel="canonical" href="${url}"><meta property="og:title" content="${name} | CoreKit"><meta property="og:image" content="${site}og-image.png"><link rel="stylesheet" href="../../cinema.css">${schema({ "@context": "https://schema.org", "@type": "TechArticle", headline: title, description: tagline, url, author: { "@type": "Person", name: "Harsh Makwana" } })}</head><body><main class="directory-page"><a href="../../">← CoreKit</a><small>Skill v${version} · Harsh Makwana</small><h1>${name}</h1><p>${escape(skill.description)}</p><div class="actions"><a class="primary" href="../../studio/#skill/${slug}">Inspect in Studio</a><a href="../../downloads/${slug}.zip">Download ZIP</a></div><h2>Reference guides</h2><ul>${links}</ul></main></body></html>`,
    );
    paths.push(path);
    index.push(`- [${title}](${url}) — ${tagline}`);
  }
  for (const file of [
    "studio/index.html",
    "studio.html",
    "llms.txt",
    "explorer-data.json",
  ]) {
    const p = out + "/" + file;
    writeFileSync(
      p,
      readFileSync(p, "utf8").replaceAll(pages, site) +
        (file === "llms.txt"
          ? "\n## Skill pages\n\n" + index.join("\n") + "\n"
          : ""),
    );
  }
  writeFileSync(
    out + "/robots.txt",
    "User-agent: *\nAllow: /\nSitemap: " + site + "sitemap.xml\n",
  );
  writeFileSync(
    out + "/sitemap.xml",
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths
        .map((path) => "<url><loc>" + site + path + "</loc></url>")
        .join("\n") +
      "</urlset>",
  );
}
