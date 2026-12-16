import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { LiveChat } from "@/components/LiveChat";
import { business, departments, socialLinks } from "@/lib/content";
import { waLink } from "@/lib/whatsapp";
import { businessLd, seo, websiteLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@/components/Analytics";
import { SplashLoader } from "@/components/SplashLoader";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: { default: seo.defaultTitle, template: `%s | ${seo.siteName}` },
  description: seo.defaultDescription,
  applicationName: seo.siteName,
  formatDetection: { telephone: false },
  openGraph: { type: "website", siteName: seo.siteName, locale: seo.locale, images: [{ url: seo.defaultImage, width: 1280, height: 720 }] },
  twitter: { card: "summary_large_image", images: [seo.defaultImage] },
  verification: {
    ...(seo.googleSiteVerification ? { google: seo.googleSiteVerification } : {}),
    ...(seo.bingSiteVerification ? { other: { "msvalidate.01": seo.bingSiteVerification } } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#1b4f72",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const deps = departments.map((d) => ({ slug: d.slug, name: d.name, categories: d.categories }));
  return (
    <html lang="en-KE" className={`${fraunces.variable} ${manrope.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <SplashLoader />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:p-3">
          Skip to content
        </a>
        <Header departments={deps} social={socialLinks} waHref={waLink("Hello Furniture Repair, I'd like to ask about your furniture and services.")} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFab />
        <LiveChat />
        <JsonLd data={[businessLd(), websiteLd()]} />
        <Analytics />
      </body>
    </html>
  );
}
