import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AskPanel } from "@/components/AskPanel";
import { CategoryHelp } from "@/components/CategoryHelp";
import { CategoryPills } from "@/components/CategoryPills";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { departments, getDepartment, productsIn } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return departments.flatMap((d) => d.categories.map((c) => ({ department: d.slug, category: c.slug })));
}

function find(department: string, category: string) {
  const dep = getDepartment(department);
  const cat = dep?.categories.find((c) => c.slug === category);
  return dep && cat ? { dep, cat } : null;
}

export async function generateMetadata({ params }: PageProps<"/shop/[department]/[category]">): Promise<Metadata> {
  const { department, category } = await params;
  const f = find(department, category);
  if (!f) return {};
  const first = productsIn(f.dep.slug, f.cat.slug)[0]?.resolvedImages[0];
  return pageMeta({
    title: `${f.cat.name} made to order`,
    description: f.cat.intro ?? `${f.cat.name} made to order in your choice of fabric, colour and finish. Ask for a price on WhatsApp.`,
    path: `/shop/${f.dep.slug}/${f.cat.slug}`,
    image: first?.src,
  });
}

export default async function CategoryPage({ params }: PageProps<"/shop/[department]/[category]">) {
  const { department, category } = await params;
  const f = find(department, category);
  if (!f) notFound();
  const list = productsIn(f.dep.slug, f.cat.slug);
  return (
    <>
      <PageHeader
        eyebrow={f.dep.name}
        title={f.cat.name}
        intro={f.cat.intro}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/shop", label: "Shop" },
          { href: `/shop/${f.dep.slug}`, label: f.dep.name },
          { label: f.cat.name },
        ]}
      >
        <CategoryPills department={f.dep} active={f.cat.slug} />
      </PageHeader>
      <section className="container-x py-12">
        <h2 className="sr-only">{f.cat.name} designs</h2>
        {list.length > 0 && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
            {list.map((p, i) => (
              <ProductCard key={p.slug} product={p} priority={i < 4} />
            ))}
          </div>
        )}
        <div className={list.length ? "mt-16" : ""}>
          <AskPanel what={f.cat.name} />
        </div>
        <CategoryHelp department={f.dep.slug} item={f.cat.name} />
      </section>
    </>
  );
}
