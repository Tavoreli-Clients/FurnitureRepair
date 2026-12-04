// SEO crawl audit. Start the built site first (npm run build && npx next start -p 3100),
// then: node scripts/seo/audit.mjs http://localhost:3100
// Crawls every link from the home page and every sitemap URL, and checks titles,
// descriptions, H1s, canonicals, robots, JSON-LD, internal links and local images.
import fs from "node:fs";

const BASE = (process.argv[2] ?? "http://localhost:3100").replace(/\/$/, "");
const SITE = JSON.parse(fs.readFileSync("content/business.json", "utf8")).siteUrl.replace(/\/$/, "");
const toLocal = (u) => u.replace(SITE, BASE);
const get = async (u, init) => { const r = await fetch(u, { redirect: "manual", ...init }); return { status: r.status, text: init?.method === "HEAD" ? "" : await r.text(), headers: r.headers }; };
const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
const dec = (s) => s?.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

const issues = [];
const flag = (url, msg) => issues.push(`${url}: ${msg}`);

// Sitemaps
const idx = (await get(`${BASE}/sitemap_index.xml`)).text;
const maps = [...idx.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => toLocal(m[1]));
const sitemapUrls = new Set();
const perMap = {};
for (const m of maps) {
  const r = await get(m);
  if (r.status !== 200) flag(m, `sitemap status ${r.status}`);
  const locs = [...r.text.matchAll(/<url>\s*<loc>([^<]+)<\/loc>/g)].map((x) => dec(x[1]));
  perMap[m.replace(BASE, "")] = locs.length;
  locs.forEach((l) => sitemapUrls.add(new URL(l).pathname));
}

// Crawl
const queue = ["/", ...sitemapUrls];
const seen = new Set(queue);
const pages = {};
const images = new Set();
const linkFrom = {};
while (queue.length) {
  const batch = queue.splice(0, 16);
  await Promise.all(
    batch.map(async (p) => {
      const r = await get(BASE + p);
      const page = (pages[p] = { status: r.status });
      if (r.status >= 300 && r.status < 400) { page.location = r.headers.get("location"); return; }
      if (r.status !== 200) return;
      const h = r.text;
      const head = h.split("</head>")[0];
      page.title = dec(h.match(/<title>([^<]*)<\/title>/)?.[1]);
      page.description = dec(head.match(/<meta name="description" content="([^"]*)"/)?.[1]);
      page.canonical = head.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
      page.robots = head.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? "";
      page.h1 = (h.match(/<h1[\s>]/g) ?? []).length;
      page.og = /property="og:title"/.test(head) && /property="og:image"/.test(head);
      page.tw = /name="twitter:card"/.test(head);
      page.ld = [];
      for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        try { const d = JSON.parse(m[1]); page.ld.push(...[].concat(d["@type"])); } catch (e) { flag(p, `invalid JSON-LD: ${e.message}`); }
      }
      for (const tag of h.match(/<img [^>]*>/g) ?? []) {
        const alt = attr(tag, "alt");
        const src = dec(attr(tag, "src") ?? "");
        if (alt === undefined) flag(p, `img without alt: ${src.slice(0, 80)}`);
        if (src.startsWith("/") && !src.startsWith("/_next/image")) images.add(src);
        const m = src.match(/^\/_next\/image\?url=([^&]+)/);
        if (m) images.add(decodeURIComponent(m[1]));
      }
      for (const m of h.matchAll(/<a [^>]*href="([^"#]*)(#[^"]*)?"/g)) {
        let href = dec(m[1]);
        if (!href || !href.startsWith("/") || href.startsWith("//")) continue;
        href = href.split("?")[0];
        (linkFrom[href] ??= []).push(p);
        if (!seen.has(href) && !href.startsWith("/api/") && !/\.(webp|mp4|png|jpg|pdf|xml|txt)$/.test(href)) { seen.add(href); queue.push(href); }
      }
    }),
  );
}

// Checks
const indexable = Object.entries(pages).filter(([, v]) => v.status === 200 && !v.robots.includes("noindex"));
const byTitle = {}, byDesc = {};
for (const [p, v] of Object.entries(pages)) {
  if (v.status >= 400) flag(p, `status ${v.status}, linked from ${(linkFrom[p] ?? ["sitemap"]).slice(0, 3).join(", ")}`);
  if (v.status !== 200) continue;
  if (!v.title) flag(p, "no title");
  if (!v.description) flag(p, "no meta description");
  if (v.h1 !== 1) flag(p, `${v.h1} H1 elements`);
  if (!v.og || !v.tw) flag(p, "missing Open Graph or X card");
  const expected = SITE + (p === "/" ? "" : p);
  if (v.canonical !== expected && !(p === "/" && v.canonical === SITE + "/")) flag(p, `canonical ${v.canonical}`);
  if (!v.ld.includes("BreadcrumbList") && p !== "/" && !v.robots.includes("noindex")) flag(p, "no BreadcrumbList");
  if (v.robots.includes("noindex")) continue;
  if (v.title && v.title.length > 70) flag(p, `long title (${v.title.length})`);
  if (v.description && (v.description.length > 170 || v.description.length < 50)) flag(p, `description length ${v.description.length}`);
}
for (const [p, v] of indexable) { (byTitle[v.title] ??= []).push(p); (byDesc[v.description] ??= []).push(p); }
for (const [t, ps] of Object.entries(byTitle)) if (ps.length > 1) flag(ps.join(", "), `duplicate title "${t}"`);
for (const [d, ps] of Object.entries(byDesc)) if (ps.length > 1) flag(ps.slice(0, 4).join(", ") + (ps.length > 4 ? ` +${ps.length - 4}` : ""), `duplicate description`);
for (const u of sitemapUrls) {
  const v = pages[u];
  if (!v || v.status !== 200) flag(u, `in sitemap but status ${v?.status}`);
  else if (v.robots.includes("noindex")) flag(u, "in sitemap but noindex");
}
for (const [p, v] of indexable) if (!sitemapUrls.has(p)) flag(p, "indexable but not in any sitemap");
for (const src of images) { const r = await get(BASE + src, { method: "HEAD" }); if (r.status !== 200) flag(src, `image status ${r.status}`); }

const noindex = Object.entries(pages).filter(([, v]) => v.robots.includes("noindex")).map(([p]) => p);
const ldTypes = {};
for (const v of Object.values(pages)) for (const t of v.ld ?? []) ldTypes[t] = (ldTypes[t] ?? 0) + 1;
const summary = {
  crawled: Object.keys(pages).length,
  ok200: Object.values(pages).filter((v) => v.status === 200).length,
  redirects: Object.entries(pages).filter(([, v]) => v.status >= 300 && v.status < 400).map(([p, v]) => `${p} -> ${v.location}`),
  indexable: indexable.length,
  noindex: noindex.length,
  noindexSample: noindex.filter((p) => !p.startsWith("/shop/")).concat(noindex.filter((p) => p.startsWith("/shop/")).slice(0, 2)),
  sitemaps: perMap,
  sitemapUrls: sitemapUrls.size,
  localImagesChecked: images.size,
  jsonLdTypes: ldTypes,
  issues: issues.length,
};
fs.writeFileSync("scripts/seo/last-audit.json", JSON.stringify({ summary, issues }, null, 1));
console.log(JSON.stringify(summary, null, 1));
console.log(issues.slice(0, 80).join("\n"));
