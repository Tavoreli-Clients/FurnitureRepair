import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { Box, Hammer, Scissors, Sofa } from "lucide-react";
import { LoopClip } from "@/components/LoopClip";
import { PageHeader } from "@/components/PageHeader";
import { Sofa3DPreview } from "@/components/studio/Sofa3DPreview";

export const metadata: Metadata = pageMeta({
  title: "About us",
  description:
    "Furniture Repair makes new furniture to order and repairs, restores and reupholsters the furniture you already own.",
  path: "/about",
});

const WHAT = [
  {
    icon: Sofa,
    title: "New furniture, made to order",
    text: "Sofas, recliners, beds, dining sets, office and outdoor pieces, built to your size, fabric and colour.",
  },
  {
    icon: Hammer,
    title: "Repair and restoration",
    text: "Broken frames, sagging seats, stuck recliners and tired wood put right by hand.",
  },
  {
    icon: Scissors,
    title: "Reupholstery and curtains",
    text: "New fabric or leather for the pieces you love, and curtains made to match.",
  },
  {
    icon: Box,
    title: "Design it in 3D",
    text: "See your sofa in 3D before it's made, then send the design to us in one tap.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A workshop for the furniture you live with"
        crumbs={[{ href: "/", label: "Home" }, { label: "About" }]}
      />

      <section className="container-x grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_1fr]">
        <div className="prose-fr max-w-2xl text-lg">
          <p>
            Furniture Repair makes new furniture to order and brings tired
            furniture back to life. We build sofas, recliners, beds and dining
            sets, and we repair, restore and reupholster the pieces you already
            own.
          </p>
          <p>
            Every job starts with a conversation. You send a photo or choose a
            design, we agree the fabric, colour, size and price with you on
            WhatsApp, and then the work is done by hand in our workshop.
          </p>
          <p>
            Photos marked &ldquo;Our work&rdquo; on this website come from our
            own workshop and deliveries. Pictures marked &ldquo;Design we
            make&rdquo; or &ldquo;Style illustration&rdquo; show designs we can
            make for you.
          </p>
        </div>
        <div className="grid grid-cols-[0.75fr_1fr] gap-3">
          <div className="row-span-2 aspect-[9/16] overflow-hidden rounded-[6px] bg-charcoal">
            <LoopClip
              name="workshop-team-repair"
              label="Our team at work in the workshop"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[6px]">
            <Image
              src="/media/client/sectional-black-leather.webp"
              alt="Black leather recliner sectional"
              fill
              sizes="25vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[6px]">
            <Image
              src="/media/client/dining-marble-gold.webp"
              alt="Marble and gold dining set"
              fill
              sizes="25vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-x">
          <h2 className="text-3xl font-semibold">What we do</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WHAT.map((w) => (
              <div key={w.title}>
                <w.icon className="h-7 w-7 text-crimson" aria-hidden />
                <h3 className="mt-3 font-sans text-lg font-bold">{w.title}</h3>
                <p className="mt-1 text-stone">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x grid items-center gap-10 py-16 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[6px]">
          <Sofa3DPreview />
        </div>
        <div>
          <p className="eyebrow">Our 3D Studio</p>
          <h2 className="mt-2 text-3xl font-semibold">
            See it before we make it
          </h2>
          <p className="mt-3 text-stone">
            Choose the shape, upholstery, colour and legs of your sofa and turn
            it around on screen. More furniture types are being added.
          </p>
          <Link href="/studio" className="btn btn-navy mt-6">
            Open the 3D Studio
          </Link>
        </div>
      </section>

      <section className="bg-ivory-2 py-16">
        <div className="container-x">
          <h2 className="text-3xl font-semibold">From the workshop</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              ["workshop-recliner-rebuild", "Rebuilding a recliner"],
              ["sofa-bed-mechanism", "Sofa bed mechanism"],
              ["tufted-leather-bed", "Tufted leather bed"],
              ["delivered-cream-recliners", "Recliners delivered"],
            ].map(([n, l]) => (
              <figure key={n}>
                <div className="aspect-[9/16] overflow-hidden rounded-[6px] bg-charcoal">
                  <LoopClip name={n} label={l} />
                </div>
                <figcaption className="mt-2 text-sm text-stone">{l}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/our-work" className="btn btn-navy">
              See our work
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
