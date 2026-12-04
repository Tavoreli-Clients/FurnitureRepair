import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ShopBrowser } from "@/components/ShopBrowser";
import { departments, products } from "@/lib/content";

export const metadata: Metadata = pageMeta({
  title: "Shop furniture",
  description: "Sofas, recliners, dining sets, beds, office, storage, outdoor furniture and curtains, made to order. Ask for a price on WhatsApp.",
  path: "/shop",
});

export default function ShopPage() {
  return (
    <>
      <PageHeader
        eyebrow="Shop"
        title="The catalogue"
        intro="Eight departments of furniture we make to order, plus pieces from our own workshop. Prices on request: tap any piece to ask on WhatsApp."
        crumbs={[{ href: "/", label: "Home" }, { label: "Shop" }]}
      >
        <div className="no-scrollbar -mx-6 mt-8 flex gap-2 overflow-x-auto px-6">
          {departments.map((d) => (
            <Link key={d.slug} href={`/shop/${d.slug}`} className="pill">
              {d.name}
            </Link>
          ))}
        </div>
      </PageHeader>
      <section className="container-x py-12">
        <ShopBrowser products={products} />
      </section>
    </>
  );
}
