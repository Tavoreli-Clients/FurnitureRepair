import Image from "next/image";
import Link from "next/link";
import { business, departments, socialLinks } from "@/lib/content";
import { waLink } from "@/lib/whatsapp";
import { SERVICE_PAGES } from "@/lib/service-pages";
import { Logo } from "./Logo";
import { SocialIcons } from "./SocialIcons";

const SERVICES = SERVICE_PAGES.map((s) => ({ href: `/services/${s.slug}`, label: s.name }));

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/75">
            New furniture made to order, and the pieces you already love repaired, restored and reupholstered.
          </p>
          {socialLinks.length > 0 && (
            <div className="mt-6">
              <p className="eyebrow !text-white/75">Follow our work</p>
              <SocialIcons links={socialLinks} className="mt-3" />
            </div>
          )}
        </div>
        <div>
          <h2 className="eyebrow !text-white/75">Shop</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {departments.map((d) => (
              <li key={d.slug}>
                <Link href={`/shop/${d.slug}`} className="text-white/85 hover:text-white">
                  {d.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow !text-white/75">Services</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICES.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="text-white/85 hover:text-white">
                  {s.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/quote" className="font-semibold text-white hover:underline">
                Get a repair quote
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow !text-white/75">Contact</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/85">
            {business.phone && (
              <li>
                <a href={`tel:+${business.phoneIntl}`} className="hover:text-white">
                  Call {business.phone}
                </a>
              </li>
            )}
            <li>
              <a href={waLink("Hello Furniture Repair, I have a question.")} target="_blank" rel="noopener" className="hover:text-white">
                WhatsApp us
              </a>
            </li>
            {business.email && (
              <li>
                <a href={`mailto:${business.email}`} className="hover:text-white">
                  {business.email}
                </a>
              </li>
            )}
            {business.addressLine && <li>{business.addressLine}</li>}
            {business.hours?.map((h) => (
              <li key={h.days}>
                {h.days}: {h.time}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-x flex flex-col gap-4 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
            <p>© {new Date().getFullYear()} {business.name}. Prices on request.</p>
            <nav aria-label="Legal" className="flex gap-4">
              <Link href="/resources" className="hover:text-white">Guides and advice</Link>
              <Link href="/terms" className="hover:text-white">Terms and Conditions</Link>
              <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            </nav>
          </div>
          <a href="https://tavoreli.tech" target="_blank" rel="noopener" className="flex items-center gap-2 hover:text-white">
            Website by
            <Image src="/media/brand/tavoreli-tech-logo-white.png" alt="Tavoreli Tech" width={60} height={24} className="h-6 w-auto" />
          </a>
        </div>
      </div>
    </footer>
  );
}
