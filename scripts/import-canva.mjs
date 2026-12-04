// Converts the Canva PNGs Denis downloads into web images for the catalogue.
// Usage: node scripts/import-canva.mjs "C:\Users\piusd\Downloads\Furtunire Client\canva-products"
import sharp from "sharp";
import { mkdirSync, readdirSync } from "node:fs";
import path from "node:path";

const src = process.argv[2];
if (!src) {
  console.error("Give the folder that holds the Canva PNGs.");
  process.exit(1);
}
const out = path.join(process.cwd(), "public", "media", "products");
mkdirSync(out, { recursive: true });
for (const f of readdirSync(src)) {
  if (!/\.(png|jpe?g|webp)$/i.test(f)) continue;
  const name = f.replace(/\.\w+$/, "").toLowerCase();
  await sharp(path.join(src, f)).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(out, `${name}.webp`));
  console.log("added", name);
}
