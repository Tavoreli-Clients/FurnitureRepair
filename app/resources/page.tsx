import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { articles } from "@/lib/articles";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Furniture care, repair and buying guides",
  description: "Practical guides on repairing or replacing a sofa, choosing upholstery fabric, caring for leather and wood, recliner problems, curtains and custom furniture.",
  path: "/resources",
});

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Guides"
        title="Furniture care, repair and buying guides"
        intro="Straight answers to the questions we hear most, from the people who repair and make furniture every day."
        crumbs={[{ href: "/", label: "Home" }, { label: "Guides" }]}
      />
      <section className="container-x py-12">
        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/resources/${a.slug}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-ivory-2">
                  {a.image && <Image src={a.image} alt={a.imageAlt ?? ""} fill sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />}
                </div>
                <h2 className="mt-4 text-xl font-semibold group-hover:text-crimson">{a.title}</h2>
                <p className="mt-2 text-stone">{a.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
