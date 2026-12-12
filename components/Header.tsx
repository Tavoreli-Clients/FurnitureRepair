"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { SocialIcons, type SocialLink } from "./SocialIcons";

type Dep = { slug: string; name: string; categories: { slug: string; name: string }[] };

const NAV = [
  { href: "/studio", label: "3D Studio" },
  { href: "/services", label: "Services" },
  { href: "/our-work", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header({ departments, social, waHref }: { departments: Dep[]; social: SocialLink[]; waHref: string }) {
  const pathname = usePathname();
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [openDep, setOpenDep] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMega(false);
    setMobile(false);
    setShopOpen(false);
    setOpenDep(null);
  }

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const transparent = overHero && !scrolled && !mega;
  const text = transparent ? "text-white" : "text-charcoal";

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        transparent ? "bg-transparent" : "border-b border-line bg-ivory/95 backdrop-blur"
      }`}
      onMouseLeave={() => setMega(false)}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Logo light={transparent} />

        <nav aria-label="Main" className={`hidden items-center gap-7 text-[0.95rem] font-semibold lg:flex ${text}`}>
          <button
            type="button"
            className="flex items-center gap-1 py-6"
            aria-expanded={mega}
            aria-controls="mega-menu"
            onMouseEnter={() => setMega(true)}
            onClick={() => setMega((v) => !v)}
          >
            Shop <ChevronDown className="h-4 w-4" aria-hidden />
          </button>
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`py-6 hover:text-crimson ${pathname.startsWith(n.href) ? "text-crimson" : ""}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SocialIcons links={social} tone={transparent ? "light" : "dark"} size="sm" className="mr-2 hidden xl:flex" />
          <a
            href={waHref}
            target="_blank"
            rel="noopener"
            aria-label="Chat with us on WhatsApp"
            className={`grid h-11 w-11 place-items-center rounded-full ${text} hover:text-crimson`}
          >
            <WhatsAppIcon className="h-6 w-6" />
          </a>
          <Link href="/quote" className="btn btn-primary hidden sm:inline-flex">
            Get a Quote
          </Link>
          <button
            type="button"
            className={`grid h-11 w-11 place-items-center lg:hidden ${text}`}
            aria-label="Open menu"
            aria-expanded={mobile}
            onClick={() => setMobile(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {mega && (
        <div id="mega-menu" className="hidden border-t border-line bg-ivory lg:block" onMouseEnter={() => setMega(true)}>
          <div className="container-x grid grid-cols-4 gap-x-10 gap-y-8 py-10">
            {departments.map((d) => (
              <div key={d.slug}>
                <Link href={`/shop/${d.slug}`} className="font-display text-lg font-semibold hover:text-crimson">
                  {d.name}
                </Link>
                <ul className="mt-3 space-y-1.5 text-sm text-stone">
                  {d.categories.slice(0, 6).map((c) => (
                    <li key={c.slug}>
                      <Link href={`/shop/${d.slug}/${c.slug}`} className="hover:text-crimson">
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-line">
            <div className="container-x flex items-center justify-between py-4 text-sm">
              <span className="text-stone">Prices on request. Message us on WhatsApp for any piece.</span>
              <Link href="/shop" className="font-bold text-crimson">
                View the full catalogue
              </Link>
            </div>
          </div>
        </div>
      )}

    </header>
      {mobile && (
        <div className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ivory lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="container-x flex h-[72px] items-center justify-between">
            <Logo />
            <button type="button" className="grid h-11 w-11 place-items-center" aria-label="Close menu" onClick={() => setMobile(false)}>
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav aria-label="Mobile" className="container-x flex-1 pb-10">
            <div className="mt-4 border-y border-line">
              <button
                type="button"
                className="flex min-h-14 w-full items-center justify-between font-display text-xl"
                aria-expanded={shopOpen}
                aria-controls="mobile-shop"
                onClick={() => setShopOpen((v) => !v)}
              >
                Shop
                <ChevronDown className={`h-5 w-5 transition-transform ${shopOpen ? "rotate-180" : ""}`} aria-hidden />
              </button>
              {shopOpen && (
                <ul id="mobile-shop" className="pb-3">
                  {departments.map((d) => (
                    <li key={d.slug} className="border-t border-line/70">
                      <div className="flex items-center">
                        <Link href={`/shop/${d.slug}`} className="flex min-h-12 flex-1 items-center pl-3 text-[1rem] font-semibold">
                          {d.name}
                        </Link>
                        {d.categories.length > 0 && (
                          <button
                            type="button"
                            className="grid h-12 w-12 place-items-center text-stone"
                            aria-label={`${openDep === d.slug ? "Hide" : "Show"} ${d.name} categories`}
                            aria-expanded={openDep === d.slug}
                            onClick={() => setOpenDep((v) => (v === d.slug ? null : d.slug))}
                          >
                            <ChevronDown className={`h-4 w-4 transition-transform ${openDep === d.slug ? "rotate-180" : ""}`} aria-hidden />
                          </button>
                        )}
                      </div>
                      {openDep === d.slug && (
                        <ul className="mb-2 ml-3 rounded-[6px] bg-white py-1">
                          <li>
                            <Link href={`/shop/${d.slug}`} className="flex min-h-11 items-center px-4 text-sm font-semibold text-crimson">
                              All {d.name}
                            </Link>
                          </li>
                          {d.categories.map((c) => (
                            <li key={c.slug}>
                              <Link href={`/shop/${d.slug}/${c.slug}`} className="flex min-h-11 items-center px-4 text-sm">
                                {c.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                  <li className="border-t border-line/70">
                    <Link href="/shop" className="flex min-h-12 items-center pl-3 text-[1rem] font-bold text-crimson">
                      Full catalogue
                    </Link>
                  </li>
                </ul>
              )}
            </div>
            <ul className="divide-y divide-line border-b border-line">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="flex min-h-14 items-center font-display text-xl">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <Link href="/quote" className="btn btn-primary">
                Get a repair quote
              </Link>
              <a href={waHref} target="_blank" rel="noopener" className="btn btn-outline">
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
            </div>
            {social.length > 0 && (
              <div className="mt-8">
                <p className="eyebrow">Follow our work</p>
                <SocialIcons links={social} tone="dark" className="mt-3" />
              </div>
            )}
          </nav>
        </div>
      )}
    </>
  );
}
