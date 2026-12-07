/**
 * Conversion events (browser only). Sends each event to GA4 (gtag) when GA4 is
 * loaded, and pushes it to window.dataLayer for Google Tag Manager. Does nothing
 * on the server or when neither is set up. Event names: docs/ANALYTICS-EVENTS.md.
 */
export type TrackEvent =
  | "whatsapp_click"
  | "product_enquiry"
  | "phone_click"
  | "email_click"
  | "quote_start"
  | "quote_submit"
  | "studio_design_send";

type Params = Record<string, string | number | boolean | undefined>;

type TrackWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export function track(event: TrackEvent, params: Params = {}) {
  if (typeof window === "undefined") return;
  const w = window as TrackWindow;
  const data = { page_path: window.location.pathname, ...params };
  try {
    if (typeof w.gtag === "function") w.gtag("event", event, data);
    (w.dataLayer = w.dataLayer || []).push({ event, ...data });
  } catch {
    // Analytics must never break the page.
  }
}
