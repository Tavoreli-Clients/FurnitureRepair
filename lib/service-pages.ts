/**
 * Service landing pages (/services/<slug>). Edit the wording here.
 * Keep to facts the business has confirmed: no prices, turnaround times or
 * warranties unless they are real. quoteId must match an id in lib/services.ts.
 */
import { localise } from "@/lib/seo";

export type ServicePage = {
  slug: string;
  quoteId: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  involves: string[];
  problems: string[];
  furniture: string[];
  materials?: string[];
  prepare: string[];
  faqs: { q: string; a: string }[];
  images: { src: string; alt: string; tag?: string }[];
  clips: { name: string; label: string }[];
  beforeAfterService?: string;
  related: { href: string; label: string }[];
};

const PREPARE_PHOTOS = [
  "Two or three clear photos in daylight: the whole piece from the front, from the side, and close-ups of the damage.",
  "A rough size: the length, depth and height, or the number of seats.",
  "What you would like done, for example new fabric, new foam or a repair to the frame.",
  "Your area, so we can tell you about collection or an on-site visit.",
];

const RAW_SERVICE_PAGES: ServicePage[] = [
  {
    slug: "sofa-repair-upholstery",
    quoteId: "sofa-repair",
    name: "Sofa repair and upholstery",
    seoTitle: "Sofa Repair & Reupholstery in {area}",
    seoDescription:
      "Sofa repair and reupholstery in {area}: new fabric or leather, foam and cushion replacement, frame repairs and torn seams. Send photos on WhatsApp for a quote.",
    intro:
      "A good sofa frame can outlast its fabric and foam several times over. We repair and reupholster sofas, sectionals and sofa sets so you can keep the piece you love, in a new fabric or leather of your choice.",
    involves: [
      "Stripping worn or peeling fabric and leather, and reupholstering in a new fabric, leather or suede",
      "Replacing tired foam and cushion fillings so the seats hold their shape again",
      "Repairing loose, broken or creaking frames",
      "Fixing torn seams, loose buttons and sagging seats",
    ],
    problems: ["Peeling or cracked leather", "Faded, stained or torn fabric", "Seats that sink or feel flat", "A frame that rocks, creaks or has a broken rail", "A sofa that no longer matches the room"],
    furniture: ["Two- and three-seater sofas", "L-shaped and U-shaped sectionals", "Sofa sets", "Leather and fabric sofas", "Recliner sofas"],
    materials: ["Upholstery fabrics", "Leather", "Suede-look fabrics", "Velvet", "Foam and cushion fillings"],
    prepare: PREPARE_PHOTOS,
    faqs: [
      {
        q: "How much does sofa repair cost?",
        a: "It depends on the size of the sofa, how much work the frame and foam need, and the fabric or leather you choose. Send photos and we will reply on WhatsApp with what it needs and a price before any work starts.",
      },
      {
        q: "Can you change the colour of my sofa?",
        a: "Yes. Reupholstery replaces the covering, so you can choose a new fabric, leather or colour. You can see the materials we work with on the Materials page.",
      },
      {
        q: "Is it worth repairing an old sofa?",
        a: "If the frame is solid, reupholstering is often worth it and keeps a piece you already like. If the frame is badly damaged we will tell you honestly, and we can make a new sofa instead.",
      },
      {
        q: "Do I have to bring the sofa to you?",
        a: "Tell us where you are when you send photos and we will explain the options for your piece. Some work can be done on site.",
      },
      {
        q: "Do you repair and reupholster sofas across {area}?",
        a: "Send photos and tell us your area on WhatsApp. We will tell you whether we can collect the piece, work on it at your home or office, or deliver it back after the work. We reply with a price before any work starts.",
      },
      {
        q: "Which upholstery fabric is best for a family sofa?",
        a: "Tightly woven fabrics and suede-look fabrics wear well and are easier to keep clean than loose weaves or light velvets. With children or pets, a darker or patterned colour hides marks better. Our guide to choosing upholstery fabric covers the options.",
      },
      {
        q: "Can you reupholster a sofa set to match my curtains or room?",
        a: "Yes. Send photos of the room, or of the curtain fabric, with photos of the sofa, and we will suggest fabrics and colours that go together.",
      },
    ],
    images: [
      { src: "/media/client/before-tan-leather-3-seater.webp", alt: "Tan leather three-seater recliner with peeling leather before repair", tag: "Before" },
      { src: "/media/before-after/tan-leather-3-seater-after.webp", alt: "The same tan leather three-seater after restoration", tag: "After" },
      { src: "/media/before-after/tan-leather-3-seater-after-reclined.webp", alt: "The restored three-seater with both recliners open", tag: "After" },
    ],
    clips: [
      { name: "before-peeling-leather", label: "Peeling leather on a sofa before repair" },
      { name: "workshop-team-repair", label: "Our team repairing a sofa in the workshop" },
    ],
    beforeAfterService: "sofa-repair",
    related: [
      { href: "/services/leather-sofa-restoration", label: "Leather sofa restoration" },
      { href: "/services/foam-cushion-replacement", label: "Foam and cushion replacement" },
      { href: "/materials", label: "Fabrics and leathers we use" },
      { href: "/resources/leather-vs-fabric-upholstery", label: "Leather or fabric: which upholstery suits you" },
      { href: "/resources/repair-or-replace-your-sofa", label: "Should you repair or replace your sofa?" },
    ],
  },
  {
    slug: "leather-sofa-restoration",
    quoteId: "sofa-repair",
    name: "Leather sofa restoration",
    seoTitle: "Leather Sofa Restoration & Repair in {area}",
    seoDescription:
      "Leather sofa and recliner restoration in {area}: peeling or cracked leather replaced in new leather, faux leather, suede or fabric, plus foam and frame repairs.",
    intro:
      "Peeling leather is the most common reason people send us photos of a sofa. The surface flakes off in strips, usually on the seats and arms first, while the frame underneath is still sound. We strip the worn covering and restore the sofa in a new leather, faux leather, suede or fabric, so it looks and feels new again.",
    involves: [
      "Checking the frame, springs, foam and any recliner mechanism before quoting",
      "Stripping the peeling or cracked covering completely",
      "Reupholstering in new leather, faux leather, suede-look fabric or fabric, in the colour you choose",
      "Replacing flat seat and back foam while the covering is off",
      "Repairing loose joints and recliner mechanisms at the same time, if they need it",
    ],
    problems: [
      "Leather that peels or flakes in strips",
      "Cracked, dry or split leather on seats, arms and headrests",
      "Torn seams and worn piping",
      "Faded or patchy colour",
      "Seats that have gone flat under worn leather",
    ],
    furniture: ["Leather two- and three-seater sofas", "Leather recliners and recliner sofas", "Leather sectionals", "Leather armchairs, headboards and beds"],
    materials: ["Leather", "Faux leather", "Suede-look fabrics", "Upholstery fabrics", "Foam and cushion fillings"],
    prepare: [
      "A close-up photo of the peeling or cracked area, and one of the whole sofa from the front.",
      "If it is a recliner, a short video of it opening and closing.",
      "Whether you want to keep a leather look or change to suede or fabric.",
      "Your area, so we can tell you about collection or an on-site visit.",
    ],
    faqs: [
      {
        q: "Why is my leather sofa peeling?",
        a: "Most sofas that peel are covered in bonded or PU leather: a thin coated layer on a fabric backing. Over time, body heat, sunlight and cleaning products break the coating down and it lifts off in flakes. The frame is usually fine, which is why the sofa is worth restoring.",
      },
      {
        q: "Can peeling leather be glued or painted back?",
        a: "Not in a way that lasts. Once the coating has started to lift, more of it follows, so patches and paints only hide the problem for a short time. Replacing the covering is the repair that lasts.",
      },
      {
        q: "Can I change from leather to fabric or suede?",
        a: "Yes. When the sofa is reupholstered you can choose any covering we work with, so you can keep a leather look or change to suede or fabric.",
      },
      {
        q: "How much does leather sofa restoration cost?",
        a: "It depends on the size of the sofa, whether it has recliners, and the covering you choose. Send photos and we will reply on WhatsApp with what it needs and a price before any work starts.",
      },
      {
        q: "How can I tell if my sofa is real leather or PU leather?",
        a: "Real leather has an uneven grain and small natural marks, and it dries and cracks with age rather than peeling. Bonded and PU leather have a regular printed pattern, and where they tear you can see a fabric backing. If the surface is flaking off in strips, it is almost always PU or bonded leather.",
      },
      {
        q: "Do you restore leather sofas across {area}?",
        a: "Send photos and tell us your area on WhatsApp. We will tell you whether we can collect the piece, work on it at your home or office, or deliver it back after the work. We reply with a price before any work starts.",
      },
    ],
    images: [
      { src: "/media/client/before-tan-leather-3-seater.webp", alt: "Tan leather three-seater recliner sofa with peeling leather before restoration", tag: "Before" },
      { src: "/media/before-after/tan-leather-3-seater-after.webp", alt: "The same three-seater after restoration", tag: "After" },
      { src: "/media/client/before-tan-leather-2-seater.webp", alt: "Tan leather two-seater recliner with peeling leather on the seats", tag: "Before" },
      { src: "/media/before-after/grey-recliner-2-seater-after.webp", alt: "Two-seater recliner after reupholstery in grey suede", tag: "After" },
    ],
    clips: [{ name: "before-peeling-leather", label: "Peeling leather on a sofa before repair" }],
    beforeAfterService: "sofa-repair",
    related: [
      { href: "/services/sofa-repair-upholstery", label: "Sofa repair and upholstery" },
      { href: "/services/recliner-repair", label: "Recliner repair" },
      { href: "/resources/how-to-fix-a-peeling-leather-sofa", label: "What to do about a peeling leather sofa" },
      { href: "/resources/leather-vs-fabric-upholstery", label: "Leather or fabric: which upholstery suits you" },
    ],
  },
  {
    slug: "recliner-repair",
    quoteId: "recliner-repair",
    name: "Recliner repair",
    seoTitle: "Recliner Repair in {area}: Mechanisms & Upholstery",
    seoDescription:
      "Recliner repair in {area} for chairs and recliner sofas: mechanisms that stick or won't close, footrests, handles and recliner reupholstery. Send photos for a quote.",
    intro:
      "Recliners have more moving parts than an ordinary sofa, so they need someone who understands the mechanism as well as the upholstery. We repair single recliners and recliner sofas, and reupholster them when the covering is worn.",
    involves: ["Repairing and replacing recliner mechanisms", "Fixing footrests, handles, levers and cables", "Reupholstering recliners in leather, suede or fabric", "Replacing worn seat and back foam"],
    problems: ["A recliner that sticks, jerks or won't close", "A footrest that drops or won't lock", "A broken handle or release cable", "Squeaks and grinding when reclining", "Peeling leather or worn fabric"],
    furniture: ["Single recliner chairs", "Two- and three-seater recliner sofas", "Recliners with consoles and cup holders", "Recliner sectionals"],
    materials: ["Leather", "Suede-look fabrics", "Upholstery fabrics"],
    prepare: [
      "A short video of the recliner opening and closing, if the mechanism is the problem.",
      ...PREPARE_PHOTOS.slice(0, 1),
      "Which seat is affected, if it is part of a recliner sofa.",
      "Your area, so we can tell you about collection or an on-site visit.",
    ],
    faqs: [
      {
        q: "My recliner won't close. Can it be fixed?",
        a: "Often, yes. The cause is usually in the mechanism, a spring or the release cable. A short video of it opening and closing helps us tell you what it needs.",
      },
      {
        q: "Can you reupholster a recliner without changing how it works?",
        a: "Yes. We reupholster recliners and keep the mechanism working, and we check it while the covering is off.",
      },
      {
        q: "How much does recliner repair cost?",
        a: "It depends on whether the mechanism, the upholstery or both need work. Send photos or a video and we will reply with a price before we start.",
      },
      {
        q: "Can you repair just one seat of a recliner sofa?",
        a: "Usually, yes. Each reclining seat normally has its own mechanism, so one seat can often be repaired on its own. A short video of that seat opening and closing helps us confirm.",
      },
      {
        q: "Why does my recliner squeak or jerk?",
        a: "Squeaks usually come from loose bolts or dry pivot points. Jerking, grinding or a footrest that drops points to worn mechanism parts. Have it checked early, before a part breaks and takes others with it.",
      },
      {
        q: "Do you repair recliners across {area}?",
        a: "Send photos and tell us your area on WhatsApp. We will tell you whether we can collect the piece, work on it at your home or office, or deliver it back after the work. We reply with a price before any work starts.",
      },
    ],
    images: [
      { src: "/media/client/before-tan-leather-2-seater.webp", alt: "Tan leather two-seater recliner with peeling leather before repair", tag: "Before" },
      { src: "/media/before-after/grey-recliner-2-seater-after.webp", alt: "Two-seater recliner with console after reupholstery in grey suede", tag: "After" },
      { src: "/media/client/recliner-grey-3-seater.webp", alt: "Grey three-seater recliner from our workshop" },
    ],
    clips: [
      { name: "workshop-recliner-rebuild", label: "Rebuilding a recliner in the workshop" },
      { name: "delivered-grey-recliners", label: "Grey recliners delivered to a client" },
    ],
    beforeAfterService: "recliner-repair",
    related: [
      { href: "/shop/living-room/recliner-sofas", label: "Recliners we make" },
      { href: "/resources/signs-your-recliner-needs-repair", label: "Signs your recliner mechanism needs repair" },
      { href: "/services/sofa-repair-upholstery", label: "Sofa repair and upholstery" },
    ],
  },
  {
    slug: "furniture-restoration",
    quoteId: "sofa-repair",
    name: "Furniture restoration",
    seoTitle: "Furniture Restoration & Refurbishment in {area}",
    seoDescription:
      "Furniture restoration in {area} for sofas, chairs, dining sets and wooden pieces: frames, finishes, foam and upholstery. Send photos for a quote.",
    intro:
      "Restoration brings a whole piece back into use: the frame, the finish and the upholstery together. It suits furniture with sentimental value, solid older pieces, and sets you would rather keep than replace.",
    involves: ["Assessing the frame, joints, finish and upholstery", "Re-gluing and strengthening loose joints and frames", "Refinishing wood and polishing", "Reupholstering seats and backs"],
    problems: ["Furniture that wobbles or has loose joints", "Worn, scratched or faded finishes", "Seats and backs that need new upholstery", "A set where some pieces are worse than others"],
    furniture: ["Sofas and armchairs", "Dining tables and chairs", "Beds and headboards", "Cabinets and sideboards"],
    prepare: PREPARE_PHOTOS,
    faqs: [
      {
        q: "What is the difference between repair and restoration?",
        a: "A repair fixes a specific problem, such as a broken leg or a torn seat. Restoration looks at the whole piece, frame, finish and upholstery, and brings it all back to good condition.",
      },
      {
        q: "How long does furniture restoration take?",
        a: "It depends on the piece and how much work it needs. We will give you a time frame with your quote.",
      },
      {
        q: "Is my old furniture worth restoring?",
        a: "Pieces with a solid wood frame and good joints are usually worth restoring, and so is furniture with sentimental value. If a frame is badly broken chipboard, a new piece may make more sense, and we will tell you honestly.",
      },
      {
        q: "Can you restore only some pieces of a set?",
        a: "Yes. We can restore the pieces that need it and match the finish or fabric to the rest of the set as closely as we can.",
      },
      {
        q: "How do I get a quote for furniture restoration?",
        a: "Send photos of the whole piece and close-ups of the damage on WhatsApp or through the quote form. We reply with what it needs and a price before any work starts.",
      },
      {
        q: "Do you restore furniture across {area}?",
        a: "Send photos and tell us your area on WhatsApp. We will tell you whether we can collect the piece, work on it at your home or office, or deliver it back after the work. We reply with a price before any work starts.",
      },
    ],
    images: [
      { src: "/media/client/before-tan-leather-3-seater.webp", alt: "Leather sofa with peeling surface before restoration", tag: "Before" },
      { src: "/media/before-after/tan-leather-3-seater-after.webp", alt: "The same leather sofa after restoration", tag: "After" },
      { src: "/media/client/dining-carved-mahogany.webp", alt: "Carved wooden dining chairs" },
    ],
    clips: [{ name: "workshop-team-repair", label: "Our team at work in the workshop" }],
    beforeAfterService: "sofa-repair",
    related: [
      { href: "/services/wooden-furniture-repair-polishing", label: "Wooden furniture repair and polishing" },
      { href: "/services/sofa-repair-upholstery", label: "Sofa repair and upholstery" },
      { href: "/resources/how-long-does-furniture-restoration-take", label: "How long does furniture restoration take?" },
    ],
  },
  {
    slug: "wooden-furniture-repair-polishing",
    quoteId: "wood-restoration",
    name: "Wooden furniture repair and polishing",
    seoTitle: "Wooden Furniture Repair & Polishing in {area}",
    seoDescription:
      "Wooden furniture repair, polishing and refinishing for dining sets, chairs, tables and cabinets, including mahogany and solid wood. Send photos for a quote.",
    intro:
      "Solid wood and mahogany furniture can be brought back to a rich, even finish. We repair and polish dining sets, chairs, tables and cabinets, and restore carved pieces.",
    involves: ["Repairing loose joints, legs and rails", "Sanding and refinishing worn surfaces", "Polishing to bring back the colour and shine of the wood", "Restoring dining chairs, including the seat upholstery"],
    problems: ["Scratches, water rings and dull patches", "Faded or uneven colour", "Wobbly chairs and table legs", "Worn chair seats"],
    furniture: ["Dining tables and chairs", "Carved and mahogany pieces", "Coffee tables and side tables", "Cabinets, sideboards and wardrobes"],
    materials: ["Mahogany", "Teak", "Walnut-tone finishes"],
    prepare: PREPARE_PHOTOS,
    faqs: [
      {
        q: "Can you polish a dining set without taking it away?",
        a: "Tell us where you are and what the set needs. Some polishing can be done on site, and other work is better done in the workshop. We will explain the options with your quote.",
      },
      {
        q: "Can you match the colour of my other furniture?",
        a: "Send photos of the piece and of the furniture you want it to match, and we will tell you how close we can get.",
      },
      {
        q: "Can scratches and water rings be removed from a wooden table?",
        a: "Light marks and dull patches can often be polished out. Deeper scratches, burns and water damage usually need the surface sanded and refinished.",
      },
      {
        q: "Do you fix wobbly dining chairs?",
        a: "Yes. Loose joints, legs and rails are taken apart where needed, re-glued and strengthened, and we can reupholster the seats at the same time.",
      },
      {
        q: "Do you polish mahogany furniture?",
        a: "Yes. We repair and polish mahogany, teak and other solid wood furniture, including carved pieces.",
      },
      {
        q: "Do you repair and polish wooden furniture across {area}?",
        a: "Send photos and tell us your area on WhatsApp. We will tell you whether we can collect the piece, work on it at your home or office, or deliver it back after the work. We reply with a price before any work starts.",
      },
    ],
    images: [
      { src: "/media/client/dining-carved-mahogany.webp", alt: "Carved mahogany dining chairs" },
      { src: "/media/client/dining-solid-wood-6.webp", alt: "Solid wood six-seater dining set" },
      { src: "/media/client/dining-round-4.webp", alt: "Round wooden dining set with four chairs" },
    ],
    clips: [],
    related: [
      { href: "/resources/how-to-care-for-wooden-furniture", label: "How to care for wooden furniture" },
      { href: "/shop/dining-room", label: "Dining room furniture" },
      { href: "/services/furniture-restoration", label: "Furniture restoration" },
    ],
  },
  {
    slug: "custom-furniture",
    quoteId: "custom-furniture",
    name: "Custom furniture",
    seoTitle: "Custom Furniture Made to Order in {area}",
    seoDescription:
      "Custom furniture made to order in {area}: sofas, sectionals, beds, headboards, dining sets and cabinets in your size, fabric and colour. Design in 3D or send a photo.",
    intro:
      "Tell us what you need and we will make it to your size, fabric and colour. Start from a picture in our catalogue, a photo you have found, or a sofa you design in our 3D studio.",
    involves: ["Agreeing the design, size, fabric and colour with you on WhatsApp", "Building the frame and upholstering it in the workshop", "Delivering the finished piece"],
    problems: ["A room that standard sizes don't fit", "A design you have seen and want made", "Matching a sofa, bed or dining set to the rest of the room"],
    furniture: ["Custom sofas and sectionals", "Beds and headboards", "Dining sets", "Cabinets and other pieces"],
    prepare: [
      "A photo or link of the design you like, or a sofa designed in the 3D studio.",
      "The space it needs to fit: the length and width of the wall or room.",
      "Your choice of fabric, colour or finish, if you have one in mind.",
      "Your area, for delivery.",
    ],
    faqs: [
      {
        q: "Can you make a sofa from a photo?",
        a: "Yes. Send the photo with the size you need and the fabric or colour you would like, and we will confirm the details and the price on WhatsApp.",
      },
      {
        q: "Can I see the design before it is made?",
        a: "For sofas you can design the shape, fabric and colour in our 3D studio and send us the design. For other pieces we agree the details with you before work starts.",
      },
      {
        q: "How long does a custom piece take?",
        a: "It depends on the piece and the materials. We will give you a time frame when we confirm your order.",
      },
      {
        q: "Can you make a sofa to fit my room exactly?",
        a: "Yes. Custom pieces are made to your size, so send the length of the wall or the space it needs to fit, and we will suggest a shape that works.",
      },
      {
        q: "Which fabrics and colours can I choose?",
        a: "You can see the fabrics, leathers and colours we work with on the Materials page, or send a photo of what you have in mind.",
      },
      {
        q: "Do you deliver custom furniture across {area}?",
        a: "Tell us your area when you order and we will confirm delivery with you before work starts.",
      },
    ],
    images: [
      { src: "/media/catalogue/bed-8.webp", alt: "Navy and gold velvet bed" },
      { src: "/media/catalogue/din-5-a.webp", alt: "Round carved dining set" },
      { src: "/media/client/sofa-set-tufted-brown.webp", alt: "Tufted brown sofa set from our workshop" },
    ],
    clips: [{ name: "tufted-leather-bed", label: "A tufted leather bed made in the workshop" }],
    related: [
      { href: "/studio", label: "Design your sofa in 3D" },
      { href: "/shop/custom-furniture", label: "Custom furniture ideas" },
      { href: "/resources/buying-a-custom-sofa", label: "What to consider when buying a custom sofa" },
    ],
  },
  {
    slug: "furniture-cleaning",
    quoteId: "deep-cleaning",
    name: "Furniture cleaning",
    seoTitle: "Sofa & Mattress Cleaning in {area}",
    seoDescription: "Sofa, upholstered chair and mattress deep cleaning in {area}. Send photos of the piece and the stains for a quote on WhatsApp.",
    intro: "Upholstered furniture collects dust, spills and stains. A deep clean freshens sofas, chairs and mattresses, and is often the first thing to try before reupholstery.",
    involves: ["Deep cleaning sofa and chair upholstery", "Mattress cleaning", "Advice on whether a stain can be cleaned or needs new fabric"],
    problems: ["Stains and spills", "Dull, dusty fabric", "Odours in sofas and mattresses"],
    furniture: ["Fabric sofas and sectionals", "Upholstered chairs and recliners", "Mattresses"],
    prepare: [
      "Photos of the piece and close-ups of any stains.",
      "What the fabric is, if you know it.",
      "How many seats or mattresses need cleaning.",
      "Your area.",
    ],
    faqs: [
      {
        q: "Can every stain be removed?",
        a: "Not always. It depends on the fabric and the stain. Send close-up photos and we will tell you honestly what cleaning can do, and when new fabric is the better option.",
      },
      {
        q: "Do you clean mattresses?",
        a: "Yes, mattress cleaning is part of our deep cleaning service.",
      },
      {
        q: "How often should a sofa be deep cleaned?",
        a: "Most homes do well with a deep clean once or twice a year, and more often with children or pets. Vacuuming the seats every week keeps dust out of the fabric in between.",
      },
      {
        q: "Should I clean or reupholster a stained sofa?",
        a: "If the fabric is sound and only dirty or stained, cleaning is the place to start. If it is torn, faded or worn thin, new fabric is the better option.",
      },
      {
        q: "How do I get a quote for sofa or mattress cleaning?",
        a: "Send photos of the pieces, close-ups of any stains and your area on WhatsApp, and tell us how many seats or mattresses need cleaning. We reply with a price before any work starts.",
      },
    ],
    images: [
      { src: "/media/client/sofa-grey-suede-2-seater.webp", alt: "Worn and stained sofa before cleaning or reupholstery", tag: "Before" },
      { src: "/media/client/recliner-cream-fabric.webp", alt: "Cream fabric recliner" },
    ],
    clips: [{ name: "onsite-sofa-repair", label: "Working on a sofa on site" }],
    related: [
      { href: "/resources/how-to-maintain-upholstered-furniture", label: "How to maintain upholstered furniture" },
      { href: "/services/sofa-repair-upholstery", label: "Sofa reupholstery" },
    ],
  },
  {
    slug: "curtains-blinds",
    quoteId: "curtains",
    name: "Curtains and blinds",
    seoTitle: "Curtains & Blinds Made to Measure in {area}",
    seoDescription:
      "Curtains, sheers and blinds made to measure, in blackout, lined and decorative fabrics, plus matching cushions. Send window sizes and photos for a quote.",
    intro:
      "Curtains finish a room and protect your furniture from the sun. We make curtains and sheers to measure, supply blinds, and make cushions to match your sofa.",
    involves: ["Measured and made curtains and sheers", "Blinds", "Scatter cushions to match", "Help choosing fabric, colour and curtain style"],
    problems: ["Bare or mismatched windows", "Too much sun fading the furniture", "Rooms that need privacy or darkness", "Curtains that no longer suit the room"],
    furniture: ["Living rooms and bedrooms", "Offices", "Sliding doors and large windows"],
    materials: ["Blackout and lined curtain fabrics", "Sheers and lace", "Decorative and printed fabrics"],
    prepare: [
      "The width and height of each window, or photos with a tape measure in view.",
      "Photos of the room, so we can suggest fabrics and colours.",
      "Whether you want sheers, blackout lining or both.",
      "Your area.",
    ],
    faqs: [
      {
        q: "Which curtain styles can you make?",
        a: "You can see the curtain styles and fabrics on our Materials page. Send a photo of a style you like and we will tell you if we can make it.",
      },
      {
        q: "Do you install curtains?",
        a: "Tell us what you need when you ask for a quote, and we will confirm what is included.",
      },
      {
        q: "Do I need blackout curtains or sheers?",
        a: "Blackout or lined curtains keep out light and heat and suit bedrooms and rooms with strong sun. Sheers let daylight in while giving privacy. Many rooms use both together on a double rail.",
      },
      {
        q: "How do I measure my windows for curtains?",
        a: "Measure the width of the rail or window, plus a little extra on each side, and the height from the rail to where you want the curtain to end, the floor or the sill. A photo with a tape measure in view helps us check.",
      },
      {
        q: "Can you make cushions to match my curtains?",
        a: "Yes. We make scatter cushions, and can make them in fabrics that go with your curtains and sofa.",
      },
      {
        q: "Do you make curtains for offices?",
        a: "Yes. We make curtains and blinds for offices as well as living rooms and bedrooms. Send the window sizes and photos for a quote.",
      },
    ],
    images: [
      { src: "/media/catalogue/cur-5.webp", alt: "Champagne curtains with lace sheer" },
      { src: "/media/catalogue/cur-6.webp", alt: "Brown and ivory curtains with sheer" },
      { src: "/media/catalogue/cur-2.webp", alt: "Blue curtains with embroidered sheer" },
    ],
    clips: [],
    related: [
      { href: "/shop/soft-furnishings/curtains", label: "Curtain designs" },
      { href: "/materials", label: "Curtain fabrics and styles" },
      { href: "/resources/how-to-choose-curtains", label: "How to choose curtains for your home" },
    ],
  },
  {
    slug: "foam-cushion-replacement",
    quoteId: "sofa-repair",
    name: "Foam and cushion replacement",
    seoTitle: "Sofa Foam & Cushion Replacement in {area}",
    seoDescription: "Sofa foam and cushion replacement in {area} for seats that sag or feel flat, on sofas, sectionals, recliners and chairs. Send photos for a quote on WhatsApp.",
    intro:
      "When a sofa sinks as you sit, or the cushions have lost their shape, the foam is usually worn out. Replacing it makes the sofa comfortable again, and can be done with or without new fabric.",
    involves: ["Replacing seat and back foam", "Refilling and reshaping cushions", "Fixing sagging seats", "New covers at the same time, if you want them"],
    problems: ["Seats that sink or feel hard in the middle", "Flat, lumpy or misshapen cushions", "A sofa that has become uncomfortable"],
    furniture: ["Sofas and sectionals", "Recliners", "Armchairs and dining chair seats", "Cushions"],
    prepare: [
      "Photos of the seats and cushions, and one of someone sitting, if the seats sink.",
      "How many seats and cushions need new foam.",
      "Whether you also want new fabric.",
      "Your area.",
    ],
    faqs: [
      {
        q: "Can you replace the foam without changing the fabric?",
        a: "Yes, if the fabric is in good condition. If it is worn, it is often worth doing both at once.",
      },
      {
        q: "How do I know if my sofa needs new foam?",
        a: "If the seats sink, feel flat, or the cushions no longer spring back, the foam has usually worn out.",
      },
      {
        q: "Which foam is best for sofa seats?",
        a: "Higher density foam holds its shape for longer, and firmness is a matter of what you find comfortable. Tell us how you like a seat to feel and we will suggest a foam for your sofa.",
      },
      {
        q: "My sofa sags but the foam looks fine. What is wrong?",
        a: "Sagging can also come from worn webbing or springs under the foam. We check what is underneath when we look at the sofa, so the repair fixes the real cause.",
      },
      {
        q: "Can you put new foam in dining chair seats?",
        a: "Yes. Dining chair seats can have new foam, and new fabric at the same time if you want it.",
      },
      {
        q: "How do I get a quote for new sofa foam?",
        a: "Send photos of the seats and cushions on WhatsApp, tell us how many need new foam and your area, and we reply with a price before any work starts.",
      },
    ],
    images: [
      { src: "/media/client/sofa-grey-suede-2-seater.webp", alt: "Sofa with worn seats", tag: "Before" },
      { src: "/media/client/sectional-brown-fabric.webp", alt: "Brown fabric sectional from our workshop" },
    ],
    clips: [{ name: "workshop-team-repair", label: "Our team repairing a sofa in the workshop" }],
    related: [
      { href: "/services/sofa-repair-upholstery", label: "Sofa repair and upholstery" },
      { href: "/resources/signs-your-sofa-needs-new-foam", label: "Signs your sofa needs new foam" },
      { href: "/resources/repair-or-replace-your-sofa", label: "Should you repair or replace your sofa?" },
    ],
  },
];

/** Titles, descriptions and FAQs use {area}: "Kenya", or the confirmed city in content/seo/site.json. */
export const SERVICE_PAGES: ServicePage[] = RAW_SERVICE_PAGES.map((p) => ({
  ...p,
  seoTitle: localise(p.seoTitle),
  seoDescription: localise(p.seoDescription),
  faqs: p.faqs.map((f) => ({ q: localise(f.q), a: localise(f.a) })),
}));

export const getServicePage = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
