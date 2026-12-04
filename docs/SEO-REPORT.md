# SEO implementation report

Furniture Repair website. Audit date: 4 December 2026. Audit run against a production build (`npm run build`, `next start`) with `node scripts/seo/audit.mjs`; Lighthouse 12 run on mobile settings against the same local build.

**Nothing here means the site is indexed.** Indexing starts only after the site is on its final domain and submitted to Google Search Console and Bing (see `docs/SEO-SETUP.md`).

## 1. Audit results

| Check | Result |
| --- | --- |
| Pages crawled (every link from the home page plus every sitemap URL) | 635, all returned 200 |
| Broken internal links | 0 |
| Local images checked | 264, all load |
| Images without alt text | 0 |
| Pages with missing title or description | 0 |
| Duplicate titles or descriptions on indexable pages | 0 |
| Pages with more or fewer than one H1 | 0 |
| Canonical pointing to the wrong URL | 0 |
| Open Graph and X card tags | on every page |
| JSON-LD blocks that fail to parse | 0 |
| Indexable pages | 155, every one listed in a sitemap |
| Pages set to noindex, follow | 480 stock-photo designs (by design, see 3.2), plus the 404 page |
| Sitemap URLs that are noindex or broken | 0 |
| Old addresses redirected (301) | 10 of 10 tested |
| Mobile width overflow (390 px) | none on the pages checked |

Structured data found on the crawl: FurnitureStore/LocalBusiness and WebSite on every page, BreadcrumbList on 634 pages, Service and FAQPage on the 8 service pages, VideoObject on the 8 service pages, BlogPosting on the 11 guides, WebPage on the main landing pages.

### Lighthouse (mobile, lab test on a local server)

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Home | 75 to 83 | 97 | 100 | 100 |
| Sofa repair & upholstery | 91 | 96 | 100 | 100 |
| Standard sofas (category) | 95 | 96 | 96 | 100 |
| Guide: repair or replace your sofa | 96 | 96 | 100 | 100 |
| Our work | 83 to 90 | 96 | 100 | 100 |

Layout shift (CLS) was 0 on every page. Best practices on the category page lost points only because the test machine can't reach Unsplash's image server; that won't happen for real visitors. Lab numbers on a local server differ from real-world numbers: after launch, check PageSpeed Insights and the Core Web Vitals report in Search Console.

Fixed during the audit: long meta descriptions are now trimmed at a sentence, long titles drop the " | Furniture Repair" ending, the duplicate "Custom furniture" title, footer heading contrast, the logo's accessible name, heading order on category pages, and the hero poster now loads early.

## 2. What was built

**Technical SEO**
- One helper (`lib/seo.ts`) gives every page its own title, description, canonical, Open Graph and X card.
- `robots.txt` allows everything except `/api/` and lists the sitemaps.
- Sitemap index at `/sitemap_index.xml` with separate sitemaps: main pages (`/sitemap.xml`), departments, categories, products, services, guides, and areas (added automatically once an area is confirmed). Product, service and guide sitemaps include image entries.
- 301 redirects from `content/seo/redirects.json` (old shop, blog and service addresses).
- A helpful 404 page (noindex) with links to the shop, services and guides.
- Shop filters and search run in the browser and don't create new URLs, so there are no duplicate filter pages to index. The category grid shows 48 designs and a "Show more" button; every design also has its own crawlable page.

**Structured data** (only from confirmed facts)
- Business data built from `content/business.json`: name, phone, logo, images. Address, hours, map, areas and social links are added automatically once filled in.
- WebSite, WebPage, BreadcrumbList, Service, FAQPage, VideoObject, BlogPosting.
- Product/Offer data appears only for a product that has a real `priceKES`. None do yet, so none is output.
- No ratings or reviews in the data: there are no genuine published reviews to mark up.

**Service landing pages** (8): Sofa Repair & Upholstery, Recliner Repair, Furniture Restoration, Wooden Furniture Repair & Polishing, Custom Furniture, Furniture Cleaning, Curtain & Blind Solutions, Foam and Cushion Replacement. Each covers what the work involves, problems solved, furniture and materials, how it works, what to send, FAQs, real workshop photos and clips, before/after where available, and quote and WhatsApp actions.

