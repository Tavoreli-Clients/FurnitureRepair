import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppFab() {
  return (
    <a
      href={waLink("Hello Furniture Repair, I'd like to ask about your furniture and services.")}
      target="_blank"
      rel="noopener"
      aria-label="Chat with Furniture Repair on WhatsApp"
      data-track-location="floating-button"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#1f8f4e] text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-transform hover:scale-105"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
