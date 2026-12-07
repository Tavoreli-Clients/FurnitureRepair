# Kenya optimization: gap analysis and what changed (7 December 2026)

Market chosen by Denis: Kenya first, Nairobi as the strongest local focus. Scope: complete optimization of the existing site, no redesign, no renamed URLs.

## Gap analysis against the pasted plan

| Plan item | State before | Done now |
| --- | --- | --- |
| Sitemap index, robots, canonicals, 301s, OG tags, one H1, breadcrumbs | Done 4 Dec (`/sitemap_index.xml`, `lib/seo.ts`) | Re-audited: 640 pages, 0 issues |
| Organization/LocalBusiness, Service, FAQ, Breadcrumb, Article schema | Done, no fake reviews | `areaServed` now says Kenya; city added once confirmed |
| Kenya targeting in titles and descriptions | **Missing**: no page mentioned Kenya or Nairobi | Homepage title/description and all service titles now say "in Kenya" (switch to "in Nairobi" with one setting) |
| Service pages: sofa, upholstery, recliner, restoration, wood/polishing, cleaning, curtains, foam, custom | 8 pages existed | Added **Leather sofa restoration** (real before/after photos and clip) |
| Office furniture repair page | Missing | **Not built**: needs the client to confirm they repair office chairs/desks (no invented services) |
| Location pages (Nairobi, Westlands, Karen…) | System ready, none confirmed | Still waiting on real areas served; no doorway pages |
| Guides (12 in plan) | 11 guides, 8 of the 12 topics covered | Added 4: peeling leather, signs a sofa needs new foam, restoring old dining chairs, spotting well-made furniture (15 total) |
| Keyword map | 58 targets, no Kenya terms | 82 targets incl. Kenya/Nairobi terms, one page per search |
| Product pages | 74 own-photo products indexed; 480 stock images noindex | Unchanged (stock items share template text) |
| Hero video | Poster preloaded, 480p/720p by width | Film now waits for page load; 3G gets the 480p file; 2G/Save-Data keep the poster |
| Image formats | AVIF/WebP via next/image, lazy by default | `/media/*` now cached 30 days |
| Conversion tracking | GA4 page views only | WhatsApp, product enquiry, phone, email, quote start/submit, 3D Studio events; optional GTM (see `docs/ANALYTICS-EVENTS.md`) |

## Switching on Nairobi

When the client confirms they work in Nairobi, set `"primaryArea": "Nairobi"` in `content/seo/site.json`. Service titles change to "… in Nairobi", the homepage eyebrow shows Nairobi, and the business data lists Nairobi as an area served. For a dedicated `/areas/nairobi` page, also fill in `content/seo/locations.json` with a real intro and neighbourhoods.

## Acceptance checks

- [x] `npm run build`, `eslint` and `tsc` pass.
- [x] `node scripts/seo/audit.mjs` against `next start`: 640 pages, 160 indexable, all in sitemaps, 0 issues.
- [x] Each new page has a unique title, description, one H1, canonical, breadcrumbs and links to related services and guides.
- [x] Events verified in the browser (see `docs/ANALYTICS-EVENTS.md`).
- [ ] After deploy: PageSpeed Insights on the homepage and one service page (mobile). Lighthouse was not run in this pass.
- [ ] After deploy: resubmit `https://furniturerepair.co.ke/sitemap_index.xml` in Search Console and request indexing of the new service page.

## Still owed by the client

Workshop address and the areas they really serve, opening hours, email, social links, Google Business Profile (categories, photos, reviews), Search Console and Bing verification codes, GA4 ID, confirmation of office furniture repair, and real customer reviews.
