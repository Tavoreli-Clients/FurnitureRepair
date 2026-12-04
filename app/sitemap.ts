import type { MetadataRoute } from "next";
import { departments, products } from "@/lib/content";
import { SITE_URL } from "@/lib/whatsapp";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/studio", "/services", "/quote", "/our-work", "/materials", "/about", "/contact", "/terms", "/privacy"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, priority: p === "" ? 1 : 0.8 })),
    ...departments.map((d) => ({ url: `${SITE_URL}/shop/${d.slug}`, priority: 0.7 })),
    ...departments.flatMap((d) => d.categories.map((c) => ({ url: `${SITE_URL}/shop/${d.slug}/${c.slug}`, priority: 0.6 }))),
    ...products.map((p) => ({ url: `${SITE_URL}${p.href}`, priority: 0.6 })),
  ];
}
