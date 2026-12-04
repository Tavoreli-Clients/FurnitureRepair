# Search setup and SEO editing guide

This guide covers what to do once the site is live on its real domain, and how to keep the SEO in order when you edit content. Nothing here claims the site is already indexed: Google and Bing decide that, and the tools below show you when it happens.

## 0. Before you start: the domain

1. Put the final domain on Vercel (Settings, Domains).
2. Change `siteUrl` in `content/business.json` to it, for example `https://www.example.co.ke` (no slash at the end).
3. Redeploy. Every canonical link, sitemap, Open Graph tag and structured-data block uses `siteUrl`, so this one change moves them all.

Pick one version of the domain (with or without `www`) and let Vercel redirect the other to it.

## 1. Google Search Console

1. Go to https://search.google.com/search-console and choose **Add property**.
2. Use the **Domain** property if you can add a DNS record at your domain registrar (it covers http, https, www and non-www). Otherwise use **URL prefix** with the exact `siteUrl`.
3. For a URL-prefix property, choose **HTML tag**. Copy only the `content="..."` value and paste it into `googleSiteVerification` in `content/seo/site.json`. Redeploy, then press **Verify**.
4. Open **Sitemaps** and submit: `sitemap_index.xml`. It lists all the other sitemaps (main pages, departments, categories, products, services, guides and areas).
5. Use **URL inspection** on the home page and a few service pages, then **Request indexing**. Do this for new pages too; you don't need to do it for every product.
6. Check **Pages** (indexing report) after a week or two. "Excluded by noindex" for stock-photo designs is expected (see section 6).

## 2. Bing Webmaster Tools

1. Go to https://www.bing.com/webmasters and sign in.
2. The quickest route is **Import from Google Search Console**: it brings across the verified site and its sitemaps.
3. Or add the site by hand: choose **HTML Meta Tag**, copy the `content="..."` value into `bingSiteVerification` in `content/seo/site.json`, redeploy and verify. Then submit `sitemap_index.xml` under **Sitemaps**.
4. Bing's data also feeds other search engines that use its index.

## 3. Google Analytics 4

1. At https://analytics.google.com create a property for the business and add a **Web** data stream with the site's domain.
2. Copy the **Measurement ID** (it starts with `G-`) into `ga4MeasurementId` in `content/seo/site.json` and redeploy. The tracking code loads only when this is set.
3. In GA4, link Search Console (Admin, Product links) so search queries appear next to visits.
4. Update the privacy page if you add analytics, to say the site uses Google Analytics.

## 4. Google Business Profile

This often brings more local enquiries than the website itself.

1. Go to https://business.google.com and create or claim the profile with the exact business name used on the site.
2. If customers visit a workshop, add the address. If you go to customers (or prefer not to show the address), set it up as a **service-area business** and list the areas you actually serve. Follow Google's rules: https://support.google.com/business/answer/3038177
3. Category: choose the closest match (for example "Furniture repair shop" or "Upholsterer"), and add the others that apply.
4. Add the phone/WhatsApp number, hours, website link, services and real photos from the workshop.
5. Ask happy customers to leave reviews there. Never write reviews yourself or pay for them. The website does not add star ratings to its structured data, because Google does not allow self-written ratings.
6. Keep the name, phone and area identical on the profile, the website and social pages.

When the profile is live, put the same facts into `content/business.json` (address, hours, map link, delivery areas, social links). The site and its LocalBusiness data pick them up automatically.

## 5. Areas we serve (location pages)

Location pages are switched off until you confirm an area. To add one, edit `content/seo/locations.json`:

- set `"confirmed": true`
- write a real `intro` (at least a few sentences) about the work you do there: who you serve, collection or on-site visits, anything specific to that area
- list real `neighbourhoods` if you want them shown

A page appears at `/areas/<slug>` only when both are done. Don't copy one intro to many areas with the name swapped: Google treats that as doorway pages.

## 6. How the SEO is set up (where to edit)

| What | File |
| --- | --- |
| Site name, default title and description, share image, verification codes, GA4 ID | `content/seo/site.json` |
| Business facts used in structured data (phone, address, hours, areas, social links) | `content/business.json` |
| Department titles and descriptions, category intros | `content/departments.json` (`seoTitle`, `seoDescription`, `intro`) |
| Product names, summaries, price, dimensions, materials | `content/products.json` |
| Service landing pages | `lib/service-pages.ts` |
| Guides and articles | `content/articles/*.md` |
| 301 redirects | `content/seo/redirects.json` |
| Location pages | `content/seo/locations.json` |
| Keyword map | `content/seo/keywords.json` |

Rules that keep things clean:

- **Every page has one H1, its own title and its own description.** When you add a product, write a summary that is about that piece, not a copy of another one.
- **Stock-photo designs** (`content/stock-products.json`) share one template description, so they are `noindex, follow`: visitors can browse them and Google follows their links, but they don't compete with your real pages. They are also left out of the sitemap. To index one, move it into `products.json` with its own photos and words. To change the rule, set `noindexStockProducts` in `site.json`.
- **Prices:** a product gets a price in search results (Product/Offer data) only when `priceKES` is filled in. Leave it out and the page says "Price on request".
- **Renaming or removing a page:** add a redirect from the old address to the closest new page in `redirects.json`.
- **Images:** every image needs a short description of what it shows (the `alt`). Use your own workshop photos wherever you can; they help more than stock photos.
- **New articles:** copy an existing file in `content/articles/`, change the header block and write from real experience: what you see in the workshop, what goes wrong, what customers should ask. Link to the relevant service page and shop category.

## 7. Checking after each deploy

- `https://<domain>/robots.txt` should list the sitemaps.
- `https://<domain>/sitemap_index.xml` should open and list 7 sitemaps.
- Test a page in Google's Rich Results Test (https://search.google.com/test/rich-results) and PageSpeed Insights (https://pagespeed.web.dev).
- In Search Console, watch **Pages** for errors and **Performance** for the searches that bring people in. Use that real data to update `keywords.json`.
