// Makes two close-up views for each product from its main picture, so every
// product page has a swipeable gallery. Run after adding products or images:
//   node scripts/make-details.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const products = JSON.parse(fs.readFileSync("content/products.json", "utf8")).products;
const out = path.join("public", "media", "details");
fs.mkdirSync(out, { recursive: true });
const views = [
  { fx: 0.2, fy: 0.2, f: 0.6 }, // centre close-up
  { fx: 0.0, fy: 0.42, f: 0.58 }, // lower-left detail (arms, legs, base)
];
for (const p of products) {
  const src = path.join("public", "media", `${p.images[0]}.webp`);
  if (!fs.existsSync(src)) continue;
  const m = await sharp(src).metadata();
  for (const [i, v] of views.entries()) {
    const target = path.join(out, `${p.slug}-${i + 1}.webp`);
    if (fs.existsSync(target)) continue;
    const w = Math.round(m.width * v.f);
    const h = Math.round(m.height * v.f);
    await sharp(src)
      .extract({ left: Math.round(m.width * v.fx), top: Math.min(m.height - h, Math.round(m.height * v.fy)), width: w, height: h })
      .resize({ width: 1200, withoutEnlargement: false, kernel: "lanczos3" })
      .webp({ quality: 80 })
      .toFile(target);
  }
}
console.log("details done");
