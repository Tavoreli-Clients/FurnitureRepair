import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Box, Wrench } from "lucide-react";
import { Breadcrumbs } from "@/components/PageHeader";
import { Gallery } from "@/components/Gallery";
import { ProductCard } from "@/components/ProductCard";
import { ShareButton } from "@/components/ShareButton";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { business, getDepartment, getProduct, products } from "@/lib/content";
import { getArticle } from "@/lib/articles";
import { productMessage, SITE_URL, waLink } from "@/lib/whatsapp";
import { JsonLd } from "@/components/JsonLd";
import { abs, isNoindexProduct, ORG_ID, pageMeta } from "@/lib/seo";

export const dynamicParams = false;

// A buying guide that fits each department (or category), linked from every product page.
const GUIDE_BY_CATEGORY: Record<string, string> = {
  "recliner-sofas": "leather-vs-fabric-upholstery",
  curtains: "how-to-choose-curtains",
  blinds: "how-to-choose-curtains",
  "upholstery-fabrics": "how-to-choose-upholstery-fabric",
  "upholstered-beds": "how-to-choose-upholstery-fabric",
  headboards: "how-to-choose-upholstery-fabric",
};
const GUIDE_BY_DEPARTMENT: Record<string, string> = {
  "living-room": "buying-a-custom-sofa",
  "dining-room": "how-to-choose-a-dining-table",
  bedroom: "how-to-care-for-wooden-furniture",
  office: "how-to-care-for-wooden-furniture",
  storage: "how-to-care-for-wooden-furniture",
  outdoor: "how-to-care-for-wooden-furniture",
  "soft-furnishings": "how-to-choose-upholstery-fabric",
  "custom-furniture": "buying-a-custom-sofa",
};

