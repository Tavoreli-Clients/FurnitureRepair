export const MATERIALS = [
  { name: "Velvet", image: "/media/materials/velvet.webp", colour: "#2f3236", note: "Deep, soft pile with a rich sheen. Popular on beds and headboards." },
  { name: "Woven fabric", image: "/media/materials/woven-fabric.webp", colour: "#6a3f25", note: "Hard-wearing texture for family sofas and sectionals." },
  { name: "Suede-look", image: "/media/materials/suede-look.webp", colour: "#4a4c4f", note: "Soft to the touch and a favourite on recliners." },
  { name: "Leather-look", image: "/media/materials/leather.webp", colour: "#1d1d1d", note: "Wipe-clean, long-wearing and smart." },
  { name: "Mahogany finish", image: "/media/materials/mahogany.webp", colour: "#5a2418", note: "Classic deep red-brown wood tone." },
  { name: "Teak and honey wood", image: "/media/materials/teak.webp", colour: "#a8641e", note: "Warm, natural grain for dining sets." },
  { name: "Walnut finish", image: "/media/materials/walnut.webp", colour: "#6b4a33", note: "Warm mid-brown for modern pieces." },
  { name: "Plush velvet, grey", image: "/media/materials/velvet-grey.webp", colour: "#7d8088", note: "Panelled and tufted headboards." },
];

export const CURTAIN_FABRICS = [
  { name: "Mustard plain", image: "/media/materials/cur-gold.webp" },
  { name: "Floral print", image: "/media/materials/cur-floral.webp" },
  { name: "Royal blue", image: "/media/materials/cur-blue.webp" },
  { name: "Embroidered sheer", image: "/media/materials/cur-embroidered-sheer.webp" },
  { name: "Teal with border print", image: "/media/materials/cur-teal-print.webp" },
  { name: "Brown blackout", image: "/media/materials/cur-brown-blackout.webp" },
  { name: "Champagne", image: "/media/materials/cur-champagne.webp" },
  { name: "Taupe with tie-back", image: "/media/materials/cur-damask.webp" },
  { name: "White sheer", image: "/media/materials/linen-sheer.webp" },
];

export const CURTAIN_STYLES = [
  "empire", "straight", "overlapping-swags", "pleat", "cafe-style", "sandglass", "french", "roller",
  "asymmetric-drapery", "italian", "vertical-blinds", "drapery", "london", "threads", "austrian", "japanese",
].map((id) => ({
  id,
  name: id.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" "),
  image: `/media/curtain-styles/${id}.webp`,
}));
