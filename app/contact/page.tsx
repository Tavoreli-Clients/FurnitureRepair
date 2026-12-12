import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { business, socialLinks } from "@/lib/content";
import { SocialIcons } from "@/components/SocialIcons";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description: "Message us on WhatsApp or call to ask about furniture, repairs and prices.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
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
    </>
  );
}
