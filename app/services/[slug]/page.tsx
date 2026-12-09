import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { BeforeAfter } from "@/components/BeforeAfter";
import { JsonLd } from "@/components/JsonLd";
import { LoopClip } from "@/components/LoopClip";
import { PageHeader } from "@/components/PageHeader";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { beforeAfterPairs } from "@/lib/content";
import { abs, confirmedLocations, ORG_ID, pageMeta, videoLd, webPageLd } from "@/lib/seo";
import { getServicePage, SERVICE_PAGES } from "@/lib/service-pages";
import { waLink } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getServicePage(slug);
  if (!s) return {};
  return pageMeta({ title: s.seoTitle, description: s.seoDescription, path: `/services/${s.slug}`, image: s.images[0]?.src, imageAlt: s.images[0]?.alt });
}

const STEPS = [
  { title: "Send photos", text: "Use the quote form or WhatsApp. Tell us what's wrong or what you'd like." },
  { title: "Get a price", text: "We reply with what the piece needs and a price before any work starts." },
  { title: "We do the work", text: "Your furniture is repaired, restored or made by hand." },
  { title: "Delivery", text: "We agree collection, on-site work or delivery with you." },
];

export default async function ServiceLanding({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getServicePage(slug);
  if (!s) notFound();
  const path = `/services/${s.slug}`;
  const pairs = s.beforeAfterService ? beforeAfterPairs.filter((p) => p.service === s.beforeAfterService) : [];
  const wa = waLink(`Hello Furniture Repair, I'd like a quote for ${s.name.toLowerCase()}. I'll send photos.`);

  const ld = [
    webPageLd({ path, name: s.seoTitle, description: s.seoDescription }),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.name,
      serviceType: s.name,
      description: s.seoDescription,
      url: abs(path),
      image: s.images.map((i) => abs(i.src)),
      provider: { "@id": ORG_ID },
      ...(confirmedLocations.length ? { areaServed: confirmedLocations.map((l) => ({ "@type": "Place", name: l.name })) } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    ...s.clips.map((c) => videoLd(c)),
  ];

  return (
    <>
      <JsonLd data={ld} />
      <PageHeader
        eyebrow="Service"
        title={s.name}
        intro={s.intro}
        crumbs={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { label: s.name }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/quote?service=${s.quoteId}`} className="btn btn-primary">
            Get a quote
          </Link>
          <a href={wa} target="_blank" rel="noopener" className="btn btn-outline">
            <WhatsAppIcon /> Ask on WhatsApp
          </a>
        </div>
      </PageHeader>

      <section className="container-x grid gap-12 py-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h2 className="text-3xl font-semibold">What the service involves</h2>
          <ul className="mt-6 space-y-3">
            {s.involves.map((x) => (
              <li key={x} className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-crimson" aria-hidden /> {x}
              </li>
            ))}
          </ul>
          <h2 className="mt-12 text-3xl font-semibold">Problems it solves</h2>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {s.problems.map((x) => (
              <li key={x} className="rounded-[6px] bg-white px-4 py-3">
                {x}
              </li>
            ))}
          </ul>
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold">Furniture we handle</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-stone">
                {s.furniture.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            {s.materials && (
              <div>
                <h3 className="text-xl font-semibold">Materials</h3>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-stone">
                  {s.materials.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <Link href="/materials" className="mt-3 inline-block font-semibold text-crimson underline-offset-4 hover:underline">
                  See the materials
                </Link>
              </div>
            )}
          </div>
        </div>
        <div className="grid content-start gap-3">
          {pairs.map((p) => (
            <BeforeAfter key={p.title} before={p.before} after={p.after} alt={p.title} />
          ))}
          <div className="grid grid-cols-2 gap-3">
            {s.images.map((im) => (
              <figure key={im.src} className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-ivory-2">
                <Image src={im.src} alt={im.alt} fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
                {im.tag && <span className="absolute left-2 top-2 rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-charcoal">{im.tag}</span>}
              </figure>
            ))}
            {s.clips.map((c) => (
              <div key={c.name} className="aspect-[9/16] overflow-hidden rounded-[6px] bg-charcoal">
                <LoopClip name={c.name} label={c.label} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-16">
        <div className="container-x">
          <h2 className="text-3xl font-semibold">How it works</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-4">
            {STEPS.map((st, i) => (
              <li key={st.title}>
                <span className="font-display text-3xl text-crimson">{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold">{st.title}</h3>
                <p className="mt-1 text-stone">{st.text}</p>
              </li>
            ))}
          </ol>
          <h2 className="mt-16 text-3xl font-semibold">What to send for a quote</h2>
          <ul className="mt-6 max-w-3xl space-y-3">
            {s.prepare.map((x) => (
              <li key={x} className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-crimson" aria-hidden /> {x}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/quote?service=${s.quoteId}`} className="btn btn-primary">
              Start a quote with photos
            </Link>
            <a href={wa} target="_blank" rel="noopener" className="btn btn-outline">
              <WhatsAppIcon /> Send on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-3xl font-semibold">{s.name}: questions people ask</h2>
          <div className="mt-6 divide-y divide-line border-y border-line">
            {s.faqs.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="cursor-pointer list-none font-semibold marker:hidden">
                  <h3 className="inline text-lg">{f.q}</h3>
                </summary>
                <p className="mt-3 leading-relaxed text-stone">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <aside>
          <h2 className="text-2xl font-semibold">Related</h2>
          <ul className="mt-4 space-y-2">
            {s.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="flex items-center justify-between rounded-[6px] bg-white px-4 py-3 font-semibold hover:text-crimson">
                  {r.label} <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="flex items-center justify-between rounded-[6px] bg-white px-4 py-3 font-semibold hover:text-crimson">
                All services <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </li>
          </ul>
        </aside>
      </section>
    </>
  );
}
