export type Service = {
  id: string;
  /** Slug of the full landing page in lib/service-pages.ts */
  page: string;
  name: string;
  short: string;
  benefit: string;
  includes: string[];
  clip?: { name: string; label: string };
  images: { src: string; alt: string; tag?: string }[];
};

export const SERVICES: Service[] = [
  {
    id: "sofa-repair",
    page: "sofa-repair-upholstery",
    name: "Sofa repair and reupholstery",
    short: "Reupholstery",
    benefit: "Keep the sofa you love, with new fabric or leather and fresh foam.",
    includes: ["Fabric or leather replacement", "Foam and cushion replacement", "Frame repairs", "Torn seams and loose buttons"],
    clip: { name: "before-peeling-leather", label: "Peeling leather on a sofa before repair" },
    images: [
      { src: "/media/client/before-tan-leather-3-seater.webp", alt: "Leather three-seater recliner with peeling surface", tag: "Before" },
      { src: "/media/before-after/tan-leather-3-seater-after-reclined.webp", alt: "The same three-seater after restoration, with both recliners open", tag: "After" },
    ],
  },
  {
    id: "recliner-repair",
    page: "recliner-repair",
    name: "Recliner mechanism repair",
    short: "Recliner repair",
    benefit: "Recliners that stick, squeak or won't close, put right.",
    includes: ["Mechanism repair and replacement", "Footrest and handle repairs", "Recliner reupholstery"],
    clip: { name: "workshop-recliner-rebuild", label: "Rebuilding a recliner in the workshop" },
    images: [
      { src: "/media/client/before-tan-leather-2-seater.webp", alt: "Leather two-seater recliner with peeling surface", tag: "Before" },
      { src: "/media/before-after/grey-recliner-2-seater-after.webp", alt: "Two-seater recliner after reupholstery in grey suede", tag: "After" },
    ],
  },
  {
    id: "wood-restoration",
    page: "wooden-furniture-repair-polishing",
    name: "Wood restoration",
    short: "Wood restoration",
    benefit: "Solid wood and mahogany brought back to a rich, even finish.",
    includes: ["Wooden furniture restoration", "Polishing and refinishing", "Dining chair restoration"],
    images: [
      { src: "/media/client/dining-carved-mahogany.webp", alt: "Carved wooden dining chairs" },
      { src: "/media/client/dining-solid-wood-6.webp", alt: "Solid wood dining set" },
    ],
  },
  {
    id: "deep-cleaning",
    page: "furniture-cleaning",
    name: "Deep cleaning",
    short: "Deep cleaning",
    benefit: "Fresh, clean sofas and mattresses.",
    includes: ["Sofa and upholstery cleaning", "Mattress cleaning"],
    clip: { name: "onsite-sofa-repair", label: "Working on a sofa on site" },
    images: [
      { src: "/media/client/sofa-grey-suede-2-seater.webp", alt: "Worn and stained grey sofa", tag: "Before" },
      { src: "/media/client/recliner-cream-fabric.webp", alt: "Cream fabric recliner" },
    ],
  },
  {
    id: "custom-furniture",
    page: "custom-furniture",
    name: "Custom furniture",
    short: "Custom furniture",
    benefit: "Sofas, beds and dining sets made to your size, fabric and colour.",
    includes: ["Custom sofas and sectionals", "Beds and headboards", "Dining sets", "Cabinets and other pieces"],
    clip: { name: "tufted-leather-bed", label: "A tufted leather bed made in the workshop" },
    images: [
      { src: "/media/catalogue/bed-8.webp", alt: "Navy and gold velvet bed" },
      { src: "/media/catalogue/din-5-a.webp", alt: "Round carved dining set" },
    ],
  },
  {
    id: "curtains",
    page: "curtains-blinds",
    name: "Curtains and soft furnishings",
    short: "Curtains",
    benefit: "Curtains, sheers and cushions made to match your furniture.",
    includes: ["Measured and made curtains", "Sheers and blinds", "Scatter cushions", "Mattress and cushion replacements"],
    images: [
      { src: "/media/catalogue/cur-5.webp", alt: "Champagne curtains with lace sheer" },
      { src: "/media/catalogue/cur-6.webp", alt: "Brown and ivory curtains with sheer" },
      { src: "/media/catalogue/cur-2.webp", alt: "Blue curtains with embroidered sheer" },
    ],
  },
];
