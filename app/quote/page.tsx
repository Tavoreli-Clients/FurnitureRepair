import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { QuoteWizard } from "@/components/QuoteWizard";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = pageMeta({
  title: "Get a repair quote",
  description:
    "Tell us what needs fixing, add photos of your furniture, and we'll reply on WhatsApp with what it needs and a price.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <>
      <PageHeader
        eyebrow="Get a quote"
        title="Tell us about your furniture"
        intro="Five short steps. Photos are required, because they let us give you an accurate price."
        crumbs={[{ href: "/", label: "Home" }, { label: "Get a quote" }]}
      />
      <section className="container-x py-12">
        <QuoteWizard
          services={SERVICES.map((s) => ({
            id: s.id,
            name: s.name,
            benefit: s.benefit,
          }))}
        />
      </section>
    </>
  );
}
