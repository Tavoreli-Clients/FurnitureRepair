import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { business } from "@/lib/content";

export const metadata: Metadata = pageMeta({
  title: "Terms and Conditions",
  description: "Terms and conditions for buying furniture and using the repair, restoration, reupholstery, cleaning and curtain services of Furniture Repair.",
  path: "/terms",
});

export default function TermsPage() {
  const contact = [business.phone && `phone or WhatsApp ${business.phone}`, business.email && `email ${business.email}`].filter(Boolean).join(", or ");
  return (
    <LegalPage title="Terms and Conditions" updated="4 December 2026">
      <p>
        These Terms and Conditions apply to the use of this website and to all furniture orders and services provided by Furniture Repair (&ldquo;Furniture Repair&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;). By using this website or placing an order, you (&ldquo;the customer&rdquo;) agree to these terms. Nothing in these terms limits any right you have as a consumer under the Consumer Protection Act, 2012 or any other law of Kenya.
      </p>

      <h2>1. Our website and catalogue</h2>
      <ul>
        <li>Pictures marked &ldquo;Our work&rdquo; show furniture made, repaired or delivered by Furniture Repair. Pictures marked &ldquo;Design we make&rdquo;, &ldquo;Style illustration&rdquo; or &ldquo;3D render&rdquo; show designs and styles we can make; they are not photographs of a specific item in stock.</li>
        <li>Colours, textures and finishes may look different on different screens. 3D Studio previews show the style and colour only and are not exact technical drawings.</li>
        <li>Prices are not listed on the website. All prices, sizes, materials, delivery dates and availability are confirmed by us in writing (including by WhatsApp) before an order is accepted.</li>
      </ul>

      <h2>2. Quotes</h2>
      <ul>
        <li>Quotes are based on the information and photos you give us. If the furniture turns out to need different or additional work once we inspect it, we will explain why and give you a revised quote before continuing.</li>
        <li>Unless we say otherwise, a quote is valid for 14 days, because material prices can change.</li>
      </ul>

      <h2>3. Orders and deposits</h2>
      <ul>
        <li>An order is accepted when we confirm it in writing and, where we ask for one, receive the agreed deposit.</li>
        <li>Custom and made-to-order pieces are made to your chosen design, size, fabric and colour. Because they are made specifically for you, a deposit paid for materials bought or work already started may not be refundable if you cancel, except where the law requires otherwise. We will tell you the deposit amount and these terms before you pay.</li>
        <li>The balance is due on completion or before delivery, as agreed in writing.</li>
        <li>We will issue a receipt for every payment.</li>
      </ul>

      <h2>4. Repairs, restoration, reupholstery and cleaning</h2>
      <ul>
        <li>You confirm that you own the furniture you give us, or have the owner&rsquo;s permission for the work.</li>
        <li>Older furniture may have hidden damage, such as weak frames, worm damage or worn springs, that only shows once work starts. We will tell you about anything significant and agree any extra work and cost with you first.</li>
        <li>Cleaning improves most stains but cannot guarantee their full removal, particularly old, set-in or dye stains.</li>
        <li>Where you supply your own fabric or materials, we are not responsible for defects in those materials, or for shortfalls if the quantity supplied is not enough.</li>
        <li>Please collect repaired furniture, or accept delivery, within 30 days of our notice that it is ready. After that we may charge a reasonable storage fee, which we will tell you about first.</li>
      </ul>

      <h2>5. Delivery, collection and installation</h2>
      <ul>
        <li>Delivery dates are estimates agreed with you. We will let you know promptly of any delay.</li>
        <li>Delivery or collection charges, if any, are agreed before the order is confirmed.</li>
        <li>Please make sure the furniture can fit through doors, stairs and lifts at the delivery address. We will advise you on sizes, but we are not responsible for access we were not told about.</li>
        <li>Please inspect your furniture on delivery and tell us about any visible damage or missing parts as soon as possible, and within 48 hours.</li>
      </ul>

      <h2>6. Warranty and returns</h2>
      <ul>
        <li>We stand behind our workmanship. If there is a defect in our work or materials, contact us and we will inspect it and repair or replace the affected part at no cost where the defect is our responsibility. The warranty period for your piece will be stated in your order confirmation.</li>
        <li>The warranty does not cover normal wear and tear, misuse, accidental damage, exposure to direct sun or moisture, pets, or repairs carried out by others.</li>
        <li>Custom-made pieces cannot be returned simply because you changed your mind, but this does not affect your rights if a piece is faulty, not as described, or not made to the agreed specification.</li>
      </ul>

      <h2>7. Photo uploads and your content</h2>
      <ul>
        <li>When you upload photos with a quote request, you confirm you have the right to share them and that they show furniture, not other people&rsquo;s personal information.</li>
        <li>We use uploaded photos only to assess and price your request, as described in our <Link href="/privacy" className="font-semibold text-crimson">Privacy Policy</Link>. We will only show them as examples of our work with your consent.</li>
      </ul>

      <h2>8. Use of this website</h2>
      <ul>
        <li>All content on this website, including text, photos, videos, logos, 3D models and designs, belongs to Furniture Repair or is used with permission. You may not copy or reuse it for commercial purposes without our written permission.</li>
        <li>You must not misuse the website, including by uploading harmful files, attempting to access it without authorisation, or interfering with its operation, in breach of the Computer Misuse and Cybercrimes Act, 2018.</li>
        <li>We aim to keep the website available and accurate, but we do not guarantee that it will always be free of errors or interruptions.</li>
      </ul>

      <h2>9. Liability</h2>
      <p>
        We are responsible for loss or damage that is a foreseeable result of our breach of these terms or our negligence. We are not responsible for loss that was not foreseeable, for business losses, or for delays caused by events beyond our reasonable control. Nothing in these terms excludes or limits our liability where it would be unlawful to do so.
      </p>

      <h2>10. Complaints and disputes</h2>
      <p>
        If you are unhappy with our furniture or service, please contact us first{contact ? ` by ${contact}` : ""} so we can try to put it right. If we cannot resolve a dispute between us, either party may refer it to mediation, and you may also contact the Competition Authority of Kenya regarding consumer complaints.
      </p>

      <h2>11. Governing law</h2>
      <p>These terms are governed by the laws of Kenya, and the courts of Kenya have jurisdiction over any dispute arising from them.</p>

      <h2>12. Changes to these terms</h2>
      <p>We may update these terms from time to time. The terms in force when you place your order apply to that order.</p>
    </LegalPage>
  );
}
