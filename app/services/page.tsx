import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { LoopClip } from "@/components/LoopClip";
import { PageHeader } from "@/components/PageHeader";
import { BeforeAfter } from "@/components/BeforeAfter";
import { beforeAfterPairs as pairs } from "@/lib/content";
import { SERVICES } from "@/lib/services";
import { SERVICE_PAGES } from "@/lib/service-pages";

export const metadata: Metadata = pageMeta({
  title: "Furniture repair, reupholstery and restoration services",
  description: "Sofa repair and reupholstery, recliner mechanism repair, wood restoration, deep cleaning, custom furniture and curtains. Send photos for a quote.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Repair, restore, reupholster"
        intro="Send us photos of your furniture and tell us what's wrong. We'll reply with what it needs and a price."
        crumbs={[{ href: "/", label: "Home" }, { label: "Services" }]}
      >
        <Link href="/quote" className="btn btn-primary mt-8">
          Get a repair quote
        </Link>
      </PageHeader>
      <section className="container-x py-12" aria-labelledby="all-services">
        <h2 id="all-services" className="text-2xl font-semibold">Choose a service</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_PAGES.map((sp) => (
            <li key={sp.slug}>
              <Link href={`/services/${sp.slug}`} className="block h-full rounded-[6px] bg-white p-5 hover:text-crimson">
                <span className="font-display text-lg font-semibold">{sp.name}</span>
                <span className="mt-1 block text-sm text-stone">{sp.seoDescription.split(":")[0].split(".")[0]}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <div className="container-x divide-y divide-line">
        {SERVICES.map((s, i) => (
          <section key={s.id} id={s.id} className="grid scroll-mt-24 items-center gap-10 py-16 md:grid-cols-2">
            <div className={i % 2 ? "md:order-2" : ""}>
              <h2 className="text-3xl font-semibold">
                <Link href={`/services/${s.page}`} className="hover:text-crimson">{s.name}</Link>
              </h2>
              <p className="mt-3 text-lg text-stone">{s.benefit}</p>
              <ul className="mt-6 space-y-2">
                {s.includes.map((x) => (
                  <li key={x} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-crimson" aria-hidden /> {x}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/quote?service=${s.id}`} className="btn btn-navy">
                  Get a quote for {s.short.toLowerCase()}
                </Link>
                <Link href={`/services/${s.page}`} className="btn btn-outline">
                  More about {s.short.toLowerCase()}
                </Link>
              </div>
            </div>
            <div className="grid gap-3">
              {pairs.filter((x) => x.service === s.id).map((x) => (
                <BeforeAfter key={x.title} before={x.before} after={x.after} alt={x.title} />
              ))}
              <div className={`grid gap-3 ${s.clip ? "grid-cols-[0.8fr_1fr]" : "grid-cols-2"}`}>
                {s.clip && (
                  <div className="row-span-2 aspect-[9/16] overflow-hidden rounded-[6px] bg-charcoal">
                    <LoopClip name={s.clip.name} label={s.clip.label} />
                  </div>
                )}
                {s.images.map((im, k) => (
                  <div key={im.src} className={`relative overflow-hidden rounded-[6px] ${!s.clip && k === 0 && s.images.length === 3 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"}`}>
                    <Image src={im.src} alt={im.alt} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
                    {im.tag && <span className="absolute left-2 top-2 rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-charcoal">{im.tag}</span>}
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
