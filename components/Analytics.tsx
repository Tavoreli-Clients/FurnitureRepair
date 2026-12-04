import Script from "next/script";
import { seo } from "@/lib/seo";

/** Google Analytics 4. Loads only when ga4MeasurementId is set in content/seo/site.json. */
export function Analytics() {
  const id = seo.ga4MeasurementId;
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  );
}
