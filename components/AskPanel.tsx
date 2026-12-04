import { WhatsAppIcon } from "./WhatsAppIcon";
import { waLink } from "@/lib/whatsapp";

export function AskPanel({ what }: { what: string }) {
  return (
    <div className="rounded-[6px] border border-line bg-white p-8 md:p-10">
      <h2 className="text-2xl font-semibold">Looking for {what.toLowerCase()}?</h2>
      <p className="mt-2 max-w-xl text-stone">
        We make {what.toLowerCase()} to order. Send us a photo or a description of the style you want, and we&rsquo;ll reply with options and a price.
      </p>
      <a
        href={waLink(`Hello Furniture Repair, I'm looking for ${what.toLowerCase()}. Can you help?`)}
        target="_blank"
        rel="noopener"
        className="btn btn-primary mt-6"
      >
        <WhatsAppIcon /> Ask on WhatsApp
      </a>
    </div>
  );
}
