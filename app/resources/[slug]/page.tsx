import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { RichText } from "@/components/RichText";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { articles, blocks, getArticle } from "@/lib/articles";
import { abs, ORG_ID, pageMeta } from "@/lib/seo";
import { waLink } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return pageMeta({ title: a.title, description: a.description, path: `/resources/${a.slug}`, image: a.image, imageAlt: a.imageAlt, type: "article", publishedTime: a.date });
}

export default async function ArticlePage({ params }: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const path = `/resources/${a.slug}`;
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.updated ?? a.date,
    mainEntityOfPage: abs(path),
    ...(a.image ? { image: abs(a.image) } : {}),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    inLanguage: "en-KE",
  };
  const date = new Date(a.updated ?? a.date).toLocaleDateString("en-KE", { day: "numeric", month: "long", year: "numeric" });
  return (
    <>
      <JsonLd data={ld} />
      <PageHeader
        eyebrow="Guide"
        title={a.title}
        intro={a.description}
        crumbs={[{ href: "/", label: "Home" }, { href: "/resources", label: "Guides" }, { label: a.title }]}
      >
        <p className="mt-4 text-sm text-stone">
          {a.updated ? "Updated" : "Published"} <time dateTime={a.updated ?? a.date}>{date}</time>
        </p>
      </PageHeader>
      <article className="container-x max-w-3xl py-12">
        {a.image && (
          <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-[6px] bg-ivory-2">
            <Image src={a.image} alt={a.imageAlt ?? ""} fill priority sizes="(min-width:768px) 768px, 100vw" className="object-cover" />
          </div>
        )}
        <RichText blocks={blocks(a.body)} />
        <div className="mt-12 rounded-[6px] bg-white p-6">
          <p className="font-display text-xl font-semibold">Want an answer for your own furniture?</p>
          <p className="mt-2 text-stone">Send us photos and we&rsquo;ll tell you what it needs and what it will cost.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/quote" className="btn btn-primary">Get a quote</Link>
            <a href={waLink(`Hello Furniture Repair, I read your guide "${a.title}" and have a question.`)} target="_blank" rel="noopener" className="btn btn-outline">
              <WhatsAppIcon /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </article>
      {more.length > 0 && (
        <section className="border-t border-line bg-white py-14">
          <div className="container-x">
            <h2 className="text-2xl font-semibold">More guides</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {more.map((m) => (
                <li key={m.slug}>
                  <Link href={`/resources/${m.slug}`} className="block rounded-[6px] bg-ivory p-5 font-semibold hover:text-crimson">
                    {m.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
