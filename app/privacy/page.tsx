import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";
import { business } from "@/lib/content";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "How Furniture Repair collects, uses and protects your personal data under the Kenya Data Protection Act, 2019.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const contact = [
    business.phone && `phone or WhatsApp ${business.phone}`,
    business.email && `email ${business.email}`,
  ]
    .filter(Boolean)
    .join(", or ");
  return (
    <LegalPage title="Privacy Policy" updated="4 December 2026">
      <p>
        This Privacy Policy explains how Furniture Repair (&ldquo;Furniture
        Repair&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;)
        collects, uses, shares and protects personal data when you visit this
        website, ask for a quote, order furniture or use our repair,
        restoration, reupholstery, cleaning and curtain services. We process
        personal data in line with the Data Protection Act, 2019 (No. 24 of
        2019) of Kenya and the regulations made under it. Furniture Repair is
        the data controller for the personal data described here.
      </p>

      <h2>1. The personal data we collect</h2>
      <ul>
        <li>
          Contact details you give us: your name, phone or WhatsApp number, and
          email address if you share it.
        </li>
        <li>
          Location details: the area, estate or town you give us, and a delivery
          or service address when we arrange delivery, collection or an on-site
          visit.
        </li>
        <li>
          Details of your request: the service you choose, the type of
          furniture, the problems you describe, your preferred contact time, and
          designs you create in our 3D Studio.
        </li>
        <li>
          Photos you upload or send us of your furniture. Please avoid including
          people, documents or other personal items in these photos.
        </li>
        <li>
          Messages and call records when you contact us by WhatsApp or phone.
        </li>
        <li>
          Order and payment records, such as the items or services agreed,
          amounts and payment references. We do not collect or store card
          details on this website.
        </li>
        <li>
          Basic technical data that your browser sends when you visit the
          website, such as device type, browser, pages viewed and an approximate
          location derived from your IP address.
        </li>
      </ul>

      <h2>2. How we use your personal data, and our lawful basis</h2>
      <ul>
        <li>
          To respond to your enquiry, prepare a quote and agree the work with
          you: necessary to take steps at your request before entering into a
          contract, and to perform that contract.
        </li>
        <li>
          To make, repair, deliver or install your furniture and curtains, and
          to arrange visits and collections: performance of a contract.
        </li>
        <li>
          To keep records of orders, payments and correspondence: compliance
          with legal obligations, including tax and accounting laws, and our
          legitimate interest in resolving any later questions or claims.
        </li>
        <li>
          To run, secure and improve this website: our legitimate interests in
          operating a safe and useful website.
        </li>
        <li>
          To show photos of your furniture as examples of our work on this
          website or our social media: only with your consent, which you may
          withdraw at any time. We never show your face, name or address without
          your consent.
        </li>
        <li>
          To send you news or offers: only with your consent. You can opt out at
          any time.
        </li>
      </ul>

      <h2>3. Who we share your personal data with</h2>
      <p>We do not sell your personal data. We share it only where needed:</p>
      <ul>
        <li>
          With WhatsApp (Meta Platforms) when you choose to contact us by
          WhatsApp. WhatsApp&rsquo;s own terms and privacy policy apply to
          messages sent through it.
        </li>
        <li>
          With our website host and storage provider (Vercel), which stores this
          website and the photos you upload with a quote request.
        </li>
        <li>
          With delivery or transport partners and fitters, limited to the name,
          phone number and address needed to complete a delivery or
          installation.
        </li>
        <li>
          With professional advisers, such as accountants and lawyers, and with
          public authorities where the law requires it.
        </li>
      </ul>

      <h2>4. Transfers outside Kenya</h2>
      <p>
        Some of our service providers, including our website host and WhatsApp,
        store or process data on servers outside Kenya. Where this happens, we
        rely on the safeguards permitted by sections 48 to 50 of the Data
        Protection Act, 2019, such as providers&rsquo; contractual data
        protection commitments and appropriate security measures, and transfer
        only the data needed for the purpose.
      </p>

      <h2>5. How long we keep your personal data</h2>
      <ul>
        <li>
          Quote requests and photos that do not lead to an order: up to 12
          months, then deleted.
        </li>
        <li>
          Order, payment and service records: as long as needed for warranty and
          after-sales support, and for the period required by Kenyan tax and
          accounting law.
        </li>
        <li>
          Consent-based data, such as photos used in our portfolio: until you
          withdraw consent.
        </li>
      </ul>

      <h2>6. How we protect your personal data</h2>
      <p>
        We use reasonable technical and organisational measures to protect
        personal data, including encrypted connections (HTTPS) on this website,
        limited access to customer records within our team, and trusted service
        providers. If a personal data breach is likely to put your rights at
        risk, we will notify the Office of the Data Protection Commissioner
        within 72 hours of becoming aware of it, and notify you where required,
        as set out in section 43 of the Data Protection Act, 2019.
      </p>

      <h2>7. Your rights</h2>
      <p>Under the Data Protection Act, 2019 you have the right to:</p>
      <ul>
        <li>be informed of how your personal data is used;</li>
        <li>access the personal data we hold about you;</li>
        <li>object to the processing of all or part of your personal data;</li>
        <li>have false or misleading data corrected;</li>
        <li>have false, misleading or unlawfully held data deleted;</li>
        <li>
          withdraw any consent you have given, without affecting processing that
          happened before you withdrew it;
        </li>
        <li>receive your data in a portable format where the law allows.</li>
      </ul>
      <p>
        To use any of these rights, contact us
        {contact ? ` by ${contact}` : " through the Contact page"}. We may ask
        you to confirm your identity first, and we will respond within the time
        allowed by law. If you are not satisfied with our response, you may
        complain to the Office of the Data Protection Commissioner (ODPC) of
        Kenya, whose details are available at www.odpc.go.ke.
      </p>

      <h2>8. Cookies and similar technology</h2>
      <p>
        This website does not use advertising cookies. It may use strictly
        necessary browser storage and privacy-friendly, cookie-free statistics
        to understand how the website is used. If we introduce any non-essential
        cookies, we will ask for your consent first.
      </p>

      <h2>9. Children</h2>
      <p>
        Our services are intended for adults. We do not knowingly collect
        personal data from children without the consent of a parent or guardian.
      </p>

      <h2>10. Changes to this policy</h2>
      <p>
        We may update this Privacy Policy from time to time. The date at the top
        of this page shows when it was last changed.
      </p>

      <h2>11. Contact</h2>
      <p>
        For any question about this Privacy Policy or your personal data,
        contact Furniture Repair
        {contact ? ` by ${contact}` : " through the Contact page"}.
      </p>
    </LegalPage>
  );
}
