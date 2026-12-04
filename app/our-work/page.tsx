import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { LoopClip } from "@/components/LoopClip";
import { PageHeader } from "@/components/PageHeader";
import { Testimonials } from "@/components/Testimonials";

export const metadata: Metadata = pageMeta({
  title: "Our work",
  description:
    "Photos and videos of furniture made, repaired and delivered by our workshop.",
  path: "/our-work",
});

const PHOTOS = [
  ["sectional-black-leather", "Black leather recliner sectional"],
  ["sectional-brown-fabric", "Brown fabric recliner sectional"],
  ["recliner-grey-3-seater", "Grey three-seater recliner"],
  ["recliner-grey-2-seater-console", "Grey two-seater recliner with console"],
  ["recliner-brown-2-seater-console", "Brown two-seater recliner with console"],
  ["recliner-cream-fabric", "Cream fabric recliner"],
  ["sofa-set-tufted-brown", "Tufted brown sofa set"],
  ["armchairs-tufted-pair", "Brown patterned armchairs"],
  ["dining-carved-mahogany", "Carved wood dining set"],
  ["dining-solid-wood-6", "Solid wood dining set"],
  ["dining-round-4", "Round dining set"],
  ["dining-marble-gold", "Marble and gold dining set"],
];

const CLIPS = [
  ["workshop-recliner-rebuild", "Rebuilding a recliner"],
  ["workshop-team-repair", "The team at work"],
  ["before-peeling-leather", "Peeling leather, before repair"],
  ["onsite-sofa-repair", "On-site sofa repair"],
  ["sofa-bed-mechanism", "Sofa bed mechanism"],
  ["tufted-leather-bed", "Tufted leather bed"],
  ["delivered-grey-recliners", "Grey recliners delivered"],
  ["delivered-cream-recliners", "Cream recliners delivered"],
  ["delivered-brown-recliners", "Brown recliners delivered"],
  ["recliner-set-yard", "Recliner set ready to go"],
];

const MIXED: { type: "clip" | "photo"; name: string; label: string }[] = [];
for (let i = 0; i < Math.max(PHOTOS.length, CLIPS.length); i++) {
  if (CLIPS[i])
    MIXED.push({ type: "clip", name: CLIPS[i][0], label: CLIPS[i][1] });
  if (PHOTOS[i])
    MIXED.push({ type: "photo", name: PHOTOS[i][0], label: PHOTOS[i][1] });
}

export default function OurWorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title="From the workshop"
        intro="Every photo and video on this page is the workshop's own work. Before-and-after comparisons will be added as matching pairs are confirmed."
        crumbs={[{ href: "/", label: "Home" }, { label: "Our work" }]}
      />
      <section className="container-x py-16">
        <div className="columns-2 gap-3 md:columns-3 lg:columns-4 [&>*]:mb-3">
          {MIXED.map((m) =>
            m.type === "clip" ? (
              <figure key={m.name} className="break-inside-avoid">
                <div className="aspect-[9/16] overflow-hidden rounded-[6px] bg-charcoal">
                  <LoopClip name={m.name} label={m.label} />
                </div>
                <figcaption className="mt-2 text-sm text-stone">
                  {m.label}
                </figcaption>
              </figure>
            ) : (
              <figure key={m.name} className="break-inside-avoid">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[6px]">
                  <Image
                    src={`/media/client/${m.name}.webp`}
                    alt={m.label}
                    fill
                    sizes="(min-width:1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-sm text-stone">
                  {m.label}
                </figcaption>
              </figure>
            ),
          )}
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/quote" className="btn btn-primary">
            Get a repair quote
          </Link>
          <Link href="/shop" className="btn btn-outline">
            Shop furniture
          </Link>
        </div>
      </section>
      <Testimonials />
    </>
  );
}
