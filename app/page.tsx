import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Box, Check, Camera, Hammer, MessageCircle, Sofa, Truck, Wrench } from "lucide-react";
import { HeroFilm } from "@/components/HeroFilm";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Testimonials } from "@/components/Testimonials";
import { Sofa3DPreview } from "@/components/studio/Sofa3DPreview";
import { LoopClip } from "@/components/LoopClip";
import { CollectionTabs } from "@/components/CollectionTabs";
import { MATERIALS } from "@/components/Swatches";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { beforeAfterPairs, business, departmentCover, departments, products, productsIn, socialLinks } from "@/lib/content";
import { SocialIcons } from "@/components/SocialIcons";
import { waLink } from "@/lib/whatsapp";
import { JsonLd } from "@/components/JsonLd";
import { localArea, pageMeta, seo, webPageLd } from "@/lib/seo";

export const metadata = pageMeta({ title: seo.defaultTitle, description: seo.defaultDescription, path: "/", absoluteTitle: true });

const HERO_POINTS = [
  "Send photos on WhatsApp and get a quote",
  "Fabric, colour and price agreed before work starts",
  "Delivered and set up at your home",
];

const STEPS = [
  { icon: Camera, title: "Choose or send photos", text: "Pick a piece from the catalogue, design one in 3D, or send photos of the furniture you want repaired." },
  { icon: MessageCircle, title: "Agree the details on WhatsApp", text: "We confirm the fabric, colour, size and price with you before any work starts." },
  { icon: Hammer, title: "We make or repair it", text: "Your piece is built or restored by hand in our workshop." },
  { icon: Truck, title: "We deliver", text: "We bring it to your home and set it up." },
];

function DoorText({ icon: Icon, title, text, dark }: { icon: typeof Sofa; title: string; text: string; dark: boolean }) {
  return (
    <div className={`absolute inset-x-0 bottom-0 p-6 ${dark ? "text-white" : "text-charcoal"}`}>
      <Icon className="h-6 w-6" aria-hidden />
      <h2 className="mt-3 text-2xl font-semibold">{title}</h2>
      <p className={`mt-1 text-sm ${dark ? "text-white/80" : "text-stone"}`}>{text}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold">
        Start here <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
      </span>
    </div>
  );
}

