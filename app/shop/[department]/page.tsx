import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AskPanel } from "@/components/AskPanel";
import { CategoryHelp } from "@/components/CategoryHelp";
import { CategoryPills } from "@/components/CategoryPills";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { departmentCover, departments, getDepartment, productsIn } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return departments.map((d) => ({ department: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[department]">): Promise<Metadata> {
  const { department } = await params;
  const dep = getDepartment(department);
  if (!dep) return {};
  return pageMeta({
    title: dep.seoTitle ?? `${dep.name} furniture`,
    description: dep.seoDescription ?? dep.intro,
    path: `/shop/${dep.slug}`,
    image: departmentCover(dep.slug)?.src,
  });
}

export default async function DepartmentPage({ params }: PageProps<"/shop/[department]">) {
  const { department } = await params;
  const dep = getDepartment(department);
  if (!dep) notFound();
  const list = productsIn(dep.slug);
  return (
    <>
      <PageHeader
        eyebrow="Department"
        title={dep.name}
        intro={dep.intro}
        crumbs={[{ href: "/", label: "Home" }, { href: "/shop", label: "Shop" }, { label: dep.name }]}
      >
        <CategoryPills department={dep} />
      </PageHeader>
      <section className="container-x py-12">
        <p className="text-sm text-stone">{list.length} pieces</p>
        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {list.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 4} />
          ))}
        </div>
        <div className="mt-16">
          <AskPanel what={`a ${dep.name.toLowerCase()} piece you don't see here`} />
        </div>
        <CategoryHelp department={dep.slug} item={dep.slug === "custom-furniture" || dep.slug === "soft-furnishings" ? dep.name : `${dep.name} furniture`} />
      </section>
    </>
  );
}
