import type { Metadata } from "next";
import siteJson from "@/content/seo/site.json";
import locationsJson from "@/content/seo/locations.json";
import { business } from "@/lib/content";

/** Search settings from content/seo/site.json (edited by Denis). */
export const seo = siteJson;
export const SITE_URL = business.siteUrl.replace(/\/$/, "");
export const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path === "/" ? "" : path}`);

/**
 * The place name used in service titles and copy: the confirmed primary city
 * (site.json primaryArea, e.g. "Nairobi") or else the country.
 */
export const localArea: string = (siteJson as { primaryArea?: string | null }).primaryArea || siteJson.country;
/** Replaces {area} in titles and descriptions with localArea. */
export const localise = (text: string) => text.replaceAll("{area}", localArea);

/** Only locations Denis has confirmed, with real content, become pages and areaServed. */
export type Location = { slug: string; name: string; confirmed: boolean; intro: string | null; neighbourhoods: string[]; notes?: string };
export const confirmedLocations = (locationsJson.locations as Location[]).filter(
  (l): l is Location & { intro: string } => l.confirmed && typeof l.intro === "string" && l.intro.trim().length > 80,
);

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  imageAlt?: string;
  noindex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  /** Use the title as given, without " | Furniture Repair". */
  absoluteTitle?: boolean;
};

/**
 * One place that builds every page's metadata: title, description, canonical,
 * Open Graph and X card. Child pages in Next replace (not merge) openGraph, so
 * each page gets the full set from here.
 */
/** Search results show about 160 characters: end at a sentence, or a word, before that. */
export function clipDescription(text: string, max = 160) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sentence = cut.lastIndexOf(". ");
  if (sentence > 80) return cut.slice(0, sentence + 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "")}…`;
}

export function pageMeta({ title, description: rawDescription, path, image, imageAlt, noindex, type = "website", publishedTime, absoluteTitle }: PageMetaInput): Metadata {
  const img = image ?? seo.defaultImage;
  const description = clipDescription(rawDescription);
  // Titles over ~65 characters get cut in results, so long ones drop the " | site name" ending.
  if (!absoluteTitle && title.length + seo.siteName.length + 3 > 65) absoluteTitle = true;
  const fullTitle = absoluteTitle ? title : `${title} | ${seo.siteName}`;
  const images = [{ url: img, alt: imageAlt ?? title }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type,
      url: path,
      siteName: seo.siteName,
      locale: seo.locale,
      title: fullTitle,
      description,
      images,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [img],
      ...(seo.twitterHandle ? { site: seo.twitterHandle } : {}),
    },
  };
}

export type Crumb = { href?: string; label: string };

export function breadcrumbLd(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      ...(it.href ? { item: abs(it.href) } : {}),
    })),
  };
}

export const ORG_ID = `${SITE_URL}/#business`;

// Only real links go to Google; "coming soon" pages are left out.
const sameAs = Object.values(business.social).filter((x): x is string => !!x);

/** LocalBusiness / FurnitureStore built only from confirmed facts in business.json. */
export function businessLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["FurnitureStore", "LocalBusiness"],
    "@id": ORG_ID,
    name: business.name,
    url: SITE_URL,
    logo: abs("/media/brand/furniture-repair-logo-transparent.png"),
    image: [abs("/media/hero/restore-film-logo.webp"), abs("/media/client/sofa-set-tufted-brown.webp")],
    description: seo.defaultDescription,
  };
  if (business.phoneIntl) data.telephone = `+${business.phoneIntl}`;
  if (business.email) data.email = business.email;
  if (business.addressLine) {
    data.address = { "@type": "PostalAddress", streetAddress: business.addressLine, addressLocality: business.location ?? undefined, addressCountry: "KE" };
  } else {
    data.address = { "@type": "PostalAddress", addressCountry: "KE", ...(business.location ? { addressLocality: business.location } : {}) };
  }
  if (business.mapLink) data.hasMap = business.mapLink;
  if (business.hours?.length) data.openingHours = business.hours.map((h) => `${h.days} ${h.time}`);
  // Kenya is the market Denis chose (2026-12-07). Cities are added only once confirmed.
  const primary = (siteJson as { primaryArea?: string | null }).primaryArea;
  const areas = [...new Set([...(primary ? [primary] : []), ...(business.deliveryAreas ?? []), ...confirmedLocations.map((l) => l.name)])];
  data.areaServed = [{ "@type": "Country", name: siteJson.country }, ...areas.map((name) => ({ "@type": "City", name }))];
  if (sameAs.length) data.sameAs = sameAs;
  return data;
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: seo.siteName,
    inLanguage: "en-KE",
    publisher: { "@id": ORG_ID },
  };
}

export function webPageLd({ path, name, description, type = "WebPage" }: { path: string; name: string; description: string; type?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${abs(path)}#webpage`,
    url: abs(path),
    name,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": ORG_ID },
    inLanguage: "en-KE",
  };
}

export function videoLd(clip: { name: string; label: string }, description?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: clip.label,
    description: description ?? `${clip.label}. A clip from the ${business.name} workshop.`,
    thumbnailUrl: abs(`/media/clips/${clip.name}.webp`),
    contentUrl: abs(`/media/clips/${clip.name}.mp4`),
    uploadDate: seo.publishedVideosDate,
    publisher: { "@id": ORG_ID },
  };
}

/**
 * Stock-photo designs share one template description, so they stay out of the
 * index (noindex, follow) and the sitemap. Products with their own photos and
 * descriptions are indexed. Switch with noindexStockProducts in site.json.
 */
export function isNoindexProduct(p: { imageSource: string }) {
  return seo.noindexStockProducts && p.imageSource === "stock";
}
