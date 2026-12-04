import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";
import { MAIN_PAGES } from "@/lib/sitemaps";

// The main pages. Departments, categories, products, services, guides and areas
// have their own sitemaps, all listed in /sitemap_index.xml.
export default function sitemap(): MetadataRoute.Sitemap {
  return MAIN_PAGES.map((p) => ({ url: abs(p) }));
}