export function generateStaticParams() {
  return products.map((p) => ({ department: p.department, category: p.category, slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[department]/[category]/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const img = p.resolvedImages[0];
  return pageMeta({
    title: `${p.name} | ${p.categoryName}`,
    description: p.imageSource === "stock" ? p.summary : `${p.summary} Made to order. Ask for a price on WhatsApp.`,
    path: p.href,
    image: img?.src,
    imageAlt: img?.alt,
    noindex: isNoindexProduct(p),
  });
}

export default async function ProductPage({ params }: PageProps<"/shop/[department]/[category]/[slug]">) {
  const { department, category, slug } = await params;
  const p = getProduct(slug);
  if (!p || p.department !== department || p.category !== category) notFound();

  const url = `${SITE_URL}${p.href}`;
  const categoryIntro = getDepartment(p.department)?.categories.find((c) => c.slug === p.category)?.intro;
  const guide = getArticle(GUIDE_BY_CATEGORY[p.category] ?? GUIDE_BY_DEPARTMENT[p.department] ?? "");
  const order = waLink(productMessage(p.name, url));
  const sameCat = products.filter((x) => x.category === p.category && x.slug !== p.slug);
  const sameDep = products.filter((x) => x.department === p.department && x.category !== p.category);
  const related = [...sameCat.filter((x) => x.imageSource !== "stock"), ...sameCat.filter((x) => x.imageSource === "stock"), ...sameDep].slice(0, 4);

  const crumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Shop", item: `${SITE_URL}/shop` },
      { "@type": "ListItem", position: 2, name: p.departmentName, item: `${SITE_URL}/shop/${p.department}` },
      { "@type": "ListItem", position: 3, name: p.categoryName, item: `${SITE_URL}/shop/${p.department}/${p.category}` },
      { "@type": "ListItem", position: 4, name: p.name },
    ],
  };
  // Product + Offer only when a confirmed price exists (no invented prices, stock or ratings).
  const productLd = p.priceKES
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: p.name,
        description: p.summary,
        image: p.resolvedImages.map((i) => abs(i.src)),
        category: p.categoryName,
        ...(p.materials ? { material: p.materials } : {}),
        brand: { "@type": "Brand", name: business.name },
        offers: { "@type": "Offer", price: p.priceKES, priceCurrency: "KES", url, seller: { "@id": ORG_ID } },
      }
    : null;

  return (
    <>
      <JsonLd data={productLd ? [crumbsLd, productLd] : crumbsLd} />
      <section className="container-x pb-16 pt-[104px]">
        <Breadcrumbs
          items={[
            { href: "/shop", label: "Shop" },
            { href: `/shop/${p.department}`, label: p.departmentName },
            { href: `/shop/${p.department}/${p.category}`, label: p.categoryName },
            { label: p.name },
          ]}
        />
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <Gallery product={p} />
          <div>
            <p className="eyebrow">{p.categoryName}</p>
            <h1 className="mt-2 text-4xl font-semibold leading-tight">{p.name}</h1>
            <p className="mt-4 text-lg leading-relaxed text-stone">{p.summary}</p>
            <p className="mt-6 text-xl font-bold text-crimson">
              {p.priceKES ? `KES ${p.priceKES.toLocaleString("en-KE")}` : "Price on request"}
            </p>

            <div className="mt-6 grid gap-3">
              <a href={order} target="_blank" rel="noopener" className="btn btn-primary">
                <WhatsAppIcon /> Ask for price on WhatsApp
              </a>
              {p.has3d && (
                <Link href="/studio" className="btn btn-navy">
                  <Box className="h-4 w-4" aria-hidden /> Design it in 3D
                </Link>
              )}
              <div className="grid grid-cols-2 gap-3">
                <ShareButton title={p.name} url={p.href} />
                {business.phone ? (
                  <a href={`tel:+${business.phoneIntl}`} className="btn btn-outline">
                    Call us
                  </a>
                ) : (
                  <Link href="/contact" className="btn btn-outline">
                    Contact
                  </Link>
                )}
              </div>
            </div>

            <dl className="mt-8 divide-y divide-line border-y border-line text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-stone">Size</dt>
                <dd className="text-right font-semibold">{p.dimensions ?? "Made to your measurements"}</dd>
              </div>
              {p.materials && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-stone">Materials</dt>
                  <dd className="text-right font-semibold">{p.materials}</dd>
                </div>
              )}
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-stone">Fabric, colour and finish</dt>
                <dd className="text-right font-semibold">Your choice, agreed with us</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-stone">Price and availability</dt>
                <dd className="text-right font-semibold">Confirmed on WhatsApp</dd>
              </div>
              {business.deliveryAreas && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-stone">Delivery</dt>
                  <dd className="text-right font-semibold">{business.deliveryAreas.join(", ")}</dd>
                </div>
              )}
              {business.warranty && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-stone">Warranty</dt>
                  <dd className="text-right font-semibold">{business.warranty}</dd>
                </div>
              )}
            </dl>

            <p className="mt-4 text-xs leading-relaxed text-stone">
              {p.imageSource === "client"
                ? "Photo from the workshop's own work."
                : p.imageSource === "render"
                  ? "3D render from our studio. Your piece is made by hand to the size, fabric and colour you choose."
                  : p.imageSource === "stock"
                    ? "Style example photo (Unsplash). We make pieces in this style by hand, to the size, fabric and colour you choose."
                    : "This picture shows the design. Your piece is made by hand to the size, fabric and colour you choose."}
            </p>

            <Link href="/quote" className="mt-8 flex items-center gap-4 rounded-[6px] bg-ivory-2 p-5 hover:bg-[#e2d9cb]">
              <Wrench className="h-6 w-6 shrink-0 text-crimson" aria-hidden />
              <span>
                <span className="block font-bold">Need yours restored instead?</span>
                <span className="text-sm text-stone">Send photos and get a repair quote.</span>
              </span>
              <ArrowRight className="ml-auto h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-14">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">About {p.categoryName.toLowerCase()}</h2>
            {categoryIntro && <p className="mt-3 leading-relaxed text-stone">{categoryIntro}</p>}
            <p className="mt-3 leading-relaxed text-stone">
              The {p.name.toLowerCase()} is a starting point. We can change the size, fabric or leather, colour and finish, and
              build it by hand in our workshop.
            </p>
            {guide && (
              <p className="mt-4">
                Buying guide:{" "}
                <Link href={`/resources/${guide.slug}`} className="font-semibold text-crimson underline-offset-4 hover:underline">
                  {guide.title}
                </Link>
              </p>
            )}
          </div>
          <div>
            <h2 className="text-2xl font-semibold">How ordering works</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-stone">
              <li>Send us this design on WhatsApp, with your room size or a photo of the space.</li>
              <li>We agree the size, fabric, colour and price with you before any work starts.</li>
              <li>Your piece is made by hand in our workshop.</li>
              <li>We deliver it and set it up in your home.</li>
            </ol>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-line bg-white py-16">
          <div className="container-x">
            <h2 className="text-3xl font-semibold">Similar {p.categoryName.toLowerCase()}</h2>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
              {related.map((r) => (
                <ProductCard key={r.slug} product={r} />
              ))}
            </div>
            <p className="mt-10 text-stone">
              See all <Link href={`/shop/${p.department}/${p.category}`} className="font-semibold text-crimson underline-offset-4 hover:underline">{p.categoryName.toLowerCase()}</Link>, or read about our{" "}
              <Link href="/services/custom-furniture" className="font-semibold text-crimson underline-offset-4 hover:underline">custom furniture service</Link>.
            </p>
          </div>
        </section>
      )}

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ivory/95 p-3 pr-20 backdrop-blur lg:hidden">
        <a href={order} target="_blank" rel="noopener" className="btn btn-primary w-full">
          <WhatsAppIcon /> Ask for price
        </a>
      </div>
    </>
  );
}
