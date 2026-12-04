// Converts selected client originals (media-originals/, never modified) into web images in public/media/client/.
import sharp from "sharp";
import { mkdirSync } from "node:fs";
const map = {
  "IMG-20261203-WA0002.jpg": "sofa-grey-suede-2-seater",
  "IMG-20261203-WA0003.jpg": "recliner-grey-2-seater-console",
  "IMG-20261203-WA0004.jpg": "sofa-set-tufted-brown",
  "IMG-20261203-WA0005.jpg": "recliner-brown-2-seater-console",
  "IMG-20261203-WA0006.jpg": "recliner-grey-3-seater",
  "IMG-20261203-WA0007.jpg": "armchairs-tufted-pair",
  "IMG-20261203-WA0008.jpg": "before-tan-leather-2-seater",
  "IMG-20261203-WA0009.jpg": "before-tan-leather-3-seater",
  "IMG-20261203-WA0010.jpg": "recliner-grey-single-1",
  "IMG-20261203-WA0011.jpg": "recliner-grey-single-2",
  "IMG-20261203-WA0012.jpg": "recliner-cream-fabric",
  "IMG-20261203-WA0013.jpg": "sectional-black-leather",
  "IMG-20261203-WA0014.jpg": "sectional-brown-fabric",
  "WhatsApp Image 2026-12-03 at 21.32.50 (1).jpeg": "dining-carved-mahogany",
  "WhatsApp Image 2026-12-03 at 21.32.50.jpeg": "dining-solid-wood-6",
  "WhatsApp Image 2026-12-03 at 21.32.51.jpeg": "dining-round-4",
  "WhatsApp Image 2026-12-03 at 21.32.52.jpeg": "dining-marble-gold",
};
mkdirSync("public/media/client", { recursive: true });
for (const [src, name] of Object.entries(map)) {
  const img = sharp(`media-originals/${src}`).rotate();
  await img.clone().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`public/media/client/${name}.webp`);
  console.log(name);
}
