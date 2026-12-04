import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { CURTAIN_FABRICS, CURTAIN_STYLES, MATERIALS } from "@/components/Swatches";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = pageMeta({
  title: "Materials: fabrics, leathers, wood finishes and curtains",
  description: "Upholstery fabrics, leathers, wood finishes, curtain fabrics and curtain styles we work with. Ask to see real samples on WhatsApp.",
  path: "/materials",
});

export default function MaterialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Materials"
        title="Fabrics, leathers, finishes and curtains"
        intro="Close-ups of the materials we work with, taken from real pieces. Ask us for photos of the samples in stock before you choose: colours vary between screens."
        crumbs={[{ href: "/", label: "Home" }, { label: "Materials" }]}
      />

      <section className="container-x grid items-center gap-10 py-16 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[6px]">
          <Image src="/media/products/upholstery-fabrics.webp" alt="Upholstery fabric samples in velvet, linen, suede and leather" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <h2 className="text-3xl font-semibold">Upholstery</h2>
          <p className="mt-3 text-lg text-stone">
            Velvet, woven fabric, suede-look and leather-look, in a wide range of colours. Bring your own fabric too, and we&rsquo;ll advise whether it suits the piece.
          </p>
          <a href={waLink("Hello Furniture Repair, could you send me photos of your upholstery fabric samples?")} target="_blank" rel="noopener" className="btn btn-primary mt-6">
            <WhatsAppIcon /> Ask for fabric samples
          </a>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-x">
          <h2 className="text-3xl font-semibold">Fabrics, leathers and wood finishes</h2>
          <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
            {MATERIALS.map((m) => (
              <div key={m.name}>
                <div className="relative aspect-square overflow-hidden rounded-[6px]" style={{ background: m.colour }}>
                  <Image src={m.image} alt={`${m.name} close-up`} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
                </div>
                <h3 className="mt-3 font-sans text-base font-bold">{m.name}</h3>
                <p className="mt-1 text-sm text-stone">{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16">
        <h2 className="text-3xl font-semibold">Curtain fabrics</h2>
        <p className="mt-2 max-w-2xl text-stone">Plain, printed, embroidered and sheer fabrics, made up to your window size.</p>
        <div className="mt-8 grid grid-cols-3 gap-4 md:grid-cols-5 lg:grid-cols-9">
          {CURTAIN_FABRICS.map((f) => (
            <div key={f.name}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-[6px]">
                <Image src={f.image} alt={`${f.name} curtain fabric`} fill sizes="(min-width:1024px) 11vw, 33vw" className="object-cover" />
              </div>
              <p className="mt-2 text-xs font-semibold">{f.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-x">
          <h2 className="text-3xl font-semibold">Curtain and blind styles</h2>
          <p className="mt-2 max-w-2xl text-stone">Choose a heading and drape style. We measure, make and fit.</p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {CURTAIN_STYLES.map((s) => (
              <div key={s.id} className="rounded-[6px] bg-ivory p-3">
                <div className="relative aspect-[4/3]">
                  <Image src={s.image} alt={`${s.name} curtain style`} fill sizes="(min-width:1024px) 12vw, 45vw" className="object-contain" />
                </div>
                <p className="mt-2 text-center text-sm font-bold">{s.name}</p>
              </div>
            ))}
          </div>
          <a href={waLink("Hello Furniture Repair, I'd like curtains made. Can you help me choose a style and fabric?")} target="_blank" rel="noopener" className="btn btn-primary mt-10">
            <WhatsAppIcon /> Ask about curtains
          </a>
        </div>
      </section>
    </>
  );
}