export default function Home() {
  const pair = beforeAfterPairs[0];
  const tabs = [
    { label: "Sofas", products: products.filter((p) => ["standard-sofas", "l-shaped-sofas", "u-shaped-sectionals", "sofa-beds"].includes(p.category)) },
    { label: "Recliners", products: productsIn("living-room", "recliner-sofas") },
    { label: "Dining", products: productsIn("dining-room") },
    { label: "Bedroom", products: productsIn("bedroom") },
    { label: "Office", products: productsIn("office") },
    { label: "Curtains and fabrics", products: productsIn("soft-furnishings") },
  ];


  return (
    <>
      <JsonLd data={webPageLd({ path: "/", name: seo.defaultTitle, description: seo.defaultDescription })} />
      {/* Hero: headline on the left, the restoration film framed on the right (ends on the logo) */}
      <section className="hero-surface relative overflow-hidden text-white">
        <div className="container-x relative grid items-center gap-9 pb-14 pt-[96px] lg:min-h-[92svh] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14 lg:pb-20 lg:pt-[104px]">
          <div className="reveal max-w-xl">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-white/80">
              <span className="h-[3px] w-8 rounded-full bg-crimson" aria-hidden />
              Repair · Restore · Reupholster · {localArea}
            </p>
            <h1 className="mt-5 text-[2.6rem] font-semibold leading-[1.04] sm:text-6xl lg:text-[3.5rem] xl:text-[3.9rem]">
              Crafted for living.
              <span className="mt-1 block italic text-[#e9d6bd]">Restored to last.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/85">
              Worn, torn or tired furniture brought back to life by hand in our workshop, and new sofas, recliners, dining sets and beds made to order.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote" className="btn btn-primary">
                Get a repair quote
              </Link>
              <Link href="/shop" className="btn btn-light">
                Shop furniture
              </Link>
            </div>
            <ul className="mt-9 hidden gap-2.5 text-[0.95rem] text-white/85 sm:grid">
              {HERO_POINTS.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 rounded-full bg-crimson p-[3px] text-white" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            {socialLinks.length > 0 && (
              <div className="mt-9 flex items-center gap-4">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">Follow our work</span>
                <SocialIcons links={socialLinks} size="sm" />
              </div>
            )}
          </div>

          {/* Film first on phones so it is seen without scrolling; on the right on desktop */}
          <figure className="reveal relative mx-auto w-full max-w-[720px] max-lg:order-first lg:max-w-none">
            <div className="relative">
              {/* Offset mahogany frame and crimson keystone, taken from the FR logo */}
              <div className="absolute -bottom-2.5 -right-2.5 left-2.5 top-2.5 rounded-[14px] border-2 border-mahogany/70 sm:-bottom-4 sm:-right-4 sm:left-4 sm:top-4" aria-hidden />
              <div className="relative aspect-video overflow-hidden rounded-[12px] bg-charcoal shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)] ring-1 ring-white/15">
                <HeroFilm />
              </div>
              <span className="hero-keystone absolute left-1/2 top-0 h-4 w-12 -translate-x-1/2 -translate-y-[2px] bg-crimson sm:h-5 sm:w-14" aria-hidden />
            </div>
            <figcaption className="relative mt-6 max-sm:hidden flex flex-wrap items-center justify-between gap-3 text-sm text-white/75">
              <span>From worn to restored, finished by hand in our workshop.</span>
              <Link href="/our-work" className="inline-flex items-center gap-1 font-bold text-white hover:text-[#e9d6bd]">
                See our work <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Three doors */}
      <section className="container-x py-20">
        <div className="grid gap-4 md:grid-cols-3">
          <Link href="/shop" className="group relative block aspect-[4/5] overflow-hidden rounded-[6px] bg-[#f3efe8] md:aspect-[3/4]">
            <Image src="/media/products/u-shaped-sectional.webp" alt="Beige U-shaped sectional sofa" fill sizes="(min-width:768px) 33vw, 100vw" className="object-contain p-6 pb-32 transition-transform duration-700 group-hover:scale-105" />
            <DoorText icon={Sofa} title="Buy furniture" text="Browse eight departments and ask for a price on WhatsApp." dark={false} />
          </Link>
          <Link href="/studio" className="group relative block aspect-[4/5] overflow-hidden rounded-[6px] bg-[#efe9df] md:aspect-[3/4]">
            <div className="absolute inset-x-0 top-0 bottom-28">
              <Sofa3DPreview />
            </div>
            <span className="absolute left-4 top-4 rounded-full bg-crimson px-3 py-1 text-xs font-bold text-white">Live 3D</span>
            <DoorText icon={Box} title="Design it in 3D" text="Choose the shape, fabric and colour of your sofa and watch it turn." dark={false} />
          </Link>
          <Link href="/quote" className="group relative block aspect-[4/5] overflow-hidden rounded-[6px] bg-charcoal text-white md:aspect-[3/4]">
            {pair ? (
              <div className="absolute inset-x-0 top-0 bottom-28">
                <Image src={pair.after} alt={`${pair.title}, after`} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
              </div>
            ) : (
              <>
                <Image src="/media/client/before-tan-leather-3-seater.webp" alt="Leather sofa with peeling surface, brought in for repair" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-charcoal">Before repair</span>
              </>
            )}
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(20,18,16,0.9)_0%,rgba(20,18,16,0)_55%)]" />
            <DoorText icon={Wrench} title="Repair and restore" text="Tell us about your furniture and send photos for a quote." dark />
          </Link>
        </div>
        {pair && (
          <div className="mt-6 grid items-center gap-6 rounded-[6px] bg-white p-4 md:grid-cols-2 md:p-6">
            <BeforeAfter before={pair.before} after={pair.after} alt={pair.title} />
            <div>
              <p className="eyebrow">Before and after</p>
              <h3 className="mt-2 text-2xl font-semibold">{pair.title}</h3>
              <p className="mt-2 text-stone">Drag the handle to compare. This is a real job from our workshop.</p>
              <Link href="/quote" className="btn btn-primary mt-6">Get a repair quote</Link>
            </div>
          </div>
        )}
      </section>

      {/* Shop by department */}
      <section className="bg-white py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Shop by department</p>
              <h2 className="mt-2 text-4xl font-semibold">Everything for the home and office</h2>
            </div>
            <Link href="/shop" className="inline-flex items-center gap-1 font-bold text-crimson">
              View all <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {departments.map((d) => {
              const cover = departmentCover(d.slug);
              return (
                <Link key={d.slug} href={`/shop/${d.slug}`} className="group block">
                  <div className="relative aspect-square overflow-hidden rounded-[6px] bg-ivory">
                    {cover ? (
                      <Image src={cover.src} alt={cover.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                    ) : (
                      <div className="grid h-full place-items-center font-display text-5xl text-mahogany/30">{d.name.charAt(0)}</div>
                    )}
                  </div>
                  <h3 className="mt-3 font-sans text-base font-bold group-hover:text-crimson">{d.name}</h3>
                  <p className="text-sm text-stone">{d.categories.length} categories</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* The collection */}
      <section className="container-x py-20">
        <p className="eyebrow">The collection</p>
        <h2 className="mt-2 text-4xl font-semibold">Pieces to start from</h2>
        <p className="mt-3 max-w-xl text-stone">
          Every piece can be made in the fabric and colour you choose. Pictures marked &ldquo;Our work&rdquo; are the workshop&rsquo;s own photos; &ldquo;Style illustration&rdquo; pictures show a style we can make.
        </p>
        <div className="mt-8">
          <CollectionTabs tabs={tabs} />
        </div>
      </section>

      {/* 3D Studio teaser */}
      <section className="bg-ivory-2">
        <div className="container-x grid items-center gap-10 py-20 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-[#efe9df]">
            <Image src="/media/renders/sofa-3d-studio.webp" alt="3D render of a sofa from our studio" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
            <span className="absolute left-4 top-4 rounded-full bg-crimson px-3 py-1 text-xs font-bold text-white">3D Studio</span>
          </div>
          <div>
            <p className="eyebrow">Design it in 3D</p>
            <h2 className="mt-2 text-4xl font-semibold">Choose the shape, the fabric, the colour. See it before it&rsquo;s made.</h2>
            <p className="mt-4 max-w-md text-stone">
              Turn the sofa around, try different fabrics and leg finishes, then send your design to us on WhatsApp in one tap.
            </p>
            <Link href="/studio" className="btn btn-navy mt-8">
              Open the 3D Studio <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Restoration spotlight */}
      <section className="bg-charcoal text-white">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow !text-[#d9a77d]">Repair and restoration</p>
            <h2 className="mt-2 text-4xl font-semibold">Keep the sofa you love.</h2>
            <p className="mt-4 max-w-md leading-relaxed text-white/80">
              Peeling leather, sagging seats, broken frames and stuck recliner mechanisms. We reupholster, rebuild and restore, so your furniture comes back looking and feeling right.
            </p>
            <ul className="mt-6 space-y-2 text-white/85">
              {["Fabric and leather reupholstery", "Foam and cushion replacement", "Frame repairs", "Recliner mechanism repair", "Wood polishing and refinishing"].map((s) => (
                <li key={s} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden /> {s}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote" className="btn btn-primary">
                Get a repair quote
              </Link>
              <Link href="/services" className="btn btn-light">
                See all services
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { name: "before-peeling-leather", label: "Peeling leather before repair" },
              { name: "workshop-team-repair", label: "Workshop team repairing a sofa" },
              { name: "onsite-sofa-repair", label: "On-site sofa repair" },
            ].map((c) => (
              <figure key={c.name} className="overflow-hidden rounded-[6px]">
                <div className="aspect-[9/16]">
                  <LoopClip name={c.name} label={c.label} />
                </div>
                <figcaption className="mt-2 text-xs text-white/60">{c.label}</figcaption>
              </figure>
            ))}
            {[
              { src: "/media/client/before-tan-leather-2-seater.webp", label: "Before: peeling leather 2-seater" },
              { src: "/media/client/before-tan-leather-3-seater.webp", label: "Before: peeling leather 3-seater" },
              { src: "/media/client/sofa-grey-suede-2-seater.webp", label: "Before: worn grey sofa" },
            ].map((b) => (
              <figure key={b.src}>
                <div className="relative aspect-square overflow-hidden rounded-[6px]">
                  <Image src={b.src} alt={b.label} fill sizes="(min-width:1024px) 14vw, 33vw" className="object-cover" />
                  <span className="absolute left-2 top-2 rounded-full bg-white px-2 py-0.5 text-[0.65rem] font-bold text-charcoal">Before</span>
                </div>
                <figcaption className="mt-2 text-xs text-white/60">{b.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="container-x py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Materials</p>
            <h2 className="mt-2 text-4xl font-semibold">Fabrics, leathers and wood finishes</h2>
          </div>
          <Link href="/materials" className="inline-flex items-center gap-1 font-bold text-crimson">
            Explore materials <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="no-scrollbar -mx-6 mt-10 flex gap-4 overflow-x-auto px-6 md:mx-0 md:grid md:grid-cols-6 md:px-0">
          {MATERIALS.map((m) => (
            <div key={m.name} className="w-40 shrink-0 md:w-auto">
              <div className="relative aspect-square overflow-hidden rounded-[6px]" style={{ background: m.colour }}>
                <Image src={m.image} alt={`${m.name} sample`} fill sizes="(min-width:768px) 16vw, 160px" className="object-cover" />
              </div>
              <p className="mt-3 text-sm font-bold">{m.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How we work */}
      <section className="bg-white py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow">How we work</p>
            <h2 className="mt-2 text-4xl font-semibold">Four simple steps</h2>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2">
              {STEPS.map((s) => (
                <li key={s.title}>
                  <s.icon className="h-7 w-7 text-crimson" aria-hidden />
                  <h3 className="mt-3 font-sans text-lg font-bold">{s.title}</h3>
                  <p className="mt-1 text-stone">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="mx-auto aspect-[9/16] w-full max-w-xs overflow-hidden rounded-[6px]">
            <LoopClip name="workshop-team-repair" label="Our team at work in the workshop" />
          </div>
        </div>
      </section>

      {/* Delivered to homes */}
      <section className="container-x py-20">
        <p className="eyebrow">Delivered to homes</p>
        <h2 className="mt-2 text-4xl font-semibold">Recent work</h2>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          <div className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-[6px]">
            <Image src="/media/client/sectional-black-leather.webp" alt="Black leather recliner sectional in a living room" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-[6px]">
            <Image src="/media/client/sectional-brown-fabric.webp" alt="Brown fabric recliner sectional in a living room" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </div>
          {[
            { name: "delivered-grey-recliners", label: "Grey recliners delivered" },
            { name: "delivered-cream-recliners", label: "Cream recliners delivered" },
            { name: "delivered-brown-recliners", label: "Brown recliners delivered" },
            { name: "recliner-set-yard", label: "Recliner set ready for delivery" },
          ].map((c) => (
            <div key={c.name} className="aspect-[9/16] overflow-hidden rounded-[6px]">
              <LoopClip name={c.name} label={c.label} />
            </div>
          ))}
        </div>
        <Link href="/our-work" className="mt-8 inline-flex items-center gap-1 font-bold text-crimson">
          See more of our work <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </section>

      <Testimonials />

      {/* Message us */}
      <section className="bg-crimson text-white">
        <div className="container-x flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center">
          <div>
            <h2 className="text-4xl font-semibold">Talk to us on WhatsApp</h2>
            <p className="mt-2 max-w-lg text-white/85">
              Send a photo of what you want made or repaired, and we&rsquo;ll reply with options and a price.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={waLink("Hello Furniture Repair, I'd like to ask about your furniture and services.")} target="_blank" rel="noopener" className="btn bg-white text-crimson hover:bg-ivory">
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
            {business.phone && (
              <a href={`tel:+${business.phoneIntl}`} className="btn btn-light">
                Call {business.phone}
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