**Shop**
- Department pages have their own titles and descriptions; all 42 categories have a written intro.
- Product pages link to similar pieces in the same category, the category and the custom furniture service.

**Content**
- `/resources` with 11 practical guides (repair or replace, leather vs fabric, recliner warning signs, wood care, restoration time, buying a custom sofa, upholstery care, curtains, repair cost factors, choosing fabric, choosing a dining table). Each links to the right service and shop pages. Guides are Markdown files in `content/articles/`.
- Keyword map in `content/seo/keywords.json` (58 searches mapped to one page each, marked unverified).

**Local SEO**
- Location pages at `/areas/<slug>` are built only for areas confirmed in `content/seo/locations.json` with their own written intro. None is confirmed yet, so none is published: no doorway pages.

**Analytics and verification**
- GA4 loads only when `ga4MeasurementId` is set. Google and Bing verification tags are output once their codes are filled in (`content/seo/site.json`).

## 3. Outstanding issues

1. **The domain.** Everything points to `https://furniture-repair-web.vercel.app`. Change `siteUrl` in `content/business.json` when the real domain is live, before submitting to Google.
2. **Stock-photo designs are noindex.** The 480 Unsplash designs share one template description, so they are kept out of search (visitors can still browse them). 74 products with their own photos and descriptions are indexed. Moving a design to `products.json` with real photos and words makes it indexable.
3. **Stock images load from Unsplash.** If Unsplash changes or removes a photo, that design shows the "Photo coming soon" tile. Replacing them over time with your own photos is better for search and trust.
4. **No product rich results** until prices are added (`priceKES`). This was a deliberate choice: prices are on request for now.
5. **Testimonials don't show on the live site** until the four clients' own words are pasted into `content/testimonials.json`.
6. **Home page speed.** The hero film is the biggest item on the page. Lab LCP was 3.3 to 4.1 s on throttled mobile. The poster now loads early and the film loads after; real-world speed on Vercel's CDN should be better, but check PageSpeed Insights after launch.
7. **Keywords are not verified.** No search-volume or competition data was available. Use Search Console's Performance report after a few weeks to confirm or change the targets.
8. **Before/after pairing.** The grey 2-seater recliner "after" image is paired with the tan 2-seater "before" image. Please confirm they are the same piece.

## 4. Information needed from the client

| Needed | Where it goes | What it unlocks |
| --- | --- | --- |
| Final domain | `content/business.json` → `siteUrl` | Correct canonicals, sitemaps and sharing links |
| Workshop address or service-area decision | `addressLine`, `location`, `mapLink` | LocalBusiness address, map, Business Profile match |
| Opening hours | `hours` | Hours in search and on the site |
| Areas served (with a few sentences each) | `content/seo/locations.json`, `deliveryAreas` | Location pages and `areaServed` |
| Email address | `email` | Contact details in structured data |
| Facebook, Instagram, TikTok links | `social` | `sameAs` links that connect the profiles to the site |
| Google Search Console code | `content/seo/site.json` → `googleSiteVerification` | Verification, sitemap submission |
| Bing Webmaster code (or import from Search Console) | `bingSiteVerification` | Bing indexing |
| GA4 Measurement ID | `ga4MeasurementId` | Visitor analytics |
| Google Business Profile | business.google.com | Maps and local results |
| Four testimonial quotes in the clients' own words | `content/testimonials.json` | Testimonials on the live site |
| Prices, sizes and materials for real products (optional) | `content/products.json` | Product rich results and fuller product pages |
| Confirmation that 0708 679 917 is the WhatsApp number | `content/business.json` | Correct contact links |
| Confirmation of the before/after pairing | `content/before-after.json` | Accurate before/after |

## 5. How to re-run the audit

```bash
npm run build
npx next start -p 3100
node scripts/seo/audit.mjs http://localhost:3100   # writes scripts/seo/last-audit.json
```
