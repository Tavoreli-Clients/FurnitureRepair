import Script from "next/script";
import { seo } from "@/lib/seo";
import { ConversionTracker } from "./ConversionTracker";

/**
 * Google Analytics 4 and/or Google Tag Manager, each loaded only when its ID is
 * set in content/seo/site.json. Use one of them to send to GA4, not both, or
 * page views are counted twice. Conversion events (lib/track.ts) go to both.
 */
export function Analytics() {
  const ga = seo.ga4MeasurementId;
  const gtm = (seo as { gtmContainerId?: string | null }).gtmContainerId;
  if (!ga && !gtm) return null;
  return (
    <>
      {gtm ? (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}
        </Script>
      ) : null}
      {ga ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${ga}');`}
          </Script>
        </>
      ) : null}
      <ConversionTracker />
    </>
  );
}
