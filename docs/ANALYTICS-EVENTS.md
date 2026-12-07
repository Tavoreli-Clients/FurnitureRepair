# Conversion events

Tracking switches on when `ga4MeasurementId` (G-XXXXXXXXXX) or `gtmContainerId` (GTM-XXXXXXX) is set in `content/seo/site.json`. Use one of the two to send data to GA4, not both, or page views are counted twice.

Every event is sent to GA4 with `gtag('event', …)` when GA4 is loaded, and pushed to `window.dataLayer` as `{ event: "<name>", … }` for Tag Manager. Each carries `page_path`.

| Event | Fires when | Extra fields |
| --- | --- | --- |
| `whatsapp_click` | Any WhatsApp link is clicked (header, floating button, service pages, contact…) except on product pages | `link_location`, `link_text` |
| `product_enquiry` | A WhatsApp link is clicked on a product page (`/shop/<dept>/<category>/<product>`) | `link_location`, `link_text` |
| `phone_click` | A `tel:` link is clicked | `link_location` |
| `email_click` | A `mailto:` link is clicked (once an email is added) | `link_location` |
| `quote_start` | A link to `/quote` is clicked from another page | `link_location`, `link_text`, `service` |
| `quote_submit` | The quote form is sent (photos uploaded, shared, or handed to WhatsApp) | `service`, `method` (uploaded, shared, manual), `photos` |
| `studio_design_send` | "Send this design on WhatsApp" is clicked in the 3D Studio | `link_location` |

`link_location` is `header`, `footer`, `floating-button` or `page`. Mark an element with `data-track-location="…"` to name a new placement, or `data-track="<event>"` to give it its own event.

## In GA4

1. Admin → Events: once each event has fired, mark `quote_submit`, `product_enquiry`, `whatsapp_click`, `phone_click` and `studio_design_send` as **key events**.
2. Admin → Custom definitions: add event-scoped dimensions for `link_location`, `service` and `method` to break the reports down.

Checked 7 December 2026 with a test container ID on a production build: WhatsApp on a product page gave `product_enquiry` (floating-button), the phone link gave `phone_click`, "Get a quote" on a service page gave `quote_start` (service sofa-repair), and the Studio button gave `studio_design_send`.
