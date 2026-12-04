import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { SofaConfigurator } from "@/components/studio/SofaConfigurator";

export const metadata: Metadata = pageMeta({
  title: "3D Studio: design your sofa",
  description: "Choose the shape, upholstery, colour and legs of your sofa in 3D, then send the design to us on WhatsApp.",
  path: "/studio",
});

export default function StudioPage() {
  return (
    <>
      <PageHeader
        eyebrow="3D Studio"
        title="Design your sofa"
        intro="Choose the shape, upholstery, colour and legs, turn it around, then send your design to us on WhatsApp. More furniture types are coming to the studio soon."
        crumbs={[{ href: "/", label: "Home" }, { label: "3D Studio" }]}
      />
      <section className="container-x py-10">
        <SofaConfigurator />
      </section>
    </>
  );
}
