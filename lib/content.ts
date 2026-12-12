import "server-only";
import mediaJson from "@/content/generated/media.json";
import { z } from "zod";
import type { SocialLink } from "@/components/SocialIcons";
import businessJson from "@/content/business.json";
import departmentsJson from "@/content/departments.json";
import productsJson from "@/content/products.json";
import stockJson from "@/content/stock-products.json";

const Business = z.object({
  name: z.string(),
  tagline: z.string(),
  phone: z.string().nullable(),
  phoneIntl: z.string().nullable(),
  whatsappIntl: z.string().nullable(),
  email: z.string().email().nullable(),
  location: z.string().nullable(),
  addressLine: z.string().nullable(),
  mapEmbedUrl: z.string().url().nullable(),
  mapLink: z.string().url().nullable(),
  hours: z.array(z.object({ days: z.string(), time: z.string() })).nullable(),
  deliveryAreas: z.array(z.string()).nullable(),
  warranty: z.string().nullable(),
  siteUrl: z.string().url(),
  // A full https link, "" for "coming soon" (icon shown, not clickable), or null to hide it.
  social: z.object({
    tiktok: z.union([z.string().url(), z.literal("")]).nullable(),
    instagram: z.union([z.string().url(), z.literal("")]).nullable(),
    facebook: z.union([z.string().url(), z.literal("")]).nullable(),
  }),
});

const Category = z.object({ slug: z.string(), name: z.string(), intro: z.string().optional() });
const Department = z.object({
  slug: z.string(),
  name: z.string(),
  intro: z.string(),
  cover: z.string().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  categories: z.array(Category).min(1),
});

const Product = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string(),
  department: z.string(),
  category: z.string(),
  images: z.array(z.string()).min(1),
  imageSource: z.enum(["client", "illustration", "catalogue", "render", "stock"]),
  summary: z.string(),
  has3d: z.boolean().default(false),
  /** Optional, only when confirmed: shown on the page and used in Product/Offer structured data. */
  priceKES: z.number().positive().optional(),
  dimensions: z.string().optional(),
  materials: z.string().optional(),
  photoNote: z.string().optional(),
});

export type Business = z.infer<typeof Business>;
export type Department = z.infer<typeof Department>;
export type Category = z.infer<typeof Category>;
export type ProductData = z.infer<typeof Product>;
export type ProductImage = { src: string; alt: string } | null;
export type Product = ProductData & {
  href: string;
  departmentName: string;
  categoryName: string;
  resolvedImages: { src: string; alt: string }[];
};

export const business = Business.parse(businessJson);

/** Social pages in display order. href is null for a page that is "coming soon". */
export const socialLinks: SocialLink[] = (["tiktok", "instagram", "facebook"] as const)
  .filter((k) => business.social[k] !== null)
  .map((k) => ({ network: k, href: business.social[k] || null }));
export const departments = z.array(Department).parse(departmentsJson.departments);

// Unsplash photos are served from Unsplash's own image CDN (imgix), so each
// product gets a full view plus two zoomed crops of the same photo.
const UNSPLASH_VIEWS = ["", "&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=1.7", "&crop=focalpoint&fp-x=0.3&fp-y=0.7&fp-z=2.2"];
function unsplash(id: string, view: number) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&h=900&q=72${UNSPLASH_VIEWS[view]}`;
}

// Built from public/media by scripts/build-manifests.mjs (no disk reads at request time).
const MEDIA = new Set<string>(mediaJson.files);

function resolveImage(key: string, alt: string) {
  if (key.startsWith("unsplash:")) return { src: unsplash(key.slice(9), 0), alt };
  const src = `/media/${key}.webp`;
  return MEDIA.has(src) ? { src, alt } : null;
}

export const products: Product[] = z
  .array(Product)
  .parse([...productsJson.products, ...stockJson.products])
  .map((p) => {
    const dep = departments.find((d) => d.slug === p.department);
    const cat = dep?.categories.find((c) => c.slug === p.category);
    if (!dep || !cat) {
      throw new Error(`Product "${p.slug}" points to an unknown department or category`);
    }
    return {
      ...p,
      href: `/shop/${dep.slug}/${cat.slug}/${p.slug}`,
      departmentName: dep.name,
      categoryName: cat.name,
      resolvedImages: p.images[0].startsWith("unsplash:")
        ? [
            { src: unsplash(p.images[0].slice(9), 0), alt: p.name },
            { src: unsplash(p.images[0].slice(9), 1), alt: `${p.name}, closer view` },
            { src: unsplash(p.images[0].slice(9), 2), alt: `${p.name}, detail` },
          ]
        : [
        ...p.images.map((k, i) => resolveImage(k, i === 0 ? p.name : `${p.name}, view ${i + 1}`)),
        resolveImage(`details/${p.slug}-1`, `${p.name}, close-up`),
        resolveImage(`details/${p.slug}-2`, `${p.name}, detail`),
      ].filter((x): x is { src: string; alt: string } => x !== null),
    };
  });

const ORDER = { illustration: 0, catalogue: 1, client: 2, stock: 3, render: 4 } as const;
products.sort((a, b) => ORDER[a.imageSource] - ORDER[b.imageSource]);

const seen = new Set<string>();
for (const p of products) {
  if (seen.has(p.slug)) throw new Error(`Duplicate product slug "${p.slug}"`);
  seen.add(p.slug);
}

export const getDepartment = (slug: string) => departments.find((d) => d.slug === slug);
export const productsIn = (dep: string, cat?: string) =>
  products.filter((p) => p.department === dep && (!cat || p.category === cat));
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const departmentCover = (dep: string) => {
  const d = getDepartment(dep);
  if (d?.cover) {
    const img = resolveImage(d.cover, d.name);
    if (img) return img;
  }
  return productsIn(dep).find((p) => p.resolvedImages.length > 0)?.resolvedImages[0] ?? null;
};

import beforeAfterJson from "@/content/before-after.json";
import testimonialsJson from "@/content/testimonials.json";

const Pair = z.object({ title: z.string(), service: z.string(), before: z.string(), after: z.string() });
export const beforeAfterPairs = z.array(Pair).parse(beforeAfterJson.pairs);

const Testimonial = z.object({
  name: z.string(),
  area: z.string().optional(),
  service: z.string(),
  quote: z.string(),
  sample: z.boolean().default(false),
});
export const testimonials = z
  .array(Testimonial)
  .parse(testimonialsJson.testimonials)
  .filter((t) => !t.sample || process.env.NODE_ENV !== "production");
