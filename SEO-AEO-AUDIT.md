# MSMECodex SEO and answer engine audit

2 January 2027 · [msmecodex.com](https://msmecodex.com/) · Production crawl and Astro source review

## Executive finding

Fix the Floorify 3D install destination first. The problem affects both people following download buttons and systems reading structured data. The site already exposes its core product information in crawlable HTML.

## What passed

| Live check | Result |
|---|---|
| [Sitemap index](https://msmecodex.com/sitemap-index.xml) and [URL set](https://msmecodex.com/sitemap-0.xml) | Both returned 200. All 15 listed pages returned 200 without redirects. The inventory includes home, About, Contact, four products and eight legal pages. |
| HTML eligibility | 15/15 had one H1, a matching canonical, distinct titles and descriptions, and no HTML noindex. Each had an incoming site link. |
| Answer availability | All 20 FAQ answers in JSON-LD were present in page text across home and four product pages. JSON parsed successfully. |
| Discovery | [robots.txt](https://msmecodex.com/robots.txt) allows general crawling and declares the sitemap. The shared plan opener is noindex and excluded. A nonexistent URL returned 404. |
| URL variants | HTTPS www redirected to the apex. /apps/mobilev redirected to the trailing slash route. /index.html and the sampled Mobilev privacy .html alias returned 200 with the correct clean canonicals. |

## Prioritized fixes and acceptance tests

### P0 · Correct Floorify 3D downloads today

On [Floorify 3D](https://msmecodex.com/apps/floorify3d/), both Play anchors and SoftwareApplication.installUrl use com.msmecodex.tactpdf. The declared package is com.msmecodex.floorify3d. The [correct India listing](https://play.google.com/store/apps/details?id=com.msmecodex.floorify3d&hl=en&gl=IN) returned 200 and identified Floorify 3D by Tarun Kumar. All four intended Play listings responded successfully.

Change src/data/apps.ts line 312. Generate the store URL from packageId or test that its id parameter matches packageId for every app. After deployment, verify both buttons and the JSON-LD on each product page. A status-only link checker will miss this error.

### P1 · Restore a usable support path

[Contact](https://msmecodex.com/contact/) offers “Send Message”. The submit handler in src/pages/contact.astro lines 89–101 copies the message, shows a notice and clears the form. There is no delivery step. The follow-up link leads back to home.

Provide a visible support address matching the Play listings and a clearly labelled email action, or connect a delivery endpoint. Preserve input on failure. Confirm a test message reaches the support inbox before displaying a sent confirmation.

### P1 · Consolidate HTTP and HTTPS

GET and HEAD on http://msmecodex.com/ returned 200. Enable a permanent HTTPS redirect at the edge. Confirm a single 301 or 308 to the equivalent HTTPS URL, including path and query string. Retest home, one app and a legal page. Keep existing HTTPS canonical tags.

### P1 · Repair two discovery links

[llms.txt](https://msmecodex.com/llms.txt) links to /about.html and /contact.html. Both returned 404. Update public/llms.txt to /about/ and /contact/ respectively, both verified 200. Redirect the old URLs if previously shared. Test every listed link after publishing. Treat the file as a supplementary directory. [Google’s AI search guidance](https://developers.google.com/search/docs/appearance/ai-features) emphasizes crawlable, useful content.

### P2 · Improve the accuracy of answers

- The catalog has four products. The homepage pricing and privacy FAQ in src/data/site.ts names only three. Separate download cost, advertising and local processing. [TactPDF](https://play.google.com/store/apps/details?id=com.msmecodex.tactpdf&hl=en&gl=IN), [Mobilev](https://play.google.com/store/apps/details?id=com.msmecodex.mobilev_sender&hl=en&gl=IN) and Floorify 3D show ads disclosures on Play. Verify offline functionality per feature before making app-wide claims. An ads disclosure alone does not prove that OCR needs a connection.
- Use this draft after product verification. **Can I scan a document and recognize Hindi text offline?** TactPDF processes scans and English or Hindi OCR on your Android device. You can use these features without an account. The Android app contains ads.
- Add the same verified details to visible answers and JSON-LD using one data source. Generate the directory from the catalog to prevent package, version and link drift.

### P2 · Separate schema validity from rich result eligibility

All four SoftwareApplication objects lack both review and aggregateRating. [Google’s software app documentation](https://developers.google.com/search/docs/appearance/structured-data/software-app) requires one for that rich result. Keep factual markup. Only add genuine, eligible reviews visible on the page. Avoid invented ratings or importing store averages. Validate all four URLs with the [Rich Results Test](https://search.google.com/test/rich-results).

### P2 · Fix social previews and check image cost

TactPDF shares the Mobilev PNG because src/pages/apps/[slug].astro line 26 falls back for SVG logos. Home, About and Contact also use Mobilev. Set a brand preview and individual app previews. Verify og:image and twitter:image in fetched HTML and in share previews. The Mobilev logo source is about 300 KB and appears in small cards. Test smaller responsive versions. No field performance regression was measured.

## Next 30 days

Prioritize these proposed queries using actual Search Console impressions and support tickets. No keyword volume estimates were used.

| Query to answer | Landing page | Useful evidence to publish |
|---|---|---|
| How do I cast a PDF from Mac to Android TV? | /apps/mobilev/ | Installation, pairing and file selection with original screenshots |
| Why can’t Mobilev find my TV? | /apps/mobilev-tv/ | Tested same-network checks and manual pairing fallback |
| How do I scan Hindi text offline? | /apps/tactpdf/ | An airplane-mode walkthrough, sample scan and OCR output |
| How do I turn a PDF floor plan into a 3D model on Android? | /apps/floorify3d/ | Before and after images, supported inputs, manual corrections and export limits |

Start with short, direct answers on the relevant app page. Link the sender and receiver instructions. Publish separate guides only when the task needs a full walkthrough.

## Measurement and limits

After deployment, inspect the homepage and four product URLs in Search Console for selected canonicals and indexing. Compare the next 28 days with the preceding 28 days for non-brand impressions, clicks, CTR and outbound Play clicks per product visit. Track downloads separately from outbound clicks. Repeat the four questions above in the same language and market, recording cited URLs, answer correctness and date.

This audit covers public HTTP responses, HTML, structured data, selected URL variants, India Play listings and repository code. Search Console, analytics, real-user Core Web Vitals, backlink data and live AI citation frequency were unavailable or unmeasured. HTTP success alone cannot establish indexing, rankings or citations.
