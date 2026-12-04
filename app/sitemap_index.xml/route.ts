import { abs } from "@/lib/seo";
import { activeSitemaps, xmlResponse } from "@/lib/sitemaps";

// The sitemap index to submit in Google Search Console and Bing Webmaster Tools.
export const dynamic = "force-static";

export function GET() {
  const locs = [abs("/sitemap.xml"), ...activeSitemaps().map((k) => abs(`/sitemaps/${k}.xml`))];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locs
    .map((l) => `<sitemap><loc>${l}</loc></sitemap>`)
    .join("\n")}\n</sitemapindex>\n`;
  return xmlResponse(xml);
}
