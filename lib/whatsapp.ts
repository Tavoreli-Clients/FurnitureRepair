import businessJson from "@/content/business.json";

export const WHATSAPP_NUMBER = businessJson.whatsappIntl ?? "";

export function waLink(message: string, src?: string) {
  const text = src ? `${message}` : message;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function productMessage(name: string, url: string, extra?: string) {
  return [
    `Hello Furniture Repair, I'm interested in the ${name}.`,
    extra ? extra : null,
    `Could you share the price and availability?`,
    url,
  ]
    .filter(Boolean)
    .join("\n");
}

export const SITE_URL = businessJson.siteUrl;
