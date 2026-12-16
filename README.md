# Furniture Repair website

Next.js 16 site for Furniture Repair, built by Tavoreli Tech. Static pages, a sofa 3D configurator, WhatsApp enquiries and a quote form with photo uploads.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # checks every content file and builds the site
```

## Editing content (no admin panel)

All content lives in `content/`. The build stops with a clear message if a file is wrong.

- `content/business.json`: phone, WhatsApp, email, address, hours, map, delivery areas, warranty. **Leave a field as `null` until the client confirms it**; the site hides that line automatically.
- `content/departments.json`: the 8 departments and their categories.
- `content/products.json`: one entry per product.
  - `images`: image paths under `public/media/` without `.webp`, e.g. `client/recliner-grey-3-seater` or `products/sofa-bed`.
  - `imageSource`: `client` for the workshop's own photos (shown as "Our work"), `illustration` for Canva/AI images (shown as "Style illustration"). Never mark an illustration as `client`.
  - Don't add sizes, specifications or stock status unless the client has confirmed them.
- A product image that is missing shows a neat "Photo coming soon" tile.

## Adding the Canva product images

1. Download the PNGs from the Canva folder into `Furtunire Client\canva-products\` using the names in the list.
2. Run `node scripts/import-canva.mjs "C:\Users\piusd\Downloads\Furtunire Client\canva-products"`.
3. Commit and push. The images appear on the next deploy.

## Social links

Edit `social` in `content/business.json`. Paste the full page link; `""` shows the icon as "coming soon" (not clickable), `null` hides it. The icons appear in the header, mobile menu, hero, footer and contact page, and real links are sent to Google as `sameAs`.

## Deploying on Cloudflare Workers

`wrangler.jsonc` and `open-next.config.ts` hold the Cloudflare setup. Cloudflare build settings: build command `npm run build` (runs the OpenNext build, which runs `next build` itself), deploy command `npx wrangler deploy` (hands over to `opennextjs-cloudflare deploy`, which copies the pre-built pages into the Worker's static assets). Pages are served ready-made instead of being re-rendered on every visit (re-rendering went past the free plan's CPU limit and caused error 1102 / "Internal Server Error"). The Worker name in `wrangler.jsonc` must match the one in Cloudflare (`furniturerepair`).

- `npm run build:next`: plain Next.js build only (quick check).
- `npm run preview`: build and run the Worker locally.
- `npm run deploy`: build and deploy from your own computer (needs `npx wrangler login`).

## Deploying on Vercel (old setup)

1. Import this GitHub repository at vercel.com/new (framework: Next.js, no settings to change).
2. **Photo uploads:** in the Vercel project open Storage, create a Blob store and connect it to the project. That adds `BLOB_READ_WRITE_TOKEN` automatically. Redeploy.
   Without it, the quote form still requires photos but hands them to WhatsApp (share sheet on phones, or asks the customer to attach them).
3. When the domain is ready, add it under Settings, Domains, and change `siteUrl` in `content/business.json`.

## Media rules

- `public/media/client` and `public/media/clips` are the client's own photos and videos.
- `public/media/hero` is the full-screen hero film (leather sofa restoration + finished rooms, ending on the logo on navy). Two muted cuts: `hero-wide-*` (16:9, logo on the right, clear of the headline) and `hero-tall-*` (9:16 for phones, logo in the top third), each with a poster. `restore-film-logo.webp` is the social share image.
- `media-originals/` (not committed) holds read-only copies of the client's original files.

## SEO and search

See `docs/SEO-SETUP.md` for Google Search Console, Bing, GA4, Google Business Profile, sitemap submission and where each SEO setting lives. The latest audit is in `docs/SEO-REPORT.md`. Submit `/sitemap_index.xml` to search engines.
