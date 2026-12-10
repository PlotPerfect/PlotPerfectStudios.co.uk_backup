# Plot Perfect Studios SEO recovery, implementation and testing

## Epping web design and Bark Lane project evidence for review

The Epping service page update is staged for review against the live release at [`c71882f`](https://github.com/PlotPerfect/PlotPerfectStudios.co.uk_backup/commit/c71882f1de2ed9c335c22bc2ef31f7ab59209085). It follows the competitor review of local project evidence and quoting clarity.

- The first section below the hero shows both Bark Lane websites with genuine screenshots, a short brief, the work Plot Perfect Studios delivered and the customer’s next step. The Epping daycare journey leads from collection and pricing information to a meet & greet request. The Loughton grooming journey leads from coat-specific services to the salon’s Square booking pages. Each project links to its full studio case study and live website. The public customer journeys were checked without making an enquiry or booking. [Daycare enquiry](https://barklanedaycare.co.uk/contact.html) · [Grooming menu](https://barklanegroomers.co.uk/booking.html)
- The quote section explains the agreed deliverables and cost factors, including pages, content, integrations and redirects. It points to the development service, website cost guide and contact form. The free homepage concept remains the primary action in the hero. The service page uses quote-by-scope wording because a published starting price has not been verified.
- The Epping URL, title, canonical and 46-entry sitemap are preserved. The meta description now mentions Bark Lane and the quote section, and the visible pricing answer matches its structured data. The two new previews reuse existing WebP screenshots and load on demand. On mobile the Bark Lane section follows the main enquiry actions directly.
- The candidate passed 12 browser checks in Chromium and Firefox from 320 to 1440 pixels, including the case-study destinations and the enquiry draft addressed to the studio. The two project screenshots total 47 KB. The 52 packaged HTTP checks passed, and audits of both source and packaged pages found no SEO errors or warnings.

[Desktop project preview](review/epping-bark-lane-proof/projects-1440.png) · [Mobile project preview](review/epping-bark-lane-proof/projects-390.png) · [Quote section](review/epping-bark-lane-proof/quote-1440.png) · [Browser checks](review/epping-bark-lane-proof/qa.json)

## SEO, mobile speed and enquiry improvements for review

The candidate on `codex/seo-and-enquiry-improvements` follows the live-site scan on 10 December 2026. It is based on the [published Epping and web development release](https://github.com/PlotPerfect/PlotPerfectStudios.co.uk_backup/commit/0eb97ba55bd31627fda0629ea90ae01ccdf899ad). The live scan checked all 46 canonical sitemap URLs and found no HTTP, canonical or indexability errors. The changes below address the content, load time and enquiry friction found in that scan.

### SEO service and guide links

- The SEO page now explains what clients receive from a technical audit, local SEO work and service-page improvements. It includes example audit findings, the reporting process, common questions and a direct enquiry action. Its title and main heading describe the Epping and Essex offer, and the visible breadcrumbs match the structured data.
- All 15 Insight articles now point from their body to a relevant service. The website cost and timeline guides link to development, the Essex guide links to county-wide design, and the search and speed guides point to the SEO service. Three legacy article links now go to the preferred directory URLs.
- The Epping guide explains how a project is quoted. The old studio-specific £895 claim was removed because its current applicability is unverified.

### Homepage loading and enquiry routes

- The mobile homepage receives a 17 KB hero background instead of the 105 KB desktop file. A smaller preview serves the three interactive projects on mobile. The selected-work cards use the existing compact thumbnails and the shared logo is compressed losslessly from 197 KB to 89 KB.
- Contact and Free Homepage Concept now put the direct email action near the top. Visitors can also prepare a draft and open it in their email app, or copy the entire draft into webmail. The pages retain the existing QR assets. Longer drafts use a copy-first handoff to avoid mail clients truncating the message.
- Drafts can carry a short label for the referring service page when available. The label travels only if the visitor sends the email. The contact and concept pages had no visible analytics or browser-side submission backend in the live scan. Automatic tracking of completed enquiries requires a verified delivery service or analytics setup. The privacy notice describes the on-device draft and optional source label.

### EmailJS confirmation templates

- After the studio authorised access, the account was checked. The contact acknowledgement and free homepage confirmation were updated in EmailJS with the current studio logo, a layout that follows the site’s colours, a readable summary of submitted details and links to the studio and portfolio. The saved templates were reopened and checked in the desktop and mobile previews. The logo loaded from the production website and the existing merge fields were preserved.
- Both templates have a different saved delivery address from the authorised `info@plotperfectstudios.co.uk` test mailbox. The test dialog sends using the saved recipient without an override. The existing routing was preserved and the test was held. The website candidate still prepares a draft and leaves sending to the visitor. Direct form delivery and enquiry conversion measurement remain unverified.

### Review evidence

- [SEO service preview](review/seo-enquiry-release/seo-1440.png) · [Mobile contact preview](review/seo-enquiry-release/contact-390.png) · [Mobile homepage preview](review/seo-enquiry-release/index-390.png)
- [Live crawl](review/live-site-scan/crawl-analysis.json) · [Browser and mobile performance checks](review/seo-enquiry-release/qa.json) · [Packaged SEO audit](review/release-seo-audit.json)
- The production candidate passed all 51 Chromium and Firefox checks across 320, 390, 768 and 1440 pixel widths, plus 52 HTTP checks. The packaged audit found no errors or warnings across 50 HTML pages, of which 46 are indexable. The mobile homepage’s median Largest Contentful Paint was 1.66 seconds, down from 2.39 seconds in three cold, throttled local runs per version. Field speed and ranking effects require observation after release.
- Use the [Search Console baseline](SEO_BASELINE.md) for complete 28-day comparisons after the release. Monitor the SEO landing page and queries such as “SEO Epping”, alongside the Epping design and development pages. Keep enquiry counts separate from Google search clicks.

## Priority follow-up for deployment review

The follow-up is staged on `codex/priority-seo-recovery` against production commit [`f0cdaa9`](https://github.com/PlotPerfect/PlotPerfectStudios.co.uk_backup/commit/f0cdaa9206bcfda19be9f529ba0a2d55441752d7). It is ready for review before production approval. The report below this section records the earlier portfolio release and the original recovery baseline.

### Web development

The title is now **Custom Web Development in Essex | Plot Perfect Studios**. The page explains what the studio delivers for a new website, a redesign or a booking and enquiry journey. It describes page structure, responsive development, migration checks and handover, then answers questions about quotes, timing, domains, bookings and ongoing care. Bark Lane Daycare, Bark Lane Grooming and F7 Coaching illustrate different customer journeys. The main actions open the existing contact and free homepage concept pages.

### Web design in Epping

The title is now **Web Design in Epping, Essex | Plot Perfect Studios**. The page addresses Epping small businesses directly, brings the Bark Lane Daycare example close to the top, explains what local customers need before enquiring, and answers questions about cost, the homepage concept, redesigns and local search. A contextual link takes readers to the detailed development service.

### Supporting search signals

The homepage title now leads with the studio brand and its main services. Its body makes the Epping design and development links explicit. The Essex page addresses county-wide website design and links to the Epping and development pages where each answers a more specific question. All four pages keep their existing URLs and self-canonicals. The revised development page has Service and BreadcrumbList structured data. The Epping page’s updated FAQs and existing markup use the same source text.

In the 9 September to 8 December 2026 Web search report, the query “web design company in Epping” generated 144 impressions at average position 10.9 for the development page, 53 at 11.5 for the homepage, and 96 at 48.0 for the Epping page. For “web development Essex”, the development page had 217 impressions at 35.9 and the Essex design page had 161 at 47.0. Each of these page/query rows recorded zero clicks. The reports confirm that Google surfaced multiple destinations for the same searches and show where each page started before these edits.

The historical £895 figure and delivery estimate were omitted because their current applicability is unverified. The candidate explains how a project is scoped and quoted. Retired 3D and FAQ URLs predate the October redesign and remain outside this service-page release.

### Review and verification

- [Desktop comparison](review/priority-seo/before-and-after.jpg) · [Mobile comparison](review/priority-seo/mobile-before-and-after.jpg)
- [Full proposed web development page](review/priority-seo/web-development-after-1440.png) · [Full proposed Epping page](review/priority-seo/web-design-epping-after-1440.png)
- The source and release audits passed with 50 pages, 46 indexable sitemap URLs, zero errors and zero warnings. The 52 local HTTP checks and 30 Chromium and Firefox checks passed. Browser widths of 1440, 768, 390 and 320 pixels covered desktop, tablet and narrow phones. Tests included static rendering, keyboard-operated FAQs, primary links, case-study navigation, canonical URLs and service schema. [Browser checks](review/priority-seo/browser-qa.json) · [Search Console query-by-page observations](review/priority-seo-query-pages.json)

Review date 10 December 2026. Production source is [the 4 November privacy release](https://github.com/PlotPerfect/PlotPerfectStudios.co.uk_backup/commit/28437f86ed191fad42644dfe8dc90105b01643c5). The candidate is prepared for local review on `codex/seo-recovery-portfolio`.

## Executive summary

The 42 complete days after the 27 October redesign brought 4,676 search impressions and 3 clicks. The previous 42 days brought 1,963 impressions and 4 clicks. Average position changed from 26.9 to 41.4 and CTR fell from 0.20% to 0.06%. Search visibility broadened while click yield weakened. One click separates the two windows, so the data cannot establish the scale or cause of any change in enquiries.

The release promotes the existing Bark Lane Daycare URL from the archive into selected work and adds Bark Lane Grooming. It connects both to the regional design pages, bespoke development and an existing search-structure guide. It also reduces image downloads on the Work grid. The deployed privacy notice, existing client work, email enquiry journeys and canonical host stay in the release.

## Search Console and historical evidence

The [reusable baseline](SEO_BASELINE.md) records all six requested windows, from 7 days to the maximum 16 months. The [redesign commit](https://github.com/PlotPerfect/PlotPerfectStudios.co.uk_backup/commit/0e7b14f955177f8d95bd07ebeade269341d0e4da) and its deployment receipt place the change on 27 October. The comparison excludes that day and the latest partial Search Console days. In the same 42 calendar dates in 2025, the property registered 6 clicks on 1,661 impressions, with a 0.36% CTR and average position 33.2. Differences in query mix and the very low click counts limit that seasonal comparison.

| Evidence | Reading |
| --- | --- |
| Essex design page gained 2,258 impressions and 0 clicks at position 45.8 | Most of the expansion came from a page appearing outside competitive positions. Reinforce the case for a local buyer with nearby projects and a clear next step. |
| Web development page moved from 415 to 1,253 impressions and position 19.6 to 45.4, with 0 clicks in both periods | Search exposure expanded into weaker positions. Clarify the bespoke build proposition and attach relevant examples. |
| “Web design company in Epping” moved from 73 impressions at 8.9 to 219 at 42.4 | A commercially relevant query lost position even as visibility expanded. Assign the Epping landing page clear ownership and review query-by-page overlap with the homepage after deployment. |
| “SEO Epping” moved from 60 impressions at 21.9 to 126 at 15.2, with 0 clicks in both periods | Existing SEO service page has a credible opportunity. Narrowing local intent and usefulness takes precedence over duplicating it with new town pages. |
| Hertfordshire page moved from 601 to 34 impressions while its observed average position improved from 39.5 to 30.4 | The report lost much of its visible query mix. Several Hertfordshire variants registered zero impressions in the later window. Keep the destination and investigate recrawl and query coverage. |
| SEO-first website structure guide went from 94 impressions at 8.8 to zero displayed impressions | URL Inspection reported the canonical article indexed and last crawled on 28 September, before the redesign. The updated guide now uses two real project examples and links to the case studies. |
| Homepage held at 3 page-level clicks in each window | It remains the main clicked destination. GSC page-level data may exceed site totals because the aggregation is different. During the maximum history, the www homepage had 26 clicks and the former apex homepage had 19. |
| UK clicks moved from 3 to 1 and impressions from 1,683 to 4,214 | Average UK position shifted from 28.4 to 41.7. Desktop clicks moved from 4 to 1 and mobile from 0 to 2 across the full property. Tablet clicks were zero. |

The comparison export contains one visible studio-branded query with 3 post-redesign impressions and 0 clicks. The displayed non-studio-brand query rows total 4,258 post-redesign impressions versus 1,690 before. Neither group contains displayed query clicks in these windows. This prevents a reliable branded versus non-branded allocation of the site’s 7 clicks. The comparison export had no Search Appearance rows. The maximum history had a single translated-result impression and no click for that appearance.

The [pre-redesign sitemap revision](https://github.com/PlotPerfect/PlotPerfectStudios.co.uk_backup/commit/4ee53be) and the redesign XML contain 38 and 44 distinct paths respectively. The redesign introduced two directory canonicals, `/work/` and `/insights/`, while the old `index.html` forms still return 200 with those canonicals. `/host-perfect.html` returns a true 404. Cre8 London and Ewing Law keep their historical URLs with intentional noindex. The comparison found no evidence that a previously clicked commercial URL was removed by the redesign. No new redirects were warranted. Shared Epping and Essex phrasing across pages is a plausible source of query overlap, but the property-level export cannot establish cannibalisation on its own.

## Indexing and technical findings

- Search Console’s 7 December report showed 43 indexed and 40 not indexed. The exclusions comprised 24 redirects, 3 proper-canonical alternates, 8 crawled and currently not indexed, 4 discovered and currently not indexed, and 1 Google-selected canonical disagreement. The listed disagreement is an apex version of the website timing guide, last crawled in April. Current host redirects and canonical sitemap entries support the www version. No separate exclusion reason for a soft 404, server error, redirect error or robots block was listed.
- The submitted www sitemap was read on 30 November with success and 45 discovered pages. The older apex sitemap was last read on 2 January and reported 26 pages. The current robots file points to the www sitemap. The candidate sitemap has 46 URLs.
- The homepage, bespoke development, Essex design, Daycare case study and SEO-first guide returned indexed results in URL Inspection. The guide’s user-declared and Google-selected canonicals agreed. Core Web Vitals showed insufficient field data on desktop and mobile. No manual actions or security issues were reported. The HTTPS report showed 18 observed HTTPS URLs and zero non-HTTPS URLs.
- The live crawl checked 58 destinations including 45 sitemap URLs. Every sitemap destination returned HTTP 200 with one H1, an exact canonical, and indexable metadata. Sample HTTP and apex requests returned permanent 301s to HTTPS/www. The Work and Insights aliases returned 200 with preferred canonicals. Production HTML responses sampled used gzip and a 600-second cache.
- Site HTML and packaged source exposed no standard Google Analytics, Tag Manager or Meta Pixel snippet. Existing studio enquiry and concept links open pre-addressed email drafts. Mailto links, copy-email controls and the contact destinations were checked without delivering test messages. Lead attribution and end-to-end analytics are outstanding measurement decisions.

## Competitor and search intent

This is a snapshot of public results and page positioning. Search Console impressions represent this site’s visibility. They do not estimate total market demand or difficulty.

| Competitor | Observed positioning | Application to Plot Perfect Studios |
| --- | --- | --- |
| ASTRIS Studio and Web Design Essex | Small-business design linked to distinct work and case studies. The latter catalogues projects by platform and sector. | Make each example specific about sector, the customer task and what the studio delivered. [ASTRIS Studio](https://astrisstudio.co.uk/) · [Web Design Essex portfolio](https://webdesignessex.io/portfolio/) |
| Stour Web Studio and WebsForYou | Service businesses, clear briefs, local coverage and search support. | Use concrete Epping and Essex examples and keep enquiry and booking functionality accurately scoped. [Stour Web Studio](https://www.stourwebstudio.co.uk/) · [WebsForYou](https://websforyou.co.uk/web-design-essex) |
| ClearBright Digital and Refrakt Digital | Local SEO, web design and paid search packaged as distinct offers, with location and buyer-specific pages. | Prioritise live studio services and verified proof. Dedicated PPC, e-commerce or social management landing pages need confirmed offer scope and first-party demand. [ClearBright Digital](https://clearbrightdigital.com/) · [Refrakt Digital](https://www.refraktdigital.com/essex) |
| Kilij Digital | Combined websites, SEO, software, hosting and maintenance. | Keep small-business websites, operational systems and ongoing care on distinct service pages with clear internal links. [Kilij Digital](https://kilij.co.uk/digital-marketing-agency-essex/) |

| Search intent | Primary page | Supporting coverage |
| --- | --- | --- |
| Studio brand and broad local agency discovery | `/` | About and contact |
| Web designer or web design company in Epping | `/web-design-epping.html` | Epping guide and Bark Lane Daycare |
| Website design Essex and Essex website designers | `/web-design-essex.html` | Both local Bark Lane projects and the Essex guide |
| Custom website development and hand-coded small-business websites | `/web-development.html` | Daycare enquiries, Grooming’s Square handoff, and the site-structure guide |
| Technical and local SEO in Epping and Essex | `/seo.html` | SEO-first website structure and published related guides |
| Website support and maintenance | `/website-care.html` | Monthly development for scoped ongoing work |
| Booking tools, portals and business automation | `/web-apps-automation.html` | Existing systems articles and project references where scope is verified |
| Pet care and dog grooming website design examples | The two Bark Lane case studies | Service and location pages link to real proof of delivery |

Loughton and Epping have direct project evidence. The project supports a county-wide Essex page and the existing Epping page. Additional town or service pages need a distinct brief, local evidence and data indicating demand. Existing cost, website structure, SEO and systems guides cover related research intent.

## Bark Lane portfolio implementation

The Work grid retains all eight existing entries and now has ten. The two additions appear together under Website builds and preserve the studio’s orange palette, card layout and device controls. Their case studies explain the business brief, design and development, features and services, with a live website link, project enquiry and free homepage concept.

| Client | Case study | Verified customer journey |
| --- | --- | --- |
| Bark Lane Daycare · dog daycare and pet care, Epping | `/work/bark-lane-daycare.html` refreshed at its existing indexed URL | The live site presents daycare, school bus collection, coverage and pricing, then routes owners to the meet & greet enquiry form. [Live site](https://barklanedaycare.co.uk/) · [Meet & greet](https://barklanedaycare.co.uk/contact.html) |
| Bark Lane Grooming · dog grooming and pet care, Loughton | `/work/bark-lane-grooming.html` added | The client’s sister-site announcement leads through the former GitHub Pages URL to the current site. Visitors select a coat-specific service and proceed to Square through service-specific links. The sample Square destination returned HTTP 200 and identified Bark Lane Groomers in Loughton. [Client announcement](https://barklanedaycare.co.uk/blogs/introducing-bark-lane-grooming.html) · [Live site](https://barklanegroomers.co.uk/) · [Groom menu](https://barklanegroomers.co.uk/booking.html) |

Screenshots came from the live homepages on desktop and phone viewports. The CSS device frames use the compressed WebP captures and expose full-image links. Each project has a dedicated, descriptive title and description, self-canonical URL, sharing image, descriptive image alt text and width/height attributes. JSON-LD connects the case-study CreativeWork and breadcrumb trail to its WebPage, studio and featured organisation. Both pages are in the HTML and XML sitemaps. Search performance and commercial outcomes are absent from the case studies. Verification on the client sites was read-only.

## Release testing

- Source and package audits passed for 50 HTML pages, with 46 indexable canonical sitemap URLs. All 52 release HTTP checks passed, including true 404s. The audit verifies crawlable links and fragments, image resources and alt text, canonical consistency, sitemap coverage, structured-data syntax and page reachability.
- Chromium and Firefox completed 124 browser checks with zero failures. Widths of 1440, 768 and 390 pixels covered desktop, tablet and phone. Both cases passed image loading, full screenshot links, desktop/mobile switching, keyboard controls, reduced motion, overflow, CTA destinations and structured-data checks. All Work filters returned the expected counts. The mobile frame was corrected after a visual check exposed clipping.
- In three cold loopback runs per version and viewport, median desktop Work image downloads fell from 804 KB to 526 KB, about 35%, with two more project cards. Desktop Work median LCP went from 100 ms to 92 ms. The redesigned Daycare page added roughly 121 KB of resources and its desktop median LCP moved from 60 ms to 108 ms. Its additional screenshots provide the more detailed presentation. Work’s mobile baseline did not consistently produce an LCP sample. All the measured median layout shifts were zero. These lab figures use loopback delivery and system fallback fonts. [Lab replay results](review/portfolio-performance.json)
- The two case-study mockups transfer about 97 KB for Daycare and 119 KB for Grooming in full. The same shared studio JavaScript handles both device views. Both case studies render their content and screenshot links with JavaScript disabled.
- [Responsive captures](review/portfolio-responsive-preview.jpg) · [Browser check results](review/portfolio-browser-qa.json) · [Enquiry and static-content checks](review/portfolio-enquiry-qa.json) · [Release HTTP checks](review/release-http-check.json) · [Packaged SEO audit](review/release-seo-audit.json)

## Release and 30-, 60- and 90-day follow-through

The candidate is local and production deployment requires approval. After release, check the changed public pages, both client links, redirects, canonical host, privacy notice and the 46-entry sitemap. Resubmit the updated sitemap through the existing Plot Perfect Studios property and use URL Inspection for selected materially changed pages after the live checks pass.

| Milestone | Work |
| --- | --- |
| 30 days | Save the first complete post-release GSC cut. Track UK impressions, clicks, positions and enquiry sources for the commercial pages. Check the recrawl of the updated structure guide and the two case studies. Agree a reliable studio enquiry measurement approach. |
| 60 days | Compare query-by-page for Epping and Essex and adjust overlapping titles or links only where the data shows competing destinations. Improve useful content on submitted pages that remain excluded. Use sales conversations and query evidence to refine service copy. |
| 90 days | Review qualified enquiries and longer search windows against the baseline. Prioritise further sector case studies, existing guide improvements and new service or locality pages with documented demand and a distinct delivery scope. |
