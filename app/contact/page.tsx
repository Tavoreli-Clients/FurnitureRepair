import type { Metadata } from "next";
import { localise, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, Check, Clock, Mail, MapPin, Phone } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SERVICE_PAGES } from "@/lib/service-pages";
import { PageHeader } from "@/components/PageHeader";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { business, socialLinks } from "@/lib/content";
import { SocialIcons } from "@/components/SocialIcons";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description: "Message Furniture Repair on WhatsApp or call to ask about sofa repair, reupholstery, restoration, curtains and furniture made to order, and get a quote.",
  path: "/contact",
});

const SEND = [
  "Two or three clear photos in daylight: the whole piece and close-ups of any damage.",
  "What you would like done, or a photo of the design you want made.",
  "A rough size, or the number of seats.",
  "Your area, so we can explain collection, on-site work or delivery.",
];

const FAQS = [
  {
    q: "What is the quickest way to get a quote?",
    a: "Send photos on WhatsApp. We look at what the piece needs and reply with a price before any work starts.",
  },
  {
    q: "Which areas do you cover in {area}?",
    a: "Tell us your area when you message us, and we will explain whether we can collect the piece, work on it at your home or office, or deliver it to you.",
  },
  {
    q: "Can I get a price without sending photos?",
    a: "Photos let us see what the piece really needs, so the price is accurate. If you have none yet, describe the piece and we will point you to the right service.",
  },
].map((f) => ({ q: localise(f.q), a: localise(f.a) }));

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <PageHeader
        eyebrow="Contact"
        title="Talk to us"
        intro="WhatsApp is the quickest way to reach us. Send a photo of what you want made or repaired."
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]}
      />
      <section className="container-x grid gap-10 py-16 md:grid-cols-2">
        <div className="space-y-4">
          <a
            href={waLink("Hello Furniture Repair, I'd like to ask about your furniture and services.")}
            target="_blank"
            rel="noopener"
            className="flex items-center gap-4 rounded-[6px] bg-white p-6 hover:shadow-md"
          >
            <WhatsAppIcon className="h-8 w-8 text-[#1f8f4e]" />
            <span>
              <span className="block text-lg font-bold">WhatsApp</span>
              <span className="text-stone">Chat with us{business.phone ? ` on ${business.phone}` : ""}</span>
            </span>
          </a>
          {business.phone && (
            <a href={`tel:+${business.phoneIntl}`} className="flex items-center gap-4 rounded-[6px] bg-white p-6 hover:shadow-md">
              <Phone className="h-8 w-8 text-navy" aria-hidden />
              <span>
                <span className="block text-lg font-bold">Call</span>
                <span className="text-stone">{business.phone}</span>
              </span>
            </a>
          )}
          {business.email && (
            <a href={`mailto:${business.email}`} className="flex items-center gap-4 rounded-[6px] bg-white p-6 hover:shadow-md">
              <Mail className="h-8 w-8 text-navy" aria-hidden />
              <span>
                <span className="block text-lg font-bold">Email</span>
                <span className="text-stone">{business.email}</span>
              </span>
            </a>
          )}
          {business.hours && (
            <div className="flex items-start gap-4 rounded-[6px] bg-white p-6">
              <Clock className="h-8 w-8 text-navy" aria-hidden />
              <ul>
                <li className="text-lg font-bold">Opening hours</li>
                {business.hours.map((h) => (
                  <li key={h.days} className="text-stone">
                    {h.days}: {h.time}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {socialLinks.length > 0 && (
            <div className="rounded-[6px] bg-white p-6">
              <p className="text-lg font-bold">See our latest work</p>
              <p className="text-stone">Repairs, restorations and new pieces from the workshop.</p>
              <SocialIcons links={socialLinks} tone="dark" className="mt-4" />
            </div>
          )}
          <Link href="/quote" className="btn btn-primary w-full">
            Get a repair quote with photos
          </Link>
        </div>
        <div>
          {business.mapEmbedUrl ? (
            <iframe
              src={business.mapEmbedUrl}
              title="Map to our workshop"
              className="aspect-square w-full rounded-[6px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="grid aspect-square place-items-center rounded-[6px] bg-ivory-2 p-10 text-center">
              <div>
                <MapPin className="mx-auto h-10 w-10 text-mahogany" aria-hidden />
                <p className="mt-4 font-display text-2xl">
                  {business.addressLine ?? "Ask us on WhatsApp for directions to the workshop."}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-line bg-white py-16">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-3xl font-semibold">What to send us</h2>
            <ul className="mt-6 space-y-3">
              {SEND.map((x) => (
                <li key={x} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-crimson" aria-hidden /> {x}
                </li>
              ))}
            </ul>
            <h2 className="mt-12 text-3xl font-semibold">Questions people ask</h2>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {FAQS.map((f) => (
                <div key={f.q} className="py-4">
                  <h3 className="text-lg font-semibold">{f.q}</h3>
                  <p className="mt-2 leading-relaxed text-stone">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
          <aside>
            <h2 className="text-2xl font-semibold">What we can help with</h2>
            <ul className="mt-4 space-y-2">
              {SERVICE_PAGES.map((sp) => (
                <li key={sp.slug}>
                  <Link href={`/services/${sp.slug}`} className="flex items-center justify-between rounded-[6px] bg-ivory px-4 py-3 font-semibold hover:text-crimson">
                    {sp.name} <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
