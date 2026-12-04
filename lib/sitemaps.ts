import { articles } from "@/lib/articles";
import { departments, products } from "@/lib/content";
import { abs, confirmedLocations, isNoindexProduct } from "@/lib/seo";
import { SERVICE_PAGES } from "@/lib/service-pages";

/**
 * Separate sitemaps, listed in /sitemap_index.xml. /sitemap.xml (app/sitemap.ts)
 * holds the main pages. Only indexable URLs go in: stock-photo designs (noindex)
 * and private pages are left out.
 */
export type Entry = { loc: string; lastmod?: string; images?: { loc: string; title: string }[] };

const imgUrl = (src: string) => (src.startsWith("http") ? src : abs(src));

export const MAIN_PAGES = ["/", "/shop", "/services", "/our-work", "/materials", "/studio", "/resources", "/about", "/contact", "/quote", "/terms", "/privacy"];

export const SITEMAPS: Record<string, () => Entry[]> = {
  departments: () => departments.map((d) => ({ loc: abs(`/shop/${d.slug}`) })),
  categories: () => departments.flatMap((d) => d.categories.map((c) => ({ loc: abs(`/shop/${d.slug}/${c.slug}`) }))),
  products: () =>
    products
      .filter((p) => !isNoindexProduct(p))
      .map((p) => ({ loc: abs(p.href), images: p.resolvedImages.slice(0, 3).map((i) => ({ loc: imgUrl(i.src), title: i.alt })) })),
  services: () =>
    SERVICE_PAGES.map((s) => ({ loc: abs(`/services/${s.slug}`), images: s.images.slice(0, 5).map((i) => ({ loc: imgUrl(i.src), title: i.alt })) })),
  articles: () =>
    articles.map((a) => ({
      loc: abs(`/resources/${a.slug}`),
      lastmod: a.updated ?? a.date,
      images: a.image ? [{ loc: imgUrl(a.image), title: a.imageAlt ?? a.title }] : undefined,
    })),
  locations: () => confirmedLocations.map((l) => ({ loc: abs(`/areas/${l.slug}`) })),
};

/** Sitemaps with at least one URL (the locations one stays out until an area is confirmed). */
export const activeSitemaps = () => Object.keys(SITEMAPS).filter((k) => SITEMAPS[k]().length > 0);

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function urlsetXml(entries: Entry[]) {
  const body = entries
    .map(
      (e) =>
        `<url><loc>${esc(e.loc)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ""}${(e.images ?? [])
          .map((i) => `<image:image><image:loc>${esc(i.loc)}</image:loc><image:title>${esc(i.title)}</image:title></image:image>`)
          .join("")}</url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>\n`;
}

export const xmlResponse = (xml: string) =>
  new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
