import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { confirmedLocations, pageMeta, webPageLd } from "@/lib/seo";
import { SERVICE_PAGES } from "@/lib/service-pages";

// Location pages are built only for areas confirmed in content/seo/locations.json.
export const dynamicParams = false;

export function generateStaticParams() {
  return confirmedLocations.map((l) => ({ slug: l.slug }));
}

const find = (slug: string) => confirmedLocations.find((l) => l.slug === slug);

export async function generateMetadata({ params }: PageProps<"/areas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const l = find(slug);
  if (!l) return {};
  return pageMeta({
    title: `Furniture repair and custom furniture in ${l.name}`,
    description: `Sofa repair, reupholstery, recliner repair and furniture made to order for homes and offices in ${l.name}. Send photos on WhatsApp for a quote.`,
    path: `/areas/${l.slug}`,
  });
}

export default async function AreaPage({ params }: PageProps<"/areas/[slug]">) {
  const { slug } = await params;
  const l = find(slug);
  if (!l) notFound();
  const path = `/areas/${l.slug}`;
  return (
    <>
      <JsonLd data={webPageLd({ path, name: `Furniture repair in ${l.name}`, description: l.intro })} />
      <PageHeader
        eyebrow="Areas we serve"
        title={`Furniture repair and custom furniture in ${l.name}`}
        intro={l.intro}
        crumbs={[{ href: "/", label: "Home" }, { label: l.name }]}
      />
      <section className="container-x grid gap-12 py-14 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold">Services in {l.name}</h2>
          <ul className="mt-6 space-y-2">
            {SERVICE_PAGES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="flex items-center justify-between rounded-[6px] bg-white px-4 py-3 font-semibold hover:text-crimson">
                  {s.name} <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {l.neighbourhoods.length > 0 && (
          <div>
            <h2 className="text-3xl font-semibold">Neighbourhoods</h2>
            <p className="mt-4 text-stone">{l.neighbourhoods.join(", ")}</p>
          </div>
        )}
      </section>
    </>
  );
}
