# ArcFort Weld AI Change Log

This append-only log records substantial Codex work so future sessions can understand what changed,
why it changed and which risks remain. Add the newest entry at the top, below this introduction. Do
not include secrets, buyer PII, private prospect data or unconfirmed claims.

## 2027-01-02 — Complete the illustrated inquiry choices on the remaining seven photo guides

- **Task** Help buyers specify MIG/MAG torch scope, wire feed arrangement, welding wire
  packaging, electrode holder leads, stud guns and accessories, and gas flowmeter equipment.
- **Files Changed** Add `EquipmentInquiryDrawings.tsx` and `SupplyInquiryDrawings.tsx`. Update
  `PartInquiryChoices.tsx`, the two product identification modules, and the product identification,
  product search, public hydration and RFQ browser tests.
- **Data Changed** Add three buyer requests each for AF-MIG-MT-0031, AF-MAC-WF-0033,
  AF-CON-WW-0012, AF-CON-EH-0010, AF-ACC-FM-0043, AF-MAC-SG-0037 and AF-ACC-SA-0038.
  No changes to product records, commercial terms, specifications, compatibility, original
  files, image approvals or gallery geometry. The options describe requested scope only.
- **Visual Changes** All 13 held main-image positions can now display three unbranded,
  keyboard-accessible illustrated links. Each guide retains its existing photo instructions.
  A typed drawing map covers the supported cues, including shared fallback artwork.
- **SEO Impact** Retain the 40 public product URLs and canonicals. Update the buyer questions
  on the affected pages, preserving the wire feeder's dedicated FAQs. The diagrams stay
  outside search imagery and snippets. No indexing submission.
- **Validation** The production build, product and media checks, technical and compatibility
  checks, product search, RFQ unit and browser suites, typecheck, lint, SEO, links, snippet
  and performance audits passed. Checked 49 layouts across seven widths (320–1440 px) and
  42 touch and keyboard handoffs on the new pages. The 18 existing draft texts were unchanged.
  All 13 guides kept their links without JavaScript. All 120 delayed page loads completed
  without page errors. Titles, canonicals and image paths matched the prior 40 product pages.
  A rotated torch group initially exceeded the bounding-box check. After separating the
  geometry, the final build passed. Screenshots and offline review files are outside Git.
- **Known Issues** All 13 original main photos remain withheld. There are no approved
  exact-product search photos. The 27 displayed main references remain family-level images.
- **Reusable Knowledge Added** An illustrated link requires the exact untouched product,
  SKU, category and question list. Route a feeder choice to the existing arrangement
  question and retain the other seven profile fields. Ask for wire packaging separately
  from a part name. Modified prompts fall back to the ordinary guide.
- **Deployment** Prepared locally on `4b71824`. No live inquiry, public image restoration,
  provider configuration change or sales record update.
- **Next Recommended Action** Review this interface change independently from photo approval.
  Match unmarked originals to exact SKUs and record the source, website-use rights, reviewer
  and review date before adding public product photographs.

## 2027-01-01 — Illustrate welding cable, connector, TIG and feeder requests

- **Task** Help buyers describe the part they need while disputed main images stay offline.
- **Files Changed** Update `PartInquiryChoices.tsx`, `product-identification.ts`, the external
  reference CSV, the product image source audit and the built image audit. Extend the product
  identification, product search, RFQ form and public hydration tests.
- **Data Changed** Record five external references, REF-09 through REF-13, for internal review.
  Keep all 13 offline references unverified for exact SKU and blocked for publication. No
  catalog specifications, prices, product assets, public image paths or approvals changed.
- **Visual Changes** Add three illustrated inquiry choices each for AF-ACC-WC-0013,
  AF-ACC-DC-0014, AF-TIG-TT-0035 and AF-ACC-FA-0041. Each opens one editable selection and
  one unanswered detail question. General requests ask for the part without choosing one.
- **SEO Impact** Buyer questions in product FAQs and inquiry drafts now ask about the requested
  scope. The illustrations remain outside snippets and product image metadata. No new pages
  or changes to canonical URLs. Checked 40 product pages and 18 distinct choices across six
  guides. The 27 displayed main references and three additional views remain family images.
- **Validation** The build, product data, technical evidence, compatibility, media, search,
  RFQ unit tests, type check, lint, performance, SEO and internal link checks passed locally.
  The full RFQ browser rerun and repository secret scan passed. Public hydration completed
  120 delayed page loads without errors and all 13 guides retained their
  links without JavaScript. The four new guides passed layout checks at seven widths from
  320 to 1440 px. All 12 options matched their editable drafts by touch and keyboard.
  Screenshots are stored outside the repository in `../research/<SKU>-<width>.png` for
  320, 390 and 1440 px. The offline reference audit passed 54 isolated negative checks.
- **Known Issues** One concurrent browser run timed out waiting for navigation from an
  unmatched TIG switch search. Three independent repeats each at 390 and 1440 px passed
  with the prior saved line intact. The original timeout cause is unconfirmed. Thirteen
  main images remain withheld and no approved exact product shots are available.
- **Reusable Knowledge Added** The source audit distinguishes part requests from evidence.
  Check both single and nested encoded source links and byte-identical copies under new names.
  Modified images still need visual review.
- **Deployment** Local candidate only. No live RFQ or change to hosting or provider settings.
- **Next Recommended Action** Review the four illustrated pages for release. Prioritize
  matching existing originals to one documented item and confirm website usage rights
  before restoring any main photograph.

## 2026-12-31 - Check the hosted image optimizer during the product release

- **Task** — Address a Vercel preview rejection of the image patterns for candidate `1ad3bb1`.
- **Files Changed** — Split the product allowlist into short patterns in `next.config.ts`,
  require empty searches and rely on Next for its own static imports. Check the compiled
  manifest in the built image audit. Point the synthetic console fixture and its image
  route to the retained holder and liner catalog files.
- **Data and visual changes** — Preserve the same 30 display files, 89 review files, 40 active
  products, 13 identification guides and public CSV. No image approvals, URL changes to
  product pages, new customer data or changes to inquiry handling.
- **Validation** — Check the production build, optimizer matches, static and optimized image
  requests, media UI, lint and types. The synthetic console verified image loads across
  five widths with no mutations, external requests or page errors.
- **Known Issues and next action** — Confirm Vercel preview acceptance and GitHub checks on
  the new revision before merge. Verify the production alias and public paths after release.
  A successful build does not verify image rights or inquiry receipt.
- **Reusable knowledge** — A successful local Next build can precede a platform rejection
  during output deployment. Check both the generated manifest and the hosted result.

## 2026-12-31 - Separate reviewed media delivery and align six material fields

- **Task** — Continue from `faea0ab`. Prevent direct access to unassigned and withheld images
  in the candidate website. Keep the public material column consistent with product evidence.
- **Files Changed** — Update ProductGallery and ProductGalleryViewer, Next image settings,
  npm prebuild, offline storage, inventory and triage scripts, readiness reports, SEO audits
  and tests. Update the public download adapter, generator, CSV and export tests.
- **Data Changed** — Move 89 originals to `data/review/product-images/` with unchanged bytes
  and inventory keys. Keep 30 display references in the public product directory. Withhold
  unsupported copper, brass or finish descriptions on AF-MIG-TH-0007, AF-MIG-GN-0008,
  AF-MIG-DF-0003, AF-TIG-CL-0009, AF-TIG-CB-0005 and AF-TIG-GL-0010 in the public CSV.
  Preserve qualified catalog options and all internal source records. No product promotions.
- **Visual Changes** — Keep the screened 27 main references, three gallery photos and 13
  identification guides. Prepare captions on the server to avoid shipping review notes.
- **SEO Impact** — No new searchable image or page URL. Restrict optimized image delivery.
  The 89 previous static file paths are absent from the candidate public directory.
- **Validation** — Verify all 119 file hashes and 238 local image requests, reject an extra
  alias, a modified file and a missing image. Check the 40-row CSV, product and media validators,
  reports, RFQ unit tests, typecheck, lint, build, SEO, links, snippet and performance checks.
  Review four viewport widths and all 13 no-script identification and inquiry routes.
- **Known Issues** — Local candidate only. No approval of exact product photos or usage rights.
  Three draft products stay blocked. Earlier deployments, old PDFs and external caches are
  unchanged. No live inquiry or external write.
- **Reusable Knowledge Added** — Document storage, local link checks and the evidence boundary
  in the image governance guide and the source audit.
- **Next Recommended Action** — Prioritize original switch and spot electrode evidence and
  verify the six pending materials from identifiable drawings or records before publication.

## 2026-12-31 - Illustrate identification views and correct two catalog references

- **Task** — Continue the unbranded-media review from `c6da37f`. Help buyers identify the 13
  items whose legacy images are withheld without inferring product specifications.
- **Files Changed** — Update ProductPhotoGuide, PhotoGuideIcon, ProductDetailTemplate, the
  product adapter, identification and RFQ helpers, topic links, product search and public
  hydration tests. Update the product import CSV, its derived runtime, download and shadow
  files, the catalog audit, readiness report and image governance notes.
- **Data Changed** — Correct the AF-MIG-MS-0032 source note. Page 19 shows a connector.
  Withhold the unsupported material for AF-CON-SE-0040 in both the catalog and public CSV.
  Keep every SKU, URL, draft, compatibility, rights and media status. No external data writes.
- **Visual Changes** — Add 13 original line icons to the illustrated instructions. The
  labeled illustrations accompany buyer tasks only. Keep the 13 old main images withheld.
  Reuse selection questions across the technical prompt, FAQ and contact drafts. Retain
  the wire feeder's dedicated FAQ and include explicit scope questions for two items.
- **SEO Impact** — Keep canonicals and indexability. Align visible FAQ text and schema.
  Direct four pages to guides for their purchasing tasks. No new product image metadata.
- **Validation** — Product, RFQ, technical, image and compatibility checks, typecheck, lint,
  production build, static SEO, snippet, link and performance checks. Inspect the 13 guides,
  compare the public list and confirm that each quote link carries the correct full SKU.
- **Known Issues** — Local candidate only. The 13 icons do not resolve the missing photo
  evidence. All 40 public items still lack an approved exact main image. Three drafts remain
  blocked. No actual inquiry, production change or provider verification.
- **Reusable Knowledge Added** — Record the boundaries for illustrated guidance and
  full-SKU review in `knowledge-base/assets/product-image-governance.md`.
- **Next Recommended Action** — Obtain an authorized existing photo of the standalone
  switch, its mounting and leads, and a matching electrode record with material evidence.

## 2026-12-31 - Screen product references for manufacturer information and logos

- **Task** — Continue the local catalog candidate from `4647daa`. Source reusable neutral
  examples and keep manufacturer information, logos and ambiguous labels out of product displays.
- **Changes** — Extend the image holds, file digest checks and photo guides. Change three
  category examples and use a decorative equipment icon when both equipment photos are withheld.
  Regenerate the media tasks and readiness reports. Add the screening procedure, source audit and
  seven external identification records. Keep the external guide and photos outside the public tree.
- **Evidence** — Review 119 paths with 87 distinct digests. Withhold 13 active main images,
  including both earlier identity conflicts. Keep 27 main and three gallery family references.
  Preserve the original files, product routes, product facts, rights states and draft status.
- **Validation** — The 96-page build, lint, typecheck, RFQ and catalog tests, asset checks,
  performance, links, snippets and SEO checks passed. The built image audit scanned 163 documents.
  All 40 static product pages passed the guide and main image checks. In a separate
  negative test, replacing an image under its original filename failed the digest check as expected.
  Local checks at 320, 390, 768 and 1440 pixels covered menus, inquiry previews and layouts.
  All 13 guide pages retained their inquiry links with JavaScript disabled.
- **Limits** — No public release, live submission or external write. No new exact-product rights
  or identity approval. Existing direct URLs and caches may still serve old media.
- **Next action** — Resolve the six clear replacement cases and inspect the seven ambiguous
  labels against higher-resolution originals. Require a website-use basis and exact identity before
  assigning any new product photo.

## 2026-12-30 - Guide buyers when an existing part image is disputed

- **Task** — Integrate the two identification guides into the local catalog candidate
  `4828de2`. Retain the earlier standalone correction `81d760d` separately for comparison.
- **Files Changed** — ProductPhotoGuide, ProductGallery, ProductVisual, image holds and
  selectors, the built-image audit, browser tests, source audit, task queue and this log.
- **Data Changed** — The switch guide asks for the body, mounting points and wire ends.
  The spot electrode guide asks for the contact face, side profile and holder reference.
  Both accept drawing or model details as alternatives. Keep the conflicting originals
  and their provenance in place. No new photos, technical claims or approvals.
- **SEO Impact** — Exclude guide text from snippets. Check the two withheld paths across
  generated HTML, React payloads and sitemap, including escaped and encoded slashes.
  Preserve product URLs, inquiry links, sitemap entries and search-image rules.
- **Validation** — Built 96 pages. Checked all 40 products, 120 related product placements,
  26 catalog links and 163 documents for withheld paths. The image audit rejected both
  images in each of four controlled URL representations. Verified search, identification
  and RFQ prefill at 320, 390, 768 and 1440 px. Verified both guides and inquiry links
  with JavaScript disabled. No live submission or external write.
- **Browser Regression** — The first run passed 40 list checks, 120 page loads and five
  navigation checks before a 390 px thumbnail was still disabled at network idle. Hold
  scripts until the initial disabled state is observed, then release them and require an
  actual click, pressed state and changed full image URL. The focused rerun passed the
  phone, desktop and script-disabled gallery cases on the same build. A subsequent
  narrow-screen search returned to the finder unexpectedly. The touch test now scrolls
  back to the form before each new query. Eight explicit Change Search journeys at
  320 and 390 px reached the expected parts without changing production interaction code.
- **Known Issues** — Publication remains BLOCKED. The two production pages still used
  the disputed photos during read-only verification. Direct URLs and external caches
  can retain old copies. All 40 active main images still need exact identity and usage
  evidence. No approval for this specific release has been obtained.
- **Reusable Knowledge Added** — The source audit documents why the page 19 connector and
  the photo shared with a plasma nozzle cannot identify the two advertised parts.
- **Next Recommended Action** — Verify existing originals for AF-MIG-MS-0032 and
  AF-CON-SE-0040 against matching labels or drawings and documented public website rights.
  Record reviewer and date, rerun product and release checks and confirm the release target.

## 2026-12-30 - Help buyers compare catalog parts and check their inquiry list

- **Task** — Prepare a local update for the 40 public products across six categories. Retain
  existing routes, distinguish family photos from exact variants and withhold two disputed images.
- **Files Changed** — Updated `data/import/products.csv`, generated product data, the console
  shadow, product and homepage adapters, product templates, category navigation and the RFQ,
  contact and distributor pages. Added `ProductMenuImage`, `RfqProductImage`, server-side preview
  selection and image holds. Shared the copy profiles between the importer and inquiry prompts.
  Updated the generator, evidence audits, tests, reports and media guidance.
- **Data Changed** — Revised 38 descriptions and linked 26 products to 13 pages in the existing
  company PDF. Three source drafts remain unchanged. Corrected process labels for welding wire,
  spot electrodes and stud welding equipment and accessories. Four summary cards now lead with
  the application. The full tables still retain non-applicable thread entries. Reused published
  length references for the three M6 tips, keeping CT0006 separate from the two 15AK references.
  Added selection questions for 33 products without seeding quantities or changing RFQ delivery.
- **Visual Changes** — Added family previews to both menus, mobile category browsing and saved
  or direct inquiries. A stale list item retains its text but loses the preview when the catalog
  identity no longer matches. Buyers can open the full image by selecting the main photo.
- **SEO Impact** — Preserved product URLs, titles, search descriptions and redirects. Refreshed
  product center and product template modification dates. Excluded family photos from product
  search metadata and the sitemap. No new exact-image claims or indexing requests.
- **Validation** — Compared the CSV against base `6c0e6e6` and checked the generated catalog,
  technical facts, compatibility, image register, product search, inquiry templates, production
  build, SEO and performance budgets. Checked all 40 built product pages and tested menus,
  reference lengths, thumbnails, removal and stale entries at 320, 390, 768 and 1440 px.
  Verified the main image state, question prompts and 120 related product placements against
  the catalog. The RFQ browser suite, lint, type checking and secret scan passed. The public
  hydration suite passed 120 page loads, 68 search checks and 40 list checks with no page errors.
- **Known Issues** — Release QA is `BLOCKED`. No active SKU has a verified exact main image with
  approved website rights. The candidate retains 38 main photos as family references. The MIG
  switch image shows a connector and the spot electrode photo duplicates a plasma nozzle.
  No originals, image approvals, compatibility records or publication decisions were changed.
  No production change or live inquiry was made.
- **Reusable Knowledge Added** — `knowledge-base/assets/product-image-governance.md` records
  why each photo was withheld and how to verify its replacement before removing the hold.
- **Next Recommended Action** — Obtain labeled originals and written website-use evidence for
  AF-MIG-MS-0032 and AF-CON-SE-0040 first. Verify the remaining main photos by SKU, then rerun
  media and release checks before requesting publication.

## 2026-12-29 - Align catalog inquiry labels and the GA4 reporting scope

- **Task** — Hand-built multiline RFQ links were excluded from the empty-search click count
  but could still label the form. Use one analytics rule for both steps. Document how to
  distinguish first-page text searches from category browsing and pagination.
- **Files Changed** — lib/analytics-links.ts, app/(public)/rfq/RfqForm.tsx,
  scripts/test-analytics-links.ts, scripts/test-promotion-attribution.ts,
  scripts/test-rfq-form-browser.ts, docs/promotion/distributor-campaign-playbook.md and this log.
- **Data Changed** — Omit the origin label on multiline requirements. Preserve the original
  editable draft, quantity rules, saved list, consent checks and RFQ delivery behavior.
  No GA4 administration, buyer records, product data or DNS changes.
- **SEO Impact** — No changes to URLs, indexing rules, copy, layout, schema or public assets.
- **Prior Release** — [PR #201](https://github.com/18803076512/arcfort-website/pull/201)
  reached [production](https://www.arcfortweld.com/) at `45a9fc8`. The
  [main checks](https://github.com/18803076512/arcfort-website/actions/runs/52424033789)
  passed all 74 steps after retrying an isolated runner port conflict. The live RFQ status
  reported readiness for capture, attachments and buyer confirmation. The browser review
  blocked third-party delivery and live submissions. These results apply to the prior release.
- **Validation** — Reproduced CR, LF and CRLF overcounting on the prior build at 390 and
  1440 px. The candidate passed the same controls, the RFQ browser suite, promotion, RFQ and
  product-search tests, lint, type checking, build, performance budgets, internal links,
  snippet checks and secret scanning. Synthetic catalog checks at 320, 768 and 1440 px
  distinguished first-page searches, combined category queries, browsing and pagination.
- **Known Issues** — A copied single-line link still identifies the entry without proving
  an earlier search. GA4 receipt and current Search Console data remain unverified.
- **Reusable Knowledge Added** — The playbook specifies four event dimensions and restricts
  search mode and page filters to the first step of the closed funnel.
- **Next Recommended Action** — Review this candidate separately. In the intended GA4 property,
  verify the dimensions, consent and DebugView before starting a complete reporting period.

## 2026-12-29 - Measure inquiries started from an unmatched catalog search

- **Task** — Distinguish consented empty-search visits, RFQ link clicks and form outcomes.
  Count different same-length queries separately when the result totals match.
- **Files Changed** — app/(public)/products/page.tsx, components/analytics/ProductCatalogTracker.tsx,
  lib/analytics-links.ts, app/(public)/rfq/RfqForm.tsx, scripts/test-analytics-links.ts,
  scripts/test-promotion-attribution.ts, scripts/test-public-hydration.ts,
  scripts/test-rfq-form-browser.ts, docs/promotion/distributor-campaign-playbook.md,
  README.md and this log.
- **Data Changed** — Add optional fixed event values for catalog origin and displayed hint.
  Preserve existing consent, destinations, lead event and RFQ payload. Send no search text,
  buyer fields or inquiry identifiers to analytics.
- **SEO Impact** — No change to visible copy, product facts, links, indexing or canonical URLs.
- **Validation** — Isolated JavaScript tests exercised consent, equal-length queries, mocked
  link classification, validation, retry and both submit error branches. Full build, type
  checks, lint and Chromium regression runs remain pending on the candidate commit.
- **Known Issues** — Real collection and reporting require separate verification. The analytics
  connector reported a subscription requirement. No current market ranking is established.
- **Reusable Knowledge Added** — The campaign playbook separates search result views, ordered
  funnel steps, repeat attempts and ledger-confirmed sales outcomes.
- **Next Recommended Action** — Verify the candidate in CI, then review custom dimensions and
  DebugView in the intended GA4 property before interpreting the first complete reporting day.

## 2026-12-29 - Keep unmatched catalog requests separate from saved products

- **Task** — Match the catalog panel to a single contact tip and let buyers choose whether
  to include saved products in an inquiry started from an empty search result.
- **Files Changed** — app/(public)/products/page.tsx, app/(public)/rfq/page.tsx,
  app/(public)/rfq/RfqForm.tsx, lib/rfq-qualification.ts, scripts/test-public-hydration.ts,
  scripts/test-rfq-form-browser.ts and this log.
- **Data Changed** — No product, evidence, pricing, storage or email schema changes. The
  search link adds a fixed `from=catalog-search` marker. Saved quantities apply to their
  own lines. A nonempty searched item still needs a separate quantity or order plan.
- **SEO Impact** — Filtered pages retain existing indexing rules. CT0006 links to its own
  specifications. Only CT0004 and CT0005 link to their existing contact tip fit checks.
  The unfiltered catalog keeps its comparison panel.
- **Validation** — Isolated JavaScript checks on the bfbbe2d6 source covered 174 search
  assertions, 40 active product codes, 23 catalog cases and 28 form scenarios. The browser
  suites now cover the panel, opt-in, retry and a changed list in a second tab.
- **Known Issues** — Cloud startup failed during preparation. Build, type checking, lint
  and browser execution still need candidate CI evidence. No live inquiry was sent.
- **Reusable Knowledge Added** — A nonmatching query can be free text without a SKU line.
  Preserve its origin through navigation so a saved SKU cannot satisfy its quantity check.
- **Next Recommended Action** — Run the quality checks on the candidate branch and inspect
  the catalog and RFQ browser results before considering a production release.

## 2026-12-27 - Measure brief links and correct WhatsApp attribution

- **Task** — Distinguish clicks to seven RFQ builders from a first edit and a successful
  inquiry. Recognize the distributor Direct Inquiry anchor and the TIG identification CSV.
  Match WhatsApp by protocol and host so a search for "whatsapp" retains its RFQ destination.
- **Files Changed** — components/AnalyticsTracker.tsx, lib/analytics-links.ts,
  scripts/test-analytics-links.ts, scripts/test-promotion-attribution.ts,
  scripts/test-distributor-rfq-builder.ts, README.md, docs/promotion/distributor-campaign-playbook.md
  and this log.
- **Data Changed** — Add `rfq_builder_link_click` with seven fixed destination values and
  `tig_torch_switch_identification` as an asset key. The click classifier excludes URLs, link
  text and buyer inputs. Consent, submission and lead generation behavior stay unchanged.
- **SEO Impact** — No change to page content, visuals, links, indexing rules or sitemaps.
- **Validation** — Based on the deployed PR #197 tree. Local build, lint, type checking,
  promotion, RFQ, all six builder suites, SEO checks and performance budget passed. Chromium
  and WebKit each tested all 23 builder links on 11 pages at 390 and 1440 px. An isolated
  mock tag verified sanitized settings before startup, a single page view in the command
  queue, consent withdrawal, touch, keyboard, TIG and contact events. No form was submitted.
- **Known Issues** — This local candidate has not been released. Historical reporting cannot
  recover builder clicks that were never tracked. Physical devices and actual collection of
  these new events require separate verification.
- **Reusable Knowledge Added** — The promotion tests cover the classifier, all nine public
  files and the existing startup order. Compare brief clicks, edits and leads separately.
- **Next Recommended Action** — After release, verify the new destinations in GA4 DebugView
  with consent and annotate the first complete reporting day for each new event.

## 2026-12-27 - Prevent the Google tag from issuing an automatic first page view

- **Task** — Enable consent-based GA4 on the production website without recording a second
  page view or sending the original address of an inquiry page.
- **Files Changed** — components/AnalyticsTracker.tsx, lib/analytics-events.ts,
  scripts/test-promotion-attribution.ts and this log. No visual or routing changes.
- **Data Changed** — Before the tag starts, set the sanitized location, origin-only referrer,
  advertising restrictions and disabled automatic page views. Refresh them on navigation.
  Keep the explicit per-stream configuration and the site's manual page view. Measurement
  configuration stays in the production environment. No buyer or catalog data changed.
- **SEO Impact** — No change to content, indexing, structured data, URLs or sitemap.
- **Validation** — Intercepted the public tag's outgoing requests in an isolated Chromium
  session with synthetic input. The previous build attempted two page views, one containing
  a raw test query. The corrected build attempted one sanitized page view and a separate
  consented link event. No analytics requests or form posts left the fixture. The production
  build, promotion tests, RFQ tests and lint passed.
- **Known Issues** — Local interception cannot establish production rollout, GA4 reporting
  or lead attribution. A reporting-side review is still required.
- **Reusable Knowledge Added** — Test the actual tag's outgoing events as well as the
  command queue. The promotion test now checks that global settings precede initialization.
- **Next Recommended Action** — Verify the deployed consent flow and check Realtime in
  the intended GA4 property. Count a successful RFQ only once.

## 2026-12-26 - Match workbook sitemap dates to the reviewed files

- **Task** — Correct four August dates in the sitemap after the substantive worksheet
  changes in db3763c on December 25. Keep the Download Center collection date consistent.
- **Files Changed** — app/sitemap.ts, lib/content/site.ts, lib/content/rfq-workbooks.ts,
  scripts/audit-seo.ts, scripts/test-distributor-rfq-builder.ts and this log.
- **Data Changed** — Record each public workbook path, revision date and SHA-256 digest.
  The XLSX files, product data, inquiry code, page copy and images remain unchanged.
- **SEO Impact** — Only the four XLSX lastmod entries and /downloads move to 2026-12-25.
  The Download Center structured data uses that same date. Retain all 88 routes in order.
- **Validation** — Local build, lint, typecheck, four builder tests, SEO checks, budget and
  secret scan passed. The previous file for each workbook triggered the revision check in
  isolation. Restoring the four current files cleared it. Across 81 static outputs and the
  dynamic RFQ page, only the Download Center structured date changed in the compared fields.
- **Known Issues** — Local only. Indexing changes are unverified. Physical phone and native
  Excel checks for the broader purchasing draft remain open.
- **Reusable Knowledge Added** — The workbook list records dates independently. Review a
  changed digest against the buyer-visible revision before updating the date. The distributor
  test compares the list with all XLSX links in the Download Center.
- **Next Recommended Action** — Check the same test copies on the owner's phone and in Excel
  before release. Confirm the exact candidate, deployment target and rollback point.

## 2026-12-26 - Keep long attachment names readable during RFQ review

- **Task** — Let buyers verify every selected file before sending an inquiry from the RFQ,
  distributor or contact page.
- **Files Changed** — The shared RfqForm, scripts/test-rfq-form-browser.ts, the sales
  knowledge entry on attachment review and this log.
- **Data Changed** — None. Selection, limits, file checks, draft handling, email attachments
  and the API remain unchanged.
- **Visual Changes** — Number files in selection order, wrap long names within their own rows
  and explain that choosing a new set replaces the previous selection.
- **SEO Impact** — Compared 81 shared static HTML outputs and the dynamic RFQ page locally.
  Only the upload instructions changed in initial page text on the three affected routes.
  Checked metadata, structured data and links match the base revision.
- **Validation** — On the local build of db3763c, 20 of 24 four-file selections overflowed
  the attachment area or the viewport. All 96 checks across four selection states passed in
  Chromium and WebKit at 320, 390, 768 and 1440 CSS pixels with the change. Synthetic draft
  fields and selected file bytes stayed intact. The local SEO audit reached 82 of 82 pages
  and passed 40 product paths.
- **Known Issues** — Local checks do not establish physical phone or native Excel behavior,
  hosted acceptance, real delivery, DNS ownership or live analytics. This change is local only.
- **Reusable Knowledge Added** — [Reviewing selected files](../knowledge-base/sales/rfq-delivery-and-qualification.md#reviewing-selected-files)
  explains how to detect clipped names even when there is no document overflow.
- **Next Recommended Action** — Review the same revision in the protected preview on a phone
  with the marked test copies. Verify the final name and replacement behavior without submitting.

## 2026-12-25 - Make machine inquiries and workbook readiness clearer

- **Task** — Give equipment buyers a direct choice between a guided RFQ and an Excel workbook.
  Correct misleading checks in four templates. Keep optional measurement failures isolated from
  the buyer journey. The date uses Beijing time.
- **Files Changed** — The public guide template, WeldingMachineRfqBuilder, the machine prompt
  helper, AnalyticsTracker, AnalyticsConsentSettings, useAnalyticsConsent, the analytics consent
  and event helpers, four existing public XLSX downloads, the machine and promotion tests, a
  consent regression test, the buyer brief decision record and this log.
- **Data Changed** — The workbooks change 64 formulas and four summary labels in total. Preserve
  their 37 validation rules and existing distributor quantity behavior. A machine brief can include
  a stud welding or custom process and a request for individual workstations or an integrated
  line feasibility review. These options record buyer input. They make no supply commitment.
  No changes to catalog data, prices, media, provider settings, sales records or API contracts.
- **Visual Changes** — Prioritize Online RFQ and Excel workbook in the guide navigation, retain
  the comparison link in the guide and explain optional process entry. Report unsaved consent
  preferences when analytics is configured. Leave analytics inactive in the default build.
- **SEO Impact** — All 81 shared static pages retained their checked metadata and structured
  data. Visible changes were confined to the machine guide, the machine category and a file
  size on Downloads. The local audit reached all 82 HTML pages and checked 40 product journeys.
- **Validation** — Build, lint, typecheck, performance budget, formatting, secret scanning,
  RFQ, builder, promotion, SEO, internal link and snippet checks passed. LibreOffice matched
  86 expected results across four templates, including seven reproductions of old behavior.
  Local downloads matched all four files byte for byte. Chromium and WebKit covered both
  phone widths with a saved product, a single-use brief and real local downloads. Keyboard
  focus checks covered 320, 390, 768, 1280 and 1440 CSS pixels. Isolated tag simulations
  verified withdrawal, failed storage and a throwing tag without contacting Google.
- **Known Issues** — A browser blocking both stores can retain a local refusal only for the
  current page. A later visit may require a new decision. Free-form evidence lists, file
  contents, capability and commercial details remain subject to manual review. Physical phone
  and native Excel behavior, live measurement, DNS-based ownership and hosted acceptance
  remain unverified here. No external deployment, real inquiry, sales entry or email.
- **Reusable Knowledge Added** — [Worksheet and brief checks](../knowledge-base/decisions/2026-12-25-buyer-brief-and-workbook-checks.md)
  record the field interpretation, reversible test cases and scope of the indicators.
- **Next Recommended Action** — Check the marked synthetic copies in native Excel and the
  purchase path on a physical phone with the same candidate. Stop before a real submission.
  Review the candidate separately before any hosted update.

## 2026-12-24 - Keep The About Image Notice Clear Of The RFQ Button

- **Task** — The image notice overlapped the company inquiry button by four CSS pixels at
  viewport widths of 320, 390 and 600 pixels.
- **Files changed** — app/(public)/about/page.tsx and this log.
- **Data changed** — None.
- **Visual changes** — Place the caption in normal layout below the calls to action. Reserve
  spacing when text wraps and use the same readable caption size on phones and desktop.
- **SEO impact** — Preserve the existing evidence notice and its data-nosnippet attribute.
- **Known issues** — Browser measurements do not cover every device or text-size preference.
- **Reusable knowledge** — A fixed bottom offset can collide with a wrapped action or caption.
- **Next recommended action** — Check the company hero with enlarged text on a phone.

## 2026-12-24 - Improve Contrast On Dark Purchasing Panels

- **Task** — Correct low-contrast small type and links on dark navy backgrounds.
- **Files changed** — Tailwind theme, guide, about, quality, terms, RFQ and error page templates,
  content navigation, product and recovery components, and this log.
- **Data changed** — None.
- **Visual changes** — Keep the orange action background. Use a lighter orange for dark-panel
  labels, numbered steps and inverse link hover states. Use white text on the two orange recovery
  actions and match the normal RFQ hover treatment.
- **SEO impact** — No change to copy, URLs, structured data or crawling controls.
- **Known issues** — A colour-pair calculation alone does not establish readability over photos.
- **Reusable knowledge** — The existing action orange is suitable behind white text. Use
  text-arc-signal-light for foreground accents on navy only.
- **Next recommended action** — Recheck mobile layout and interactive states in the release preview.

## 2026-12-24 - Align Search Review With The Offline Analysis Tool

- **Task** — Apply the same filter and period checks to the repository and the offline tool.
- **Files changed** — scripts/search-console-markets.ts, scripts/test-search-console-markets.ts,
  docs/seo/search-console-markets.md, package.json and this log.
- **Data changed** — None. The command reads owner-supplied local CSV exports only.
- **Visual changes** — No change to the public website.
- **SEO impact** — Separate the equipment guide from the five commercial pages used for country
  selection. Version the non-brand filter to include Ailesen. Reject clearly incompatible relative
  periods and old non-brand filters.
- **Known issues** — No current ranking can be inferred from test fixtures or DNS tokens. The
  operator still needs to confirm the property, dates and filter direction in Search Console.
- **Reusable knowledge** — The existing search freshness CI step now also runs all 19 market
  tests. The offline guide comparison does not alter the scope of the market shortlist.
- **Next recommended action** — Review two consecutive complete 28-day exports for the five pages.

## 2026-12-24 - Complete RFQ Handoffs And Buyer Confirmation Details

- **Task** — Keep guided RFQs usable when the browser provides getRandomValues without
  randomUUID. Let buyers check the submitted destination and quantity alongside their saved lines.
- **Files changed** — lib/rfq-brief.ts, lib/rfq-idempotency.ts, the public RFQ form,
  scripts/verify-rfq-brief.ts, scripts/test-rfq-form-browser.ts and this log.
- **Data changed** — The handoff reuses the existing secure UUID function. The submission token
  format, single-use reference lifetime, email and storage behavior remain unchanged.
- **Visual changes** — The confirmation uses the submitted snapshot for country and quantity.
  The quantity label identifies machines or systems on the two equipment templates. Long values
  wrap on small screens.
- **SEO impact** — No new URL, public product claim, canonical or metadata change.
- **Known issues** — A browser still needs secure randomness. Device emulation does not certify
  a physical phone, actual receipt, hosted CI or a production release.
- **Reusable knowledge** — The handoff tests check UUID format. Seven browser routes exercise
  the fallback with randomUUID unavailable. Direct product checks verify the final values.
- **Next recommended action** — Check the exact draft build on a phone before publishing.

## 2026-12-23 - Keep Guided Purchasing Briefs Out Of Navigation URLs

- **Task** — Pass a guided brief directly to the RFQ form in the same tab and preserve the
  established catalog and guide links.
- **Files changed** — The RFQ page and form, guide template, six builder components and their
  prompt modules, lib/rfq-brief.ts, six builder test scripts, scripts/verify-rfq-brief.ts,
  scripts/test-rfq-form-browser.ts and this log.
- **Data changed** — The six builders hand off buyer text in memory. The query carries a random
  single-use reference. Pending values expire after two minutes or on receipt. Neither the saved
  catalog list nor the server-side submission and delivery protocols change. The equipment
  destination prefills the country field. Dedicated fields own editable quantities. Builder
  prompts no longer promise that a buyer will provide evidence. Machine analytics distinguish
  the guide from the category via a fixed location value.
- **Visual changes** — Add draft status and recovery messages, a saved-list choice on guided
  requests and a specific unit-count example on the equipment builder.
- **SEO impact** — No new public page, sitemap, product claim, structured data or canonical change.
- **Known issues** — Reload, copying the URL, expiry or a full document navigation cannot recover
  the brief. The form explains how to continue. A missing brief excludes any pre-existing list
  until the buyer explicitly includes it. Empty, truncated or repeated brief references use
  the same recovery state. Legacy incoming product parameters remain supported.
- **Reusable knowledge** — The builder tests cover single-use references, timeout and independent
  pending briefs. The local browser suite checks hydration, transfer, recovery and isolation of
  saved items. Only synthetic data is used.
- **Next recommended action** — Verify a fresh guided brief, a saved list and a copied link on
  a phone. Check the exact candidate in CI before publication. No analytics stream is enabled.

## 2026-12-23 - Review Equipment Counts And Keep Analytics Choices Reachable

- **Task** — Clarify how many systems are requested on the equipment guide and builder paths.
  Keep all optional analytics controls reachable on a short screen.
- **Files changed** — RfqForm, lib/rfq-qualification.ts, scripts/test-rfq-email.ts,
  components/AnalyticsTracker.tsx, app/globals.css and this log.
- **Visual changes** — Show an equipment quantity label and example for the two equipment
  templates. Allow the optional banner to wrap its controls and scroll inside the visible area.
- **Data changed** — No change to the catalog, compatibility evidence, images, metadata, storage
  or provider configuration. The existing readiness calculation separates system counts from
  saved part quantities. No buyer information is used in the test fixtures.
- **SEO impact** — No route, sitemap, canonical link or schema changes.
- **Known issues** — The equipment prompts rely on the guide and builder headings. Free-form
  requests need human review. The isolated analytics check uses a script stub. Actual reporting
  and physical phone behavior remain unverified.
- **Reusable knowledge** — The RFQ tests exercise both equipment entry points and mixed lists,
  including empty or zero part quantities and a saved SKU that cannot identify a machine.
- **Next recommended action** — Confirm both templates on a phone before publishing. Keep
  production analytics off until the owner has a reviewed data stream and consent test.

## 2026-12-22 - Keep Direct Quotes Separate From Unrelated Line Quantities

- **Task** — Correct mixed catalog and saved-list drafts and reject mismatched
  date ranges in the offline market comparison.
- **Files changed** — RFQ form and page, RfqListLink, rfq-qualification, RFQ
  browser and sales email tests, search-console-markets script, guide and tests,
  the [RFQ decision](../knowledge-base/decisions/2026-12-22-rfq-draft-and-saved-items.md)
  and this log.
- **Visual changes** — Show a reversible saved-list choice on catalog inquiries.
  Hide a stale reference after the buyer replaces its identifying text. Keep
  in-page header navigation on the existing draft.
- **Data changed** — No catalog, schema, account, mail delivery or customer data
  changes. Excluded items remain saved after the mocked success response.
- **SEO impact** — Retain public routes, canonicals and indexing controls. The
  local comparison checks explicit filter dates against daily rows, flags
  ambiguous ranges for review and excludes the latest three Pacific dates.
- **Validation** — RFQ unit tests, nine local submission simulations across
  three widths and fourteen synthetic market tests passed. No provider calls.
- **Known issues** — Physical device feedback and fresh search exports remain
  outstanding. No production deployment or inbox test is claimed here.
- **Reusable knowledge added** — The RFQ decision and the date checks in the
  [market guide](seo/search-console-markets.md) describe the evidence boundaries.
- **Next recommended action** — Verify the updated mobile flow before release.

## 2026-12-21 - Improve Distributor And OEM Purchasing With The Existing AF Mark

- **Task** — Prepare an independent local alternative that separates the buying
  improvements from the proposed geometric mark and keeps the existing square AF.
- **Files changed** — Header, BrandLockup, navigation, home, product and guide
  templates, sourcing links, supporting public pages, SEO and RFQ checks, site
  dates, sitemap, offline market analysis and tests, design and evidence notes.
- **Visual changes** — Retain the square AF and orange rule, existing site icon
  and manifest. Add the industrial homepage, clear distributor and OEM entries,
  lighter catalog, three M6 choices and a header responsive to the RFQ count.
  Allow both download labels and order terms to wrap on narrow screens.
- **Data changed** — Update home and catalog modification dates. Retain product
  records, comparison caveats, illustration disclosures and RFQ delivery logic.
  The market tool reads local exports. No real search data was added.
- **SEO impact** — Connect ten commercial and guide paths. Align snippet controls
  with supported HTML. Preserve routes, canonicals, schema types and indexing rules.
- **Validation** — Local build, performance, SEO and catalog audits, lint, types,
  RFQ UI, 11 offline market tests, 56 page-width checks, 36 text-size cases,
  30 touch flows and 60 commercial path checks passed. Screened the static HTML
  for the excluded graphic and verified icon and manifest parity with the base.
- **Known issues** — Physical device review, current market reports and image
  rights remain pending. Local QA cannot prove delivery, indexing or conversion.
- **Reusable knowledge added** — [Mobile purchasing QA](../knowledge-base/decisions/2026-12-21-mobile-purchasing-qa.md),
  [commercial paths](../knowledge-base/seo/commercial-paths-2026-12-21.md)
  and [native CSV workflow](seo/search-console-markets.md).
- **Deployment** — Local alternative on `ebe2f70`. No public release or live test.
- **Next recommended action** — Verify phone navigation and the exact draft SKU
  on a physical device before considering this alternative for publication.

## 2026-12-13 - Make Distributor And OEM Briefs Easier To Start

- **Task** — Bring the first requested input into view after the buyer chooses a guided
  purchasing brief or a direct inquiry on a phone.
- **Files changed** — Distributor and OEM pages and their two brief components, PageSectionNav,
  site dates, sitemap, SEO audit, RFQ browser checks and this log.
- **Visual changes** — Remove the repeated distributor introduction, shorten the OEM hero and
  give both builders a compact readiness display with brighter text. Keep five section links
  available on small screens and preserve their descriptive names for assistive technology.
- **Data changed** — Retain product references, review conditions, files, commercial terms,
  inquiry inputs, readiness logic and the separate handoff to the RFQ form.
- **SEO impact** — Preserve page titles, canonical paths and existing anchors. Update the two
  page dates in schema and sitemap. Keep the unchanged distributor workbook on its own date.
- **Validation** — Check hero actions, section navigation, first controls and direct inquiry
  access at phone and desktop sizes. Exercise delayed and disabled scripts, draft handoff,
  SEO parity, performance, code quality and release checks.
- **Known issues** — A visible form does not establish completed email delivery. Measurements
  use browser emulation. File and product approvals continue through the existing processes.
- **Reusable knowledge added** — Check the first editable control after each jump. A visible
  section heading alone can conceal the amount of scrolling needed to begin.
- **Next recommended action** — Verify these paths on physical buyer devices and compare
  completed, qualified inquiries once consent-aware measurement is available.

## 2026-12-13 - Shorten Category And Download Access

- **Task** — Take buyers straight to the six home categories and put common files first.
- **Files changed** — Home and Downloads pages, HomeHero, ProductSystemCard, DownloadCard,
  PageSectionNav, site dates, sitemap, SEO audit, OEM and RFQ browser checks and this log.
- **Visual changes** — The category link stays on the homepage. Smaller screens have more room
  for the search example and product cards. Each download row shows a file type, build-time size
  and one native download action. Expand Details for usage guidance and evidence notes.
  Reserve scrolling space for keyboard focus around both sticky bars.
- **Data changed** — The same two PDF references and seven working files remain available.
  The general RFQ worksheet leads the working files. Product records, images, technical claims,
  quote processing and document request prompts are unchanged.
- **SEO impact** — Keep canonical routes and file dates. Scope the page dates to Home and
  Downloads and match the collection schema to the visible file order.
- **Validation** — Check the production build, search, section offsets, first-screen actions,
  all nine file links, four document requests, keyboard controls, RFQ, hydration and SEO.
- **Known issues** — Small phones may need to scroll to see a full category or use the RFQ
  files link for the worksheet. Phone emulation cannot establish sales or delivery outcomes.
- **Reusable knowledge added** — Prefer a local jump when a page already lists the same
  categories. Count a download as visible only if the fixed contact bar clears its action.
- **Next recommended action** — Apply the same first-screen and section-target checks to OEM
  and distributor purchasing tasks. Continue the separate original-photo intake per SKU.

## 2026-12-12 - Make Contact Tip Catalog References Easier To Compare

- **Task:** Let buyers identify a catalog entry before looking at its family photo, compare the
  three existing M6 contact tips and reach the correct product inquiry on a phone.
- **Files Changed:** ProductCard, ProductOverview, ProductDetailTemplate, the shared ProductName
  component, the product presentation adapter, RFQ browser regressions and this log.
- **Visual Changes:** Cards lead with a single title and SKU, with full material qualifications
  when displayed and an always-visible list action. The three contact tip pages link to one
  another, show the quote action early and retain their separate fit checks. Product section
  links wrap on small screens and anchor offsets allow for both sticky bars.
- **Data Changed:** None. The display uses existing public titles and references only. CT0006
  remains outside the 15AK review. There are no new technical, compatibility or image approvals.
- **SEO Impact:** Added direct navigation among three existing canonical URLs. Publication,
  metadata, structured data, search indexing rules and image eligibility remain unchanged.
- **Validation:** Check the responsive cards, captions, keyboard navigation, section targets,
  contact tip switching and inquiry drafts alongside the production build and release checks.
- **Known Issues:** The three products still share family imagery. No new email delivery or
  analytics measurement is inferred from navigation tests.
- **Reusable Knowledge Added:** A catalog title can distinguish similar entries before photography
  is available. Keep reference navigation independent of the fit checklist and RFQ evidence.
- **Next Recommended Action:** Review the five CT0004 originals and their website-use basis when
  provided, then assess CT0005 and CT0006 independently.

## 2026-12-11 - Fix The First Public Website Audit Findings

- **Task:** Correct Chinese catalog queries, improve mobile contact and distributor actions, and
  show the referenced catalog product when a buyer starts a direct quote.
- **Files Changed:** Catalog search, finder, product and resource presentation components, selected
  public pages, RFQ presentation, search and browser regressions, and this log.
- **Data Changed:** Search aliases recognize common Chinese purchasing terms against existing
  public product records. Unknown terms stay active as search constraints. Canonical product,
  specification, photo, compatibility and commercial records retain their evidence states.
- **Visual Changes:** The distributor caption follows the buttons in the layout. Contact channels
  appear earlier on phones. Small text uses stronger contrast. Direct product RFQs show a canonical
  model and SKU above the form, with the selected-list state shown when it applies.
- **SEO Impact:** Existing page paths, canonical and indexing policies remain in place. Search
  filters and pagination keep their existing URLs.
- **Validation:** Focused search/RFQ regressions, production build, lint, types, responsive and
  contrast checks, SEO/performance/secrets, and separate PR, main and production read-back.
- **Known Issues:** Exact-product image evidence and current acquisition measurements still need
  their own inputs. This batch verifies inquiry presentation and keeps the existing delivery path.
- **Reusable Knowledge Added:** Keep unrecognized Chinese terms as search constraints, and return an
  empty result for a non-empty query with no supported characters. The direct-request product
  reference and optional multi-product list are separate UI states.
- **Next Recommended Action:** Use exact-product M6 originals to pilot product-card, detail and
  ordering improvements for a single, traceable SKU before extending the treatment.

## 2026-11-27 - Observe Document Reference Refresh At Its Failure Boundary

- **Task:** Continue the unresolved native document-reference refresh investigation with bounded
  passive evidence and controlled counterexamples.
- **Files Changed:** Refresh observer, focused regression and native reference/version diagnostic
  harness, dated decision, technical reproducibility record and this log.
- **Components Changed:** Test-side response/category/navigation metadata and synchronous wait
  snapshots; application components and commands remain unchanged.
- **Data Changed:** No canonical, hosted, product, technical, image-rights, compatibility or sales
  record. Temporary synthetic fixture data is isolated from real products and buyers.
- **Visual Changes:** None to the website or Console UI.
- **SEO Impact:** Public routes, metadata, sitemap and indexing policy are preserved.
- **Validation:** Require observer privacy/bounds/correlation/frozen/late-cleanup tests, actual
  local navigation/MIME probe, source/command non-interference, lint/types/build/performance/secrets,
  independent review and exact PR/main native CI with production/read-only release verification.
- **Known Issues:** The historical stale-row/cancellation cause remains unresolved. Thirty-two
  passing narrow synthetic cases show aborts can coexist with successful rows, without proving
  full native equivalence. DOM lifecycle delivery remains unavailable. A fresh local database
  could not start because image extraction exhausted disk; complete native acceptance uses CI.
- **Reusable Knowledge Added:** Record the network-signature counterexample, frozen reference
  failure boundary, navigation classification and honest instrumentation capability limits.
- **Deployment:** Existing repository/main and official-site maintenance are covered by standing
  authorization. No feature activation, provider/DNS/account change, real RFQ or email occurs.
- **Next Recommended Action:** Use a complete native failure's new evidence to identify the
  failing boundary before choosing a runtime repair; continue real product/measurement intake.

## 2026-11-26 - Count Distributor Trial Quantities On Their Product Rows

- **Task:** Correct a reproduced spreadsheet false-ready state where an orphan quantity could
  conceal a named product's missing trial quantity.
- **Files Changed:** Distributor RFQ XLSX, scoped maintenance/regression scripts, existing
  distributor test, download-maintenance README, dated decision and this log.
- **Components Changed:** The existing workbook's B8 counter pairs product names and numeric
  quantities on the same row; website components and workbook layout are unchanged.
- **Data Changed:** One workbook formula. Preserve all other cells/formulas, ZIP part payloads,
  metadata and public downloads, plus canonical technical/media/compatibility/evidence records.
- **Visual Changes:** Existing `Ready` / `Add quantities` results correctly reflect the entered
  product rows after spreadsheet recalculation; no new layout or public page design.
- **SEO Impact:** Existing public URLs, metadata, sitemap and indexing policies remain intact.
- **Validation:** Require actual native spreadsheet recalculation of synthetic before/after cases,
  archive/content preservation and safe/idempotent maintenance checks, existing distributor/RFQ
  upload tests, applicable build/lint/types/SEO/performance/secrets, independent QA and exact
  PR/main CI, Production and live workbook hash verification before release closure.
- **Known Issues:** This counter retains the existing numeric policy and verifies no product,
  unit, quotation or compatibility fact. Native-engine checks do not establish every Excel/WPS
  client. No RFQ/email is sent; external measurement, original-product and sales inputs remain open.
- **Reusable Knowledge Added:** The dated decision records same-row association, surgical artifact
  maintenance and spreadsheet-engine versus real-buyer evidence boundaries.
- **Deployment:** Existing repository/main and official-site maintenance are covered by standing
  authorization; no account/provider/DNS/hosted-business-data write is included.
- **Next Recommended Action:** Obtain the genuine GA4 stream input and CT0004 exact technical and
  original-image package, and retain actual private sales follow-up evidence.

## 2026-11-26 - Preserve RFQ Attachment Identity And Download Thread Qualifications

- **Task:** Repair colliding/non-identifiable attachment names and two missing public CSV thread
  qualifications in the existing document-to-sales handoff.
- **Files Changed:** Shared attachment helper, RFQ route/email templates, public download helper
  and generator, generated product CSV, existing RFQ/export regressions, dated decision and this log.
- **Components Changed:** Sales and buyer email attachment lists map safe original display names
  to unique indexed transmission names. No public form layout or interaction changes.
- **Data Changed:** Existing private attachment JSON gains an optional safe original-name label;
  no database migration. Only CT0004/CT0005 CSV thread cells append their existing governed public
  note. Canonical product/evidence/media/compatibility records and other downloads remain unchanged.
- **Visual Changes:** Email lists expose the filename mapping; no public website design change.
- **SEO Impact:** Existing URLs, metadata, sitemap, indexing and structured-data rules are preserved.
  No confirmed specification or compatibility claim is created.
- **Validation:** Require synthetic collision/long-name/safety/bytes-order and email-format checks,
  exact CSV/protected-source reconciliation, applicable RFQ/export/domain/SEO checks, build,
  lint/types, browser regressions, performance and secret scan; verify exact PR/main CI and
  Production plus read-only official-site/download health before release closure.
- **Known Issues:** New transmitted names have no fresh provider/inbox observation. Historical
  matching-reference receipt remains separate; this batch sends no RFQ/email. GA4/GSC account
  inputs, DMARC, credential rotation, original product evidence and real sales activity remain open.
- **Reusable Knowledge Added:** The dated attachment-identity decision records naming, mapping,
  privacy and local-versus-inbox evidence boundaries, plus the narrow download-note projection.
- **Deployment:** Standing authorization covers existing repository/main and official-site
  maintenance. No provider, DNS, account, hosted-business-data or messaging write is included.
- **Next Recommended Action:** Obtain the CT0004 exact technical/original-image package or the
  real GA4 stream input, and continue actual owner sales follow-up in the existing private ledger.

## 2026-11-25 - Preserve Product Qualifications And Keep Desktop Menu Links Reachable

- **Task:** Correct missing public catalog/commercial qualifications and a reproduced short-window
  keyboard-navigation failure in existing product entry points.
- **Files Changed:** Product card and desktop menu, public commercial adapter/site copy/product
  projection, affected category/guide/FAQ copy, simple-import/download/PDF generators, two public
  download artifacts, export/hydration regressions, two dated decisions and this log.
- **Components Changed:** Cards retain the public note with a displayed specification; the existing
  desktop menu gains a viewport bound, internal scrolling, overscroll containment and focus padding.
- **Data Changed:** Public projections qualify only the two recognized legacy generic order defaults
  from existing approved company policy. Other/custom values remain verbatim. Canonical product,
  technical, compatibility, media, company-evidence, review/status/date and hosted records remain
  unchanged; no canonical import occurs. The RFQ download template is preserved.
- **Visual Changes:** Existing card qualifications are readable alongside values; short desktop
  windows can reveal every menu link. The distributor PDF wraps its complete policy text in bounds.
- **SEO Impact:** Existing public URLs, canonical, sitemap inventory, indexing and structured-data
  rules remain intact. Visible commercial/FAQ text retains selected-product eligibility and the
  usual post-deposit timing condition; no confirmed SKU or image evidence is created.
- **Validation:** Bind visible official-domain before observations and native keyboard failure to
  the source. Require custom/default/source-policy and CSV/PDF checks, actual responsive card/menu
  and keyboard/scroll/hydration regressions, applicable product/company/technical/SEO gates, build,
  lint/types, performance and secret scan; then exact PR/main CI, Production and live readback.
- **Known Issues:** Public options remain references, order timing remains conditional and all
  source evidence gates remain separate. GA4/GSC account inputs, DMARC, credential rotation, raw
  product originals, real sales records and the unrelated document-refresh cause remain open.
- **Reusable Knowledge Added:** Record exact-default commercial projection, public-note retention
  and short-window menu behavior with explicit source and verification boundaries.
- **Deployment:** Standing authorization covers existing repository/main and official-site
  maintenance. No account/provider/DNS setting, hosted-data or messaging write is included.
- **Next Recommended Action:** Return the exact CT0004 technical/original-image package through the
  existing intake and record actual mailbox checks and sales follow-up in the private ledger.

## 2026-11-25 - Align Generated Sales Actions With The Existing Operating Arrangement

- **Task:** Replace obsolete sales-owner/ledger setup instructions in both generated operating
  reports with use of the existing owner-only ledger and Action Queue.
- **Files Changed:** Goal and acquisition report generators, their generated Markdown reports and
  this log.
- **Components Changed:** No website component; only one action item in each internal report.
- **Data Changed:** No product, media, company, account, inbox, buyer or sales-ledger record. Preserve
  acquisition evidence dates, strict timestamped receipt fields and all readiness counts.
- **Visual Changes:** None to the public website.
- **SEO Impact:** No public route, metadata, canonical, sitemap or indexing-policy change.
- **Validation:** Regenerate both reports and verify deterministic output, matching action wording,
  existing source links, unchanged evidence and unchanged report sections outside the corrected
  action. Run applicable company/report, receipt/freshness, format, lint/type, build, performance and
  secret checks; require exact PR/main CI and deployment readback before release closure.
- **Known Issues:** A ready ledger does not prove actual inbox checks, responses, sales results or
  reliable unattended reminders. Historical receipt times, GA4/GSC account inputs, DMARC and exact
  product/original-image evidence retain their existing states.
- **Reusable Knowledge Added:** No new operating fact or workflow. Both reports now link the
  November 15 sales handoff and retain its UTC-event, Beijing-plan and stale-clock distinctions.
- **Deployment:** Existing repository/main and official-site maintenance remain covered by standing
  authorization; this batch makes no account, provider, hosted-data or messaging change.
- **Next Recommended Action:** Return the first exact CT0004 technical/original-image package
  through the existing intake and use the private ledger for real inquiries and follow-up.

## 2026-11-25 - Replace Inquiry Campaign Metadata As One Arrival Snapshot

- **Task:** Prevent new RFQ campaign context from retaining another arrival's optional labels or
  referrer while preserving the existing any-valid-UTM acceptance rule.
- **Files Changed:** Source attribution helper/tracker, promotion regression, README, privacy copy,
  RFQ setup field definitions, dated snapshot decision and this log.
- **Components Changed:** The tracker delegates pure seven-field selection to the shared helper;
  mount-only triggering and optional storage guards remain unchanged.
- **Data Changed:** No product, evidence, company, buyer, hosted RFQ or sales-ledger records. Future
  accepted arrivals replace all five UTM fields plus their own path/referrer, including empty values.
  Historical and already-saved snapshots are not repaired.
- **Visual Changes:** Clarify the existing privacy paragraph without adding controls or styles.
- **SEO Impact:** No public route, canonical, sitemap, structured-data or indexing-policy change.
- **Validation:** Complete tuple/summary transitions, invalid and content-only cases, referrer
  clearing, input immutability and actual mobile/desktop tracker behavior. Require build, lint/types,
  promotion/RFQ tests, applicable SEO/performance/secret checks and exact PR/main CI, Production and
  official-domain readback. Use synthetic labels and GET-only browser checks, never a real inquiry.
- **Known Issues:** Source labels remain buyer-controlled hints; unattributed does not prove direct
  acquisition. GA4/account evidence, DMARC, current GSC, real product/media evidence and the original
  private document-refresh cause remain separate. No server or historical-record migration occurs.
- **Reusable Knowledge Added:** Define tracked-arrival replacement, explicit unknown fields and
  content-only behavior; reconcile first-page wording with actual accepted-arrival semantics.
- **Deployment:** Standing authorization covers the existing repository/main and official website;
  no analytics/provider/DNS/account setting, hosted-data or messaging action is included.
- **Next Recommended Action:** Refresh the existing technical/original-image intake and current
  owner-controlled measurement inputs before choosing another acquisition or product batch.

## 2026-11-25 - Match Existing Public Model References In Product Search

- **Task:** Restore catalog matches for existing public 15AK/MB15 references that title and
  description-only matching omitted.
- **Files Changed:** Catalog matcher, shared presentation/display import chain, focused search
  regression, dated SEO knowledge record and this log.
- **Components Changed:** The existing Product Center matcher also consumes eligible public
  specification values; no component, control or style is added or removed.
- **Data Changed:** No canonical product, technical, compatibility, image, company or buyer data.
  Existing reference qualifications and CT0006's independent identity remain unchanged.
- **Visual Changes:** Relevant existing products can appear in model-search results. Retain the
  current card, finder, category, clear/history and inquiry-link presentation.
- **SEO Impact:** No public URL, canonical, sitemap, structured-data or indexing-rule change.
  Parameterized search results remain noindex.
- **Validation:** Bind focused failing-before/passing-after reference and exclusion cases, actual
  public-projection counts and 390/1440 native-browser checks to the candidate. Require build,
  lint/types, SEO/internal links, applicable product/technical checks, performance and secret scan;
  verify exact PR/main CI, Production and live search before closure.
- **Known Issues:** Search matches do not confirm compatibility, technical facts, image rights or
  lead delivery. DMARC, actual analytics collection, current native GSC and real product evidence
  remain separate; the unrelated private document-refresh cause remains unknown.
- **Reusable Knowledge Added:** Reuse the public-row visibility boundary for internal search,
  preserve reference wording and keep the plain Node import chain executable.
- **Deployment:** Standing owner authorization covers existing repository/main and official-site
  maintenance. No DNS/provider, analytics-account, hosted-data, real RFQ or email write is included.
- **Next Recommended Action:** Reproduce fresh-campaign attribution with synthetic partial UTM
  arrivals before deciding whether stored campaign fields require an atomic replacement.

## 2026-11-24 - Bound Analytics Referrers Before Stream Activation

- **Task:** Close the source-URL privacy gap before activating an actual GA4 web stream.
- **Files Changed:** Public analytics tracker, shared analytics events, focused attribution
  regression, README activation guidance, the dated SEO knowledge record and this log.
- **Components Changed:** The existing stream configuration and manual page views explicitly use
  the existing HTTP(S)-origin-only referrer sanitizer, including an empty value when unavailable.
- **Data Changed:** No product, company, technical, compatibility, media, buyer or hosted records.
  No GA4 property, measurement ID or production analytics configuration is created or changed.
- **Visual Changes:** None; preserve optional consent, advertising-denied settings and normal
  navigation. Production analytics remain inactive until separately configured and accepted.
- **SEO Impact:** No public URL, canonical, sitemap, structured-data or indexability change.
- **Validation:** Bind synthetic native-browser before/after tag-command evidence and consent
  checks to the exact source, with external traffic blocked; require applicable promotion, build,
  lint/type, performance, secret and SEO checks plus exact CI and production readback.
- **Known Issues:** A local tag stub does not prove Google collection. The actual GA4 stream,
  current GSC, DMARC and real product/media evidence remain independent dependencies. This is
  pre-activation prevention, not an observed production disclosure or a lead-volume claim.
- **Reusable Knowledge Added:** Explicitly bound the referrer separately from the current page
  location, retaining coarse origin attribution and documenting the provider-default boundary.
- **Deployment:** Existing repository/main and official-site maintenance under standing owner
  authorization; no analytics-account, DNS/provider, real RFQ or email action is included.
- **Next Recommended Action:** Verify catalog searches against existing public model-reference
  rows while the owner creates the real analytics stream and supplies exact-product evidence.

## 2026-11-19 - Preserve Document Refresh Timing At Locator Rejection

- **Task:** Close the diagnostic ordering gap in the intermittent private document-upload refresh
  observation before selecting an application repair.
- **Files Changed:** Test-only refresh observer, its focused regression, isolated document-browser
  harness, Console reproducibility knowledge record and this log.
- **Components Changed:** No application component. Retain request-correlated relative callback
  times, locator-wait start, an immutable rejection snapshot and a later diagnostic-end snapshot.
- **Data Changed:** No product, technical, media, company, buyer or hosted Console data. Native
  verification is restricted to fresh disposable local fixtures with mail isolation.
- **Visual Changes:** None. Upload count, application navigation, existing row assertion and
  locator timeout remain unchanged; there is no automatic upload replay or reload.
- **SEO Impact:** No public URL, metadata, canonical, sitemap, structured data or product change.
- **Validation:** Focused deterministic timing/correlation/privacy/cleanup regressions and synthetic
  local HTTP/browser 200-header/abort probes. Bind build, lint/types, performance, secret checks and
  any fresh isolated application acceptance to the exact candidate and recorded process exits.
- **Known Issues:** The underlying refresh cause remains unknown. A passing run does not prove a
  repair; rounded callback times and later database reads cannot establish causation. Account,
  current-search and real-product/source-media gaps remain outside this diagnostic batch.
  Local native setup was blocked by PostgreSQL image extraction exhausting Docker `vfs` disk
  space before database creation; the existing isolated native CI remains the integration gate.
- **Reusable Knowledge Added:** Document observed rejection boundaries separately from subsequent
  asynchronous diagnostics and interpret immutable membership before rounded time comparisons.
- **Deployment:** Existing repository/main and official-site maintenance workflow under standing
  owner authorization; exact CI, deployment and applicable read-only production checks are required.
- **Next Recommended Action:** On a recurrence, compare the rejection and diagnostic-end snapshots
  before investigating response streaming or render application; continue the real CT0004 evidence
  package through its existing stable intake IDs.

## 2026-11-18 - Verify RFQ List Outcomes And Add A Sales Review Window

- **Task:** Make inquiry-list announcements and analytics reflect the persisted selection result,
  and add a bounded 30-day review to the existing private sales workbook.
- **Files Changed:** RFQ selection button and form, existing public-hydration browser regression,
  dated RFQ-list decision, sales review knowledge record, sales playbook and this log.
- **Components Changed:** Confirm readable saved state before reporting add/remove/clear success;
  avoid overwriting an unreadable selection or synchronizing an unverified post-write snapshot.
  Storage failures preserve existing inquiry alternatives.
- **Data Changed:** No product, technical, compatibility, image, company or buyer record. The
  private review derives aggregates from existing ledger/check records; no real source inquiry or
  check row is added. Synthetic verification rows lived only in disposable scratch sheets, now
  removed. Public analytics remain inactive; the owner confirmed its web stream is not yet created.
- **Visual Changes:** Accurate failure guidance in existing status regions; preserve normal
  selection controls and direct RFQ entry. The private review has explicit UTC period inputs,
  current-cohort states and missing-time/action checks.
- **SEO Impact:** No public URL, metadata, canonical, indexability, structured-data or product
  fact change.
- **Validation:** Bind local blocked-storage before/after evidence, normal/denied analytics and
  responsive regression to the exact candidate. Require build, lint/types, applicable RFQ/SEO,
  performance and secret checks; native sales formulas require synthetic scratch-sheet evaluation
  and readback, with original tabs/access preserved. Exact run results remain in private release
  artifacts and the PR.
- **Known Issues:** Missing product/company originals and rights, DMARC, provider-account evidence,
  current native GSC and the actual GA4 stream still need their original sources. Empty sales
  records do not establish zero demand; current won status is not an interval-dated order count.
  Storage failure guidance is not a new persistence or delivery guarantee.
- **Reusable Knowledge Added:** The dated RFQ-list decision binds success to persisted outcomes;
  the sales review record defines interval, duplicate/test exclusion and current-state limits.
- **Deployment:** Use the owner's standing existing repository/main and official-site maintenance
  authorization. Verify exact CI, production commit and live GET-only selection checks before
  reporting publication; no real RFQ, email, DNS, provider or analytics-setting write is included.
- **Next Recommended Action:** Collect the CT0004 technical/original-photo package by stable intake
  ID while the owner records actual inquiry actions and restores the original measurement/account
  evidence.

## 2026-11-17 - Keep Product Center Anchor Headings Below The Header

- **Task:** Repair the production-reproduced clipping of product finder, category and catalog
  headings after buyers follow the existing section links.
- **Files Changed:** `app/(public)/products/page.tsx`, the dated catalog-anchor-offset decision and
  this log.
- **Components Changed:** The three existing product-center sections share the established
  `scroll-mt-24` token; no component or client behavior was added.
- **Data Changed:** None. Product, media, compatibility, company and sales records are unchanged.
- **Visual Changes:** Native anchor destinations leave clearance below the sticky header so their
  complete headings remain readable.
- **SEO Impact:** Preserve URLs, fragments, search parameters, finder identity, metadata,
  canonicals, structured data, internal links and filtered-page noindex rules.
- **Validation:** Retain actual-click production before evidence at 390/1440px and local
  production-build evidence at 360, 390, 768, 1024, 1280 and 1440px for all three links. Check
  settled heading/header geometry, screenshots, overflow and runtime errors, plus build, types,
  lint, SEO/link/image/snippet audits, performance, secrets and scoped formatting. Exact results
  and candidate/release receipts remain in non-public operational artifacts and the PR.
- **Known Issues:** Product/company original-media and operational evidence gaps remain outside
  this layout repair. Local lint excludes old ignored `.tmp/` helpers; clean CI retains the
  standard unchanged lint command. No inquiry, email or provider/DNS write is part of this batch.
- **Reusable Knowledge Added:** The dated decision records the local three-anchor clearance and
  requires measured actual-click verification when the sticky header changes.
- **Deployment:** Prepared for the existing repository/main and `www.arcfortweld.com` maintenance
  workflow under the owner's standing authorization; exact CI and live verification are required
  before reporting production release.
- **Next Recommended Action:** Verify these three buyer jumps on the deployed product center,
  then continue the governed original-product-photo collection.

## 2026-11-17 - Synchronize Product Finder With Applied Filters

- **Task:** Fix a production-reproduced product-search mismatch: clearing filters or using browser
  history changed the catalog/URL but retained the old native search and category values.
- **Files Changed:** The product-center finder instance, existing public-hydration browser
  regression, dated finder-navigation decision and this log.
- **Components Changed:** The native finder resets only when its normalized applied query/category
  pair changes. Same-filter page/fragment changes preserve an unsubmitted draft.
- **Data Changed:** No product, media, company, compatibility or sales record; no search algorithm,
  provider configuration or dependency change.
- **Visual Changes:** Controls display the applied filters after clear/history navigation. No
  layout, image, button or typography redesign.
- **SEO Impact:** Existing URLs, metadata, canonical, JSON-LD and filtered-page noindex rules are
  retained; search and pagination keep their current query/fragment contracts.
- **Validation:** Production before evidence reproduces the mismatch at 390px and 1440px without
  any mutating request. Focused navigation cases check real client transitions, control values,
  result state, browser history and draft preservation; build, types, lint, hydration, search,
  SEO, performance and secret checks are tied to the final candidate and release receipts.
- **Known Issues:** Original product/company media and operational evidence gaps remain outside
  this search-state repair. No real inquiry, email, DNS or provider write is part of the batch.
- **Reusable Knowledge Added:** The dated decision distinguishes applied filters from an
  unsubmitted native draft and preserves the earlier pre-hydration control requirements.
- **Deployment:** Existing repository/main and `www.arcfortweld.com` maintenance under the owner's
  standing authorization; verify exact CI and deployed state before reporting release.
- **Next Recommended Action:** Confirm the same clear/history behavior on the deployed product
  center, then continue the governed original-photo collection already prepared.

## 2026-11-17 - Refine Mobile Product Discovery And RFQ Presentation

- **Task:** Resolve the same-day visual review's layout, image-presentation, page-rhythm and
  primary-action inconsistencies across the homepage, product center, product detail and RFQ.
- **Files Changed:** Public home/product-center/RFQ pages; the home hero and product-system card;
  shared product overview, gallery, visual and product-card components; RFQ form presentation;
  the design system, dated mobile-hierarchy decision and this log.
- **Components Changed:** Responsive product identity/gallery arrangement, compact product-system
  navigation, mobile product-card identity, concise home/RFQ introductions and the shared primary
  RFQ submit/success action styling. No new client dependency or service integration.
- **Data Changed:** No canonical product, technical, compatibility, image, company or sales record;
  no image source pixels, paths, rights or publication states changed.
- **Visual Changes:** Product identity appears before the mobile gallery; category navigation is
  compact before the catalog; consistent contained image frames, shorter introductions and the
  RFQ's earlier form reduce unnecessary scrolling. The industrial palette and existing brand
  identity remain in place.
- **SEO Impact:** Preserve public URLs, metadata, canonicals, sitemap, structured-data contracts,
  useful buyer links and visible evidence boundaries. Homepage copy is consolidated rather than
  replaced by unsupported claims.
- **Validation:** Compare dated production before captures with the built candidate at 360, 390,
  768, 1024, 1280 and 1440 pixels; exercise the existing RFQ unit/browser regressions, build,
  lint/types, SEO, image-evidence, performance and secret checks. Exact command, candidate and
  release results are retained with the PR and non-public release receipts.
- **Known Issues:** Fresh targeted intake/storage reads still found no approved exact-SKU original
  product or real-company replacement photos. Shared framing cannot repair source-image resolution,
  establish identity/rights or turn representative scenes into company evidence. Original-image
  collection remains open under the existing media workflow. DMARC, credential-rotation, GA4 and
  current native search evidence retain their separately documented states. Old ignored local
  `.tmp/` helpers remain outside the source change; clean CI retains standard lint.
- **Reusable Knowledge Added:** The dated mobile product/RFQ hierarchy decision supplements the
  existing product-presentation decision without changing evidence or publication gates.
- **Deployment:** Existing repository/main and `www.arcfortweld.com` maintenance under the owner's
  standing authorization. Verify exact CI, merge and production state before reporting release;
  this batch includes no DNS/provider write or real inquiry/email send.
- **Next Recommended Action:** Collect the original product and real-company photographs with
  source, website-use rights and reviewer/date, then replace them through the governed media intake.

## 2026-11-17 - Carry Product Identification Questions Into RFQ Drafts

- **Task:** Preserve the identification questions needed for five existing MIG parts when a buyer
  moves from a product page to the website RFQ or a direct contact draft.
- **Files Changed:** `lib/content/product-identification-rfq.ts`, the shared product detail
  template, focused unit/browser tests and package test command, the sales playbook, dated
  identification knowledge and this log.
- **Components Changed:** Existing product CTA draft assembly uses one exact-SKU question source;
  robot-torch/wire-feeder buying profiles and generic fallback remain in place.
- **Data Changed:** No canonical product, technical, compatibility or media record. No catalog
  answer is prefilled and no buyer record is created. **Visual Changes:** The existing RFQ textarea
  receives the relevant questions; page layout, controls and labels are retained.
- **SEO Impact:** No public URL, canonical, metadata, structured-data or sitemap change. Existing
  product-context query strings carry the new unanswered questions.
- **Validation:** A read-only production negative control found generic drafts for all five SKUs.
  Focused tests preserve empty quantity/country behavior, CT0006 separation and existing profile
  priority. Local build, typecheck and performance checks passed. Browser and release evidence are
  retained with the exact candidate; external verification sends no real inquiry.
- **Known Issues:** Factory/original-image evidence remains pending. An intake hint or source SKU
  does not approve technical facts or fit. Zero entered sales rows do not prove zero demand.
  DMARC, analytics and native search evidence retain their own unresolved states. Local lint must
  exclude old ignored `.tmp/` helper artifacts; clean CI still runs the unchanged standard lint gate.
- **Reusable Knowledge Added:** The dated record defines part-specific questions, channel limits,
  blank-input behavior and independent product evidence boundaries.
- **Deployment:** Routine existing-site maintenance under the owner's standing repository/main
  and production authorization; actual CI/deployment results will be recorded after verification.
  No provider/DNS/sharing change or real email/RFQ send is part of this batch.
- **Next Recommended Action:** Collect actual CT0004 drawing/measurement and exact-product original
  images with rights and reviewer/date; reconcile them through the existing governed intake.

## 2026-11-14 - Retain Owner-Confirmed Mobile RFQ Receipt

- **Task:** Preserve the owner's completed mobile delivery check for
  `AF-RFQ-20261114-97A2A081`: matching-reference buyer and sales emails, and a sales CSV that
  exists, opens and contains the prepared internal case marker.
- **Files Changed:** New dated owner read-back, sales delivery knowledge, RFQ readiness and
  ecosystem handoff, two report generators and their generated reports, plus this log. No public
  runtime, provider configuration, product data, evidence validator or canonical timing field changes.
- **Evidence Boundary:** These three direct mailbox and attachment checks are owner-confirmed. The buyer mail
  displayed November 14 at 6:21 PM; timezone and click time were explicitly unavailable, and exact
  inspection times were not provided. Raw local time is retained without inventing UTC values.
  Canonical timestamped flags and the previous rejected-attempt record remain unchanged; old cases
  are not resolved by this receipt. No additional submission or fallback email was sent by Codex.
- **Reporting:** Null RFQ flags now describe an incomplete timestamped record and link to the dated
  owner observations through the stable delivery knowledge record. True/false formatting and all
  validation branches remain unchanged. The default action is to recover existing original records
  if available, preserving unknowns and avoiding another send merely to fill timing metadata.
- **Validation:** Owner read-back was checked separately for the two mailboxes and CSV marker.
  Existing RFQ evidence tests, both report generators, focused ESLint, full types, formatting and
  diff checks passed. Clean PR/main CI and exact deployment verification remain release checks.
- **Known Issues:** The complete UTC timeline, direct provider trace, email authentication alignment,
  credential rotation, DMARC, current GSC, GA4 and product evidence remain incomplete. This internal
  test is not a qualified lead, order, sales-response-time measure or continuing delivery guarantee.
- **Deployment:** Local evidence/report candidate at this entry. Standing session authorization
  covers the scoped `18803076512/arcfort-website` PR/main and `www.arcfortweld.com` deployment path.
  No new send, DNS/provider write or weakened evidence gate is part of this batch.
- **Next Recommended Action:** Retain the received test privately and reconcile original timing
  records if available. Use the stable reference, an assigned owner and a recorded next action for
  genuine inquiries; continue sender identity and current measurement work under their own gates.

## 2026-11-14 - Correlate Document Refresh Diagnostics By Request

- **Task:** Correct the observer ambiguity exposed by PR #159 main CI's document-upload timeout.
  Upload HTTP 200 and database state `recorded` were observed, but the table stayed stale; the
  unchanged failed-job rerun passed and the application cause remains unknown.
- **Files Changed:** Test-only refresh observer, no-network regression, document browser harness,
  npm/CI wiring, reusable validation knowledge and this log. Application and public website behavior
  are outside this patch; no production RFQ is sent by these changes.
- **Implementation:** Only request instances started inside the observation window enter active
  counters/samples; earlier matching late events are separate. Header status, completion and failure
  remain distinct. Eight bounded samples contain ordinals, statuses and allowlisted failure
  categories. Component-scoped alerts exclude Next's route announcer, and stop removes all listeners.
- **Validation:** The focused regression reproduces the old mixed-request inference and covers
  same-request 200/failure, completion, unrelated traffic, privacy bounds and cleanup. It passed,
  together with focused ESLint, full type checking, formatting, diff hygiene and independent review.
  Clean PR/main CI must still exercise the native browser/database integration.
- **Known Issues:** This repairs diagnostic attribution only. Neither a finished network request nor
  an unchanged successful rerun proves that React applied fresh data or that the intermittent refresh
  cause is fixed. RFQ dual-mailbox/attachment verification, DMARC, credential rotation, current GSC,
  GA4 and exact-product evidence remain separate gates.
- **Deployment:** Local candidate at this entry. Standing session authorization covers this scoped
  `18803076512/arcfort-website` PR/main and `www.arcfortweld.com` deployment path. It does not cover
  another real RFQ send or provider/account change. The separate owner-mobile RFQ fixture remains
  private, prepared and unsubmitted pending confirmation of that new case.
- **Next Recommended Action:** Complete exact-candidate CI and deployment verification, then use
  any future correlated failure snapshot to select a reproducible repair without test-side reloads
  or a longer timeout. Continue the ordinary-mobile-browser RFQ handoff separately.

## 2026-11-14 - Retain The Controlled RFQ Browser Rejection

- **Task:** Execute the owner's separately approved one-submit internal delivery test and preserve
  its actual result without promoting configuration or a rejected request into delivery evidence.
- **Files Changed:** Dated sales verification record, RFQ readiness and ecosystem handoff,
  canonical acquisition evidence, regenerated acquisition/Goal reports and this log. No runtime,
  protection, provider, DNS, public product or commercial configuration changes are included.
- **Observation:** One browser click and one production POST returned HTTP 403 for a BotID bot
  classification before form parsing or email processing. The final page/server reference is
  `AF-RFQ-20261114-61AA6680`; the dated record retains its different prepared-client reference.
  No retry, fallback send, protection bypass or second live test occurred.
- **Evidence Boundary:** Canonical submission reference/time record the attempt only. Both inbox
  observations, reviewer fields and all three inbox/attachment flags remain null. The existing
  provider-acceptance date and unrelated per-system check dates are not advanced. The November 4
  attempt remains unknown and must not be resent. This automated-session rejection does not prove
  ordinary human buyers are blocked.
- **Validation:** The synthetic fields and CSV passed the existing local validators; direct
  browser/HTTP observations and the early BotID-return/reference sequence were independently
  reviewed. TLS validation stayed enabled and temporary browser CA trust was verified restored.
  Documentation formatting, evidence/report validation, cross-reference and secret checks apply
  to this documentation-only candidate; release results are recorded with its PR.
- **Deployment:** The tested production revision is PR #158 main `2ac7810`. Standing session
  authorization covers this scoped evidence PR/main and `www.arcfortweld.com` deployment path;
  the single real-submit authorization is consumed and does not cover another test or account change.
- **Next Recommended Action:** Arrange a separately approved new test in the owner's ordinary
  browser, keeping BotID intact, then inspect both controlled mailboxes/junk and the sales attachment.
  If the human session is rejected, obtain its exact server reference/time for read-only provider
  review before proposing any protection change.

## 2026-11-13 - Bound Provider Bodies And Preserve Submitted RFQ Summaries

- **Task:** Repair two independently reproduced RFQ defects: the email-provider timer stopped at
  response headers before an unbounded optional-ID body read; pending forms remained editable and
  their success summary could display different contact, product or attachment data from the request.
- **Files Changed:** Provider helper, RFQ route, shared RFQ form, provider/browser regressions,
  delivery knowledge record and this log. Public URLs, product facts and commercial rules are unchanged.
- **Implementation:** One 12-second provider deadline covers headers and optional message-ID reads.
  Observed 2xx acceptance survives malformed/stalled optional bodies with a null ID; pre-header
  timeout remains unconfirmed. The form locks mutable controls during submission and keeps success
  and reference-bearing failure details tied to an in-memory attempt snapshot. Automatic shortlist
  updates retain the attempt reference/warning, and success preserves newer cross-tab shortlist work.
- **Validation:** Independent code/semantics reviews, RFQ constraints/email/provider tests, full
  mocked browser acceptance, production build, full lint/typecheck and performance budgets passed.
  Browser controls cover delayed hydration at mobile/desktop sizes and the new 390px pending,
  cross-tab, success/failure snapshot and same-payload retry cases with zero real RFQ POSTs. Synthetic
  pending/success screenshots under `.tmp/rfq-response-integrity/` were visually reviewed. Final
  formatting, diff and equivalent repository secret checks also passed.
- **Known Issues:** These reproductions do not establish the old no-reference RFQ's cause or prove
  sales/buyer inbox placement or sales attachment receipt. Native GSC, GA4, DMARC, credential
  rotation and exact-product evidence remain separate gates. Intermittent private Console refresh
  timeouts remain unproven and are not repaired by this RFQ batch.
- **Reusable Knowledge Added:** Provider status and optional receipt parsing have distinct meanings;
  a bounded body read must not erase known acceptance. Summary and reconciliation details must
  reflect the submitted snapshot even when a global draft changes elsewhere. Snapshots stay in
  component memory, outside analytics, URLs, logs and persistent storage.
- **Deployment:** Local RFQ candidate at this entry. The user's standing session authorization
  covers this scoped `18803076512/arcfort-website` PR/main and `www.arcfortweld.com` Production path;
  it does not cover a real RFQ send, DNS/provider/account changes or a new paid service.
- **Next Recommended Action:** Run clean PR CI, verify the exact Production deployment and exercise
  the published pending/snapshot flow with synthetic fetch interception and a GET/HEAD-only guard.

## 2026-11-13 - Observe Document Evidence Refresh Failures

- **Task:** Close the missing observation at evidence registration after main CI `43391855523`
  timed out waiting for a new document-evidence checkbox. Its command response succeeded; the
  first job reported 84/84 command requests/responses and zero page errors. An unchanged database
  job rerun passed, so the cause remains unknown.
- **Files Changed:** Document browser acceptance harness and this log. Static rights, scope and
  contradiction checkpoints distinguish form input, command response and review refresh. A small
  shared observer records refresh GET counts and at most eight status codes for reference,
  original-upload and evidence-registration checks.
- **Validation:** Independent review, local formatting, focused ESLint, full TypeScript, diff
  hygiene and equivalent secret checks passed. Clean PR quality and isolated database CI must
  still exercise the real browser and database flow; no local native acceptance result is claimed.
- **Known Issues:** Command acceptance does not prove that the browser parsed the response or
  applied new server data. The new failure-only snapshot reports the fixed success-message and
  checkbox presence, plus bounded database source presence. No application cause or cache defect
  is established by the earlier timeout or passing rerun.
- **Reusable Knowledge Added:** Refresh observations cover the review path as well as the library
  path. Logs retain only an allowlisted evidence kind, booleans, counts and status codes; they omit
  document/source IDs, content, URLs, bytes and account details. Diagnostic errors preserve the
  original failure, and scoped listeners are removed in `finally`.
- **Deployment:** Local test-only candidate at this entry. The user's standing session
  authorization covers the scoped `18803076512/arcfort-website` PR/main and
  `www.arcfortweld.com` Production path. This batch excludes real RFQ sends, another Airtable
  data batch, Search Console requests and DNS/provider changes.
- **Next Recommended Action:** Validate and release the candidate through PR/CI, then use any
  future failure snapshot to choose a reproducible application repair without forced reloads or
  weaker browser assertions.

## 2026-11-13 - Retain Native Indexing Alerts And Airtable Lineage Reconciliation

- **Task:** Preserve the newly reviewed November 9 noindex/404 notification, its missing Google URL
  evidence and the completed six-field private intake reconciliation in the authoritative handoff.
- **Files Changed:** New SEO alert triage record, indexing workflow, ecosystem operating loop,
  Airtable intake documentation and this log. No public runtime, routes, metadata, product facts,
  publication states or generated production-evidence dates changed.
- **Validation:** The current checkpoint is PR #155 merge `9665fa5`; main CI `43383773597` passed
  both jobs and Production `7759491917` succeeded. The read-only website audit passed 88 sitemap
  URLs, 82/82 HTML and 40/40 inquiry paths. An additional four-origin/eight-path check passed 32/32
  redirect chains with expected targets and final 200 responses. Independent document review,
  formatting, cross-references, diff hygiene and equivalent secret scanning passed. This handoff
  does not change executable code or generated reports.
- **Known Issues:** Native notifications contain no affected URLs or crawl dates. Healthy current
  HTTP checks do not close Google's noindex, 404 or redirect-error issues. Native Performance data
  still ends 2026-08-09; mailbox delivery, sender-credential rotation, DMARC, GA4 and strict product
  evidence remain separate unresolved gates.
- **Reusable Knowledge Added:** Exact URL, issue reason, last crawl, validation and canonical data
  must be matched to public, filtered, private, draft or historical intent before a repair decision.
  The host/path sample documents observed redirect behavior without claiming a Google result.
- **External Write:** The user explicitly approved only the two-record/six-field Airtable patch.
  The pre-write values matched and independent read-back at 07:57:52 UTC verified all six new values
  and the other 22 fields unchanged. The restored reviewer/date describe historical local-file
  lineage; rights, exact match and review states remain unconfirmed. Private base/account IDs and
  mail headers, recipients and tracking links are omitted from the repository.
- **Deployment:** Local documentation candidate at this entry. The user's standing session
  authorization covers this same `18803076512/arcfort-website` PR/main and
  `www.arcfortweld.com` Production path. This batch does not include Search Console requests,
  another Airtable data batch, DNS/provider changes or real RFQ sends.
- **Next Recommended Action:** Publish the reviewed handoff, obtain native affected-URL examples
  and repair a reproduced mismatch while retaining deliberate exclusions and evidence gates.

## 2026-11-13 - Observe Document Reference Refresh Failures

- **Task:** Close a diagnostic gap after PR #154's first main database browser job timed out while
  waiting for a registered document reference to appear. Its command POST had succeeded; the cause
  of the subsequent refresh timeout remains unknown.
- **Files Changed:** Document browser acceptance harness and this log. The harness now distinguishes
  first/version registration and reports bounded refresh GET traffic, database row presence and UI
  state only on failure. It preserves the original wait, assertions and acting-browser refresh.
- **Validation:** Independent review, TypeScript, focused ESLint, Prettier, diff hygiene and
  equivalent repository secret scanning passed. The new candidate still requires clean PR quality
  and isolated database CI; no local native database acceptance result is claimed.
- **Known Issues:** PR #154's PR CI `43333616235` passed both jobs; merge `c29108d` deployed as
  Production `7753263193` and passed the read-only production checks. Main CI `43335017225` passed
  quality, then its database job failed at the document list refresh with 78/78 command
  requests/responses, zero request failures and zero page errors. One unchanged database-job rerun
  passed. This does not prove the refresh cause is fixed or shared with earlier media timeouts.
- **Reusable Knowledge Added:** A successful command response does not establish that the acting
  browser applied fresh server data. Capture refresh traffic and database/UI states without logging
  document identifiers, source text, bytes, URLs, account details or credentials.
- **Deployment:** Local test-only candidate at this entry. The user's standing session authorization
  covers this scoped `18803076512/arcfort-website` PR/main and `www.arcfortweld.com` Production path;
  it does not cover real RFQ sends, paid services or external-account changes.
- **Next Recommended Action:** Run clean PR CI, verify the merged deployment and use any future
  bounded failure evidence to choose a reproducible application fix.

## 2026-11-12 - Refresh Post-Release Production Evidence

- **Task:** Record PR #153's verified Production deployment and November 12 read-only health check;
  bring the acquisition and Goal reports forward without refreshing unrelated external evidence.
- **Files Changed:** Dated acquisition production evidence, generated acquisition and Goal reports,
  ecosystem execution plan and this log. Public routes, product data, RFQ behavior, DNS, provider
  and account settings are unchanged.
- **Data / Visual / SEO Impact:** Advanced only the production, RFQ status, public DNS and security
  header check dates to 2026-11-12. The 88-URL sitemap and 82/82 HTML, 40/40 inquiry-path audits
  passed. Historical GSC, IndexNow and provider dates, inbox/attachment states, credential rotation,
  GA4 and product-rights evidence remain unchanged. No visual or public SEO change.
- **Validation:** PR #153 CI `43330481598` passed quality and isolated database jobs. Production
  deployment `7752864129` for `f1165ba` succeeded at 23:48:06 UTC; the post-deployment read-only
  RFQ, sender-domain, SEO and security-header checks passed without an RFQ POST. The main CI run
  `43331737236` passed both quality and isolated database jobs. Acquisition and Goal reports
  regenerated; local build, lint, typecheck, GSC freshness, RFQ inbox evidence, formatting,
  cross-reference, diff and equivalent secret checks passed.
- **Known Issues:** GSC Wizard returned `payment_required` / `subscription_required` and Drive held
  no newer native export. This is an access limitation, not a search or indexing result. Native GSC
  data still ends 2026-08-09; sales/buyer inbox and sales attachment delivery, the old no-reference
  RFQ, DMARC, GA4 and exact-product evidence remain unresolved.
- **Reusable Knowledge Added:** Public crawl and configuration checks have their own review date;
  source systems and human receipt evidence keep their original dates and null states.
- **Deployment:** Local evidence candidate at this entry. The user's standing session authorization
  covers the same `18803076512/arcfort-website` PR/main and `www.arcfortweld.com` Production path;
  no real RFQ, paid subscription or external-account change is authorized.
- **Next Recommended Action:** Validate and publish this dated record, then obtain native GSC,
  mailbox, sender-credential and exact-SKU evidence from their owners.

## 2026-11-12 - Wait For RFQ Attachment Error Focus In Browser Acceptance

- **Task:** PR #153's quality CI rendered the invalid-attachment error and its input association,
  then read the active element before the form's scheduled animation-frame focus could settle.
- **Files Changed:** RFQ browser acceptance test and this log. The live form, validation rules,
  attachment handling, routes and analytics are unchanged.
- **Validation:** The original CI failure showed an empty active-element ID after the error and
  accessibility assertions passed. The test now waits up to five seconds for the existing form to
  focus the attachment input, then retains the explicit focus and zero-real-POST assertions. Local
  production build and full RFQ browser acceptance passed with pinned Chromium; format, lint,
  TypeScript, diff and equivalent secret checks passed. Full PR CI remains required.
- **Known Issues:** One CI observation supports a timing race but does not prove its complete cause.
  The wait will still fail if the form never moves focus; it does not set focus from the test.
- **Reusable Knowledge Added:** A rendered validation message can precede focus scheduled in a
  later animation frame. Browser acceptance should observe both states before asserting focus.
- **Deployment:** Local test-only candidate at this entry. The user's standing session
  authorization covers the same `18803076512/arcfort-website` PR/main and
  `www.arcfortweld.com` Production path; no real RFQ or external-account change is authorized.
- **Next Recommended Action:** Run clean PR CI with the timing wait and compare the prior RFQ focus
  failure separately from the Console media timeout diagnostics.

## 2026-11-12 - Bound Console Media Timeout Diagnostics

- **Task:** Narrow the existing database-backed Console browser failure checkpoint after two
  unchanged CI reruns cleared intermittent media-mapping timeouts. The timeout's cause is unknown.
- **Files Changed:** Working-browser and media-mapping acceptance harnesses and this log. Public
  routes, product data, RFQ, private Console application behavior and provider settings are unchanged.
- **Validation:** Prettier on changed files, full TypeScript typecheck, focused ESLint,
  `git diff --check` and equivalent repository secret scanning passed. The database-backed browser
  acceptance still requires clean isolated CI to exercise these new diagnostics; no local native
  acceptance result is claimed here.
- **Known Issues:** A future timeout may arise at another step. These counters identify whether a
  browser command was sent, answered or failed around the last static checkpoint; they do not prove
  a backend root cause or replace a passing native acceptance run.
- **Reusable Knowledge Added:** The omitted-contradiction, edited-replacement and explicit-reject
  sequence now reports its exact static step. Failed runs report bounded aggregate POST request,
  response and failure counts plus the checkpoint baseline, without command bodies or buyer data.
- **Deployment:** Local test-only candidate at this entry. The user's standing session
  authorization covers the same `18803076512/arcfort-website` PR/main and
  `www.arcfortweld.com` Production path; no real RFQ or external-account change is authorized.
- **Next Recommended Action:** Run clean PR quality and isolated database CI, then compare any new failing checkpoint and command-count delta.

## 2026-11-12 - Mark The August Site Roadmap As Historical

- **Task:** Correct a navigation and planning conflict: the August 2026 site roadmap still called
  itself the next improvement sequence even though Goal Mode and the current ecosystem plan place
  Phase 0 RFQ, sender, GSC and sales evidence first.
- **Files Changed:** Historical site-wide roadmap, README document index and this log.
- **Data / Visual / SEO Impact:** None. Product facts, public pages, routes, metadata, RFQ behavior
  and account settings are unchanged.
- **Validation:** Reviewed the dated roadmap against current Goal priorities and the ecosystem
  execution plan. Documentation formatting, links, hierarchy, diff hygiene and equivalent repository
  secret scanning passed; executable checks are not applicable to this documentation-only change.
- **Known Issues:** The original mailbox delivery, old no-reference RFQ attempt, current GSC, GA4,
  DMARC and exact-product evidence remain separate unresolved gates. Historical roadmap figures
  retain their original August dates and do not become current production measurements.
- **Reusable Knowledge Added:** The roadmap now explicitly directs readers to the current Goal,
  execution plan and dated production evidence before choosing new work.
- **Deployment:** Local documentation candidate at this entry. The user's standing session
  authorization covers the scoped `18803076512/arcfort-website` PR/main and
  `www.arcfortweld.com` Production path; it does not authorize a real RFQ or external-account
  change.
- **Next Recommended Action:** Validate and publish this documentation correction, then improve
  the recurring Console CI timeout diagnostics without weakening the test gate.

## 2026-11-07 - Refresh Production Evidence And Close Buyer-Path Release Records

- **Task:** Record the PR #148–#151 release chain and the 2026-11-07 read-only production checks;
  correct the acquisition report's indexing claim and align its action order with Phase 0 gates.
- **Files Changed:** Production acquisition evidence, regenerated acquisition and Goal reports,
  acquisition report generator, ecosystem execution plan and operating loop, RFQ delivery
  knowledge record and this log. No public runtime, product record, route, DNS, provider or account
  changed in this batch.
- **Data Changed:** Advanced only the checked production review dates to 2026-11-07. Historical GSC,
  provider acceptance and IndexNow dates, null inbox/reference/attachment outcomes, credential
  rotation, GA4 and image-rights states were preserved. The generated GSC-age warning is 90 days.
- **SEO Impact:** No route, canonical, sitemap, robots, metadata or schema change. The acquisition
  report now distinguishes a successful technical crawl audit from unverified Google indexing and
  requires current native GSC evidence before choosing search opportunities.
- **Validation:** PR #148–#150 exact merges, Production deployments and main CI passed. PR #149's
  first isolated Console database job timed out at a known media-mapping checkpoint; one failed-job
  rerun passed without code changes, with root cause unproven. PR #151 merged and deployed; its
  390px live synthetic attachment-error check passed with zero real POST/page errors. Its main CI
  run `42361953092` passed quality and isolated database jobs. The 2026-11-07
  RFQ status, sender DNS, 88-URL sitemap, 82/82 HTML, 40/40 inquiry-path and security-header
  checks passed. Both generated reports were regenerated from the dated evidence.
- **Known Issues:** Sales and buyer inbox placement, the sales attachment and old no-reference RFQ
  outcome remain unverified; no new inquiry was sent. DMARC is absent, GA4 inactive, current GSC
  data unavailable and strict verified SKU/exact-product main-image counts remain zero. Live
  browser assertions did not include actual screen-reader speech testing.
- **Reusable Knowledge Added:** The ecosystem plan ties releases to exact CI/deploy/live evidence;
  both generated reports now put RFQ, sender, GSC and private sales evidence before product
  expansion. The operating loop uses a stable GSC freshness threshold rather than a stale day
  count, and the RFQ record retains the attachment-error accessibility verification limit.
- **Deployment:** Local documentation/report candidate at this entry. No push, PR, merge, deploy,
  DNS/provider write or inquiry submission was performed by this follow-up. The user's standing
  authorization in this session covers the same `18803076512/arcfort-website` PR/main and
  `www.arcfortweld.com` Production path; it does not cover a real RFQ or external-account change.
- **Next Recommended Action:** Validate this exact evidence diff and publish it through its own PR.
  Obtain original mailbox, GSC and product evidence before upgrading their respective states.

## 2026-11-07 - Associate RFQ Attachment Errors With The File Input

- **Task:** Make an invalid RFQ attachment's error available to screen readers at the focused file
  input, while preserving the existing visible error and buyer correction path.
- **Files Changed:** Public RFQ form, its browser regression and this log.
- **Components / Data / Visual Changes:** The file input includes the attachment error ID in
  `aria-describedby` only while that error exists; the error message has a stable matching ID.
  Correcting the selection removes the error association. No layout, product data, RFQ API,
  attachment limits or delivery behavior changed.
- **SEO Impact:** No route, canonical, sitemap, robots, metadata or schema change.
- **Validation:** The new 390px browser assertion failed against the old component because the
  visible error had no ID. After the fix, the full local RFQ browser suite passed, including an
  invalid synthetic file, correction, a synthetic server attachment error, existing hydration and
  failure states, and zero real RFQ POSTs. `npm run test:rfq`, production build, lint, typecheck,
  performance budget, Prettier, exact-diff check and the 776-file secret-pattern scan passed.
- **Known Issues:** Hosted CI and Production behavior for this candidate remain unverified. Sales
  and buyer inbox placement and sales attachment are still unverified; the old no-reference RFQ
  attempt remains unknown. DMARC, GA4, current GSC and exact-product evidence gaps are unchanged.
- **Reusable Knowledge Added:** The focused browser regression preserves client and server error
  association, and verifies that clearing the error restores the help-only description.
- **Deployment:** Local candidate at this entry. No push, PR, merge, deployment, account write or
  real inquiry submission had yet occurred. The user's standing session authorization covers this
  scoped `18803076512/arcfort-website` PR/main and `www.arcfortweld.com` Production path; it does
  not authorize a real RFQ, account, DNS or paid service change.
- **Next Recommended Action:** Review the exact diff, then run PR CI and read-only Production RFQ
  accessibility checks after the applicable release decision.

## 2026-11-06 - Align Generated Goal Actions With Ecosystem Phase Gates

- **Task:** Correct the generated Goal report's highest-value action order, which had put hosted
  Console preparation ahead of RFQ delivery evidence, sender identity, current native search data
  and a private sales handoff.
- **Files Changed:** `scripts/report-goal-progress.ts`, regenerated `docs/goal-progress-report.md`
  and this log. No application component, public route, product record or external account changed.
- **Data Changed:** None. The report still records 43 structured products, zero strict verified SKUs,
  unverified sales and buyer inbox placement and attachment, and the historical GSC export ending
  2026-08-09. The earlier RFQ attempt without a reference remains unresolved.
- **SEO Impact:** No route, canonical, sitemap, robots, metadata or schema change. Native current
  GSC export and exact redirect-error examples remain needed before an indexing decision.
- **Validation:** Regenerated the Goal report from the governed inputs; RFQ inbox and GSC freshness
  tests, lint and full TypeScript checking passed. Formatting, relative links, generated-output
  repeatability, exact-diff hygiene and a 776-file secret-pattern scan passed. The generator retained
  its five existing non-blocking product/company-media evidence warnings.
- **Known Issues:** Before any new real RFQ test, the earlier no-reference attempt needs a recorded
  handling decision even if its outcome remains unknown; new sending then requires separate
  authorization and both-inbox review access. Provider credential rotation, DMARC, GA4, 15AK facts
  and exact-product media remain external evidence or account gates. The report's action list is a
  plan, not a claim that any pending handoff has occurred.
- **Reusable Knowledge Added:** The generated action order now follows the dated ecosystem plan:
  Phase 0 source evidence and sales ownership, Phase 1 real-product and measurement proof, then
  separately gated hosted Console adoption, preserving failed fixtures, adopted records and audit
  history during any future migration. No new knowledge-base decision was needed.
- **Deployment:** Local candidate at this entry. No push, PR, merge, Production deployment,
  DNS/provider write or inquiry submission had yet occurred. The user's standing session
  authorization covers this scoped `18803076512/arcfort-website` PR/main and
  `www.arcfortweld.com` Production path; it does not authorize a real RFQ, account, DNS or paid
  service change.
- **Next Recommended Action:** Finish local release QA and carry this exact generated report through
  a separate PR after the current documentation release, then pursue available source-evidence
  handoffs without manufacturing a green state.

## 2026-11-06 - Find Exact Product SKUs Without Separators

- **Task:** Restore catalog lookup when a buyer enters an exact ArcFort SKU without its separators,
  such as `AFMIGCT0005` for `AF-MIG-CT-0005`.
- **Files Changed:** Product catalog search scoring, its focused regression and this log.
- **Components / Data / Visual Changes:** An exact normalized SKU can pass the initial term filter
  and receive the existing exact-SKU score. Other searches retain their term filter and ordering.
  No product record, technical fact, fitment, media, visible layout or visual style changed.
- **SEO Impact:** No route, canonical, sitemap, robots, metadata or schema change. The dynamic
  `/products?q=...` results now return the existing product for an exact compact SKU.
- **Validation:** The new compact-SKU assertion failed on the old implementation and passed after
  the scoped fix. The focused test covers hyphenated, compact and spaced exact SKU forms plus a
  near miss. Production build, lint, typecheck, performance budget, Prettier, diff hygiene and a
  776-file secret-pattern scan passed. Read-only local built-page GETs returned the expected
  product for both exact SKU forms and no match for the near miss, without sending an inquiry.
- **Known Issues:** Hosted CI and Production behavior for this candidate are pending. Existing
  sales/buyer inbox and attachment, DMARC, GA4, current GSC and exact-product evidence gaps remain
  unchanged.
- **Reusable Knowledge Added:** None; the exact SKU behavior is covered by the focused regression.
- **Deployment:** Local candidate only. No push, PR, merge, Production deployment or RFQ submission
  was performed in this batch.
- **Next Recommended Action:** Publish the scoped candidate through PR CI after the independent
  release-evidence PR, then verify the live catalog's exact and near-miss queries read-only.

## 2026-11-06 - Verify Public Hydration Release And Correct Current Operating State

- **Task:** Close PR #147's release evidence, correct the Goal document's stale current phase and
  release status, and distinguish the six-hour health cron setting from actual execution frequency.
- **Files Changed:** Goal, ecosystem plan and operating loop, launch and search runbooks, the public
  native-controls decision and this log. No runtime, product data, media, RFQ API or account setting
  changed in this follow-up.
- **SEO Impact:** No route, canonical, sitemap, robots, metadata or schema change. Current Google
  indexing and search performance remain unknown; the latest native GSC export ends 2026-08-09.
- **Validation:** PR #147 corrected-head CI `42202570362` and main CI `42204003126` passed quality
  and isolated database jobs. Merge `bd2257fbe0b54cea6e0d58cd960f18f5c1903b66` reached
  Production deployment `7598068717` successfully on 2026-11-06 10:38:04 UTC. Live 390px and
  1440px slow-script navigation/gallery cases passed 4/4; no-script link passed, with zero POST and
  page errors. Post-deployment RFQ, DNS, 88-URL sitemap, 82/82 HTML, 40/40 product inquiry-path
  and security-header checks passed. Scheduled health run `42279216498` passed on that merge.
  The first CI run's image-label audit failure was corrected; its separate Console browser timeout
  did not recur, but its original cause remains unproven.
- **Known Issues:** Sales/buyer inbox placement and sales attachment remain unverified, as does the
  earlier no-reference RFQ attempt. DMARC is absent, GA4 inactive, current GSC data unavailable,
  and zero exact-product main images meet rights and identity gates. The health workflow is set to
  run every six hours, but actual GitHub scheduled runs may be delayed or skipped.
- **Reusable Knowledge Added:** The decision now ties the buyer interaction fix to exact CI,
  deployment and live evidence. The Goal and runbooks point to current gates and preserve dated
  historical checkpoints without treating them as present release blockers.
- **Deployment:** This documentation-only follow-up is a local candidate pending its own PR, CI,
  merge and Production verification. It does not send an inquiry or modify DNS, provider, GA4 or
  product facts. The user's standing session authorization covers this same scoped GitHub PR/main
  and `www.arcfortweld.com` Production path; it does not cover external-account changes or a real
  inquiry submission.
- **Next Recommended Action:** Complete this documentation release. Then address the next bounded
  buyer-path issue while owner-side mailbox, GSC and product evidence remain correctly unverified.

## 2026-11-06 - Preserve Public Navigation And Gallery Controls Through Hydration

- **Task:** Repair two read-only production reproductions where an opened header menu closed during
  initial hydration and an early product thumbnail click was silently lost.
- **Files Changed:** Shared `AutoClosingDetails`, product gallery viewer, public hydration browser
  regression, a dated decision record and this log.
- **Components / Data / Visual Changes:** Native Menu/Products details remain open across the first
  client mount and close on a real pathname change. Gallery thumbnails show a disabled preparation
  state until their click handler is ready, while the initial product image and direct full-image
  link remain available. No product data, image identity, rights, RFQ API or account changed.
- **SEO Impact:** No route, canonical, sitemap, robots, metadata or schema change.
- **Validation:** The unmodified production site lost the menu state and thumbnail selection at
  390px and 1440px under delayed first-party scripts, with no POST or page error. The candidate
  passes production build, lint, typecheck, performance budget and the 776-file secret-pattern scan.
  The expanded public hydration regression passed 120/120 page loads, 3/3 native navigation checks
  and 3/3 gallery checks with zero browser errors or refused requests. Local 390px and 1440px visual
  review found no horizontal overflow; the mobile menu and selected gallery image rendered as
  intended. Formatting and exact-diff hygiene passed. PR #147's first CI run `42201042447`
  caught three reference-gallery images whose disclosure had been hidden by the temporary loading
  label. The candidate now preserves each image's evidence label while disabled; the rebuilt
  `seo:images` audit passed 43/43 public legacy-reference disclosures. The same CI run's isolated
  Console media-mapping browser step timed out; its cause remains unproven and requires a new run.
- **Known Issues:** Final sales/buyer inbox receipts and attachment remain unverified. DMARC is
  absent; GA4 is inactive; current GSC data and exact-SKU product/image evidence are unavailable.
  These do not become confirmed through UI testing. The initial Console CI timeout is not evidence
  of a production Console defect or of a successful database gate.
- **Reusable Knowledge Added:** The dated native-controls decision explains why native details
  should survive the first client mount and why JavaScript-only buttons must wait for hydration.
- **Deployment:** Local candidate only at this entry. No new RFQ, DNS/provider write, push, PR,
  merge or production deployment was performed. The user's standing authorization in this session
  covers the same `18803076512/arcfort-website` GitHub PR/main and `www.arcfortweld.com`
  Production release path for this scoped UI batch. It does not cover DNS/provider/paid-service
  changes or a real inquiry submission; this is the scoped override to `AGENTS.md` per-batch
  authorization wording.
- **Next Recommended Action:** Run the exact-diff release gate, then publish through PR CI and verify
  the live buyer paths without submitting an inquiry.

## 2026-11-06 - Verify Buyer Path Releases And Refresh Production Evidence

- **Task:** Close the public RFQ list and six guided-builder release loop against exact deployment,
  read-only browser behavior and dated production evidence.
- **Files Changed:** Production acquisition evidence, regenerated acquisition and Goal reports,
  ecosystem execution plan, RFQ delivery knowledge record and this log. This follow-up changes no
  runtime component, product fact or external account setting.
- **Data Changed:** Advanced only the checked production review dates to 2026-11-06. Existing RFQ
  inbox/reference/attachment states, provider acceptance date, GSC export, GA4, credential rotation
  and image-rights states remain unchanged.
- **SEO Impact:** No published route, canonical, sitemap or robots change. The read-only audit still
  found 88 sitemap URLs, 82/82 reachable HTML pages and 40/40 product inquiry paths.
- **Validation:** PR #144 main push quality run `42133732590` and Production deployment `7588583444`
  succeeded at merge `e6d7d3c4`; 3/3 read-only live product-list checks passed with zero POSTs.
  PR #145 quality and database jobs passed in `42164962572`; Production deployment `7592824983`
  succeeded at merge `eebccd4`; main push quality and database jobs both passed in `42166058008`.
  Six guided builders passed 6/6 delayed-script live checks at 390px,
  including draft handoff; a no-script direct-form fallback passed. The post-deploy RFQ status,
  sender DNS, SEO and security-header audits passed. RFQ inbox and GSC freshness validators and both
  report generators passed.
- **Known Issues:** The earlier no-reference RFQ attempt, both mailbox receipts and sales attachment
  are unverified. DMARC is absent; GA4 remains inactive; native current GSC data, Resend credential
  rotation and exact-product source and image-rights evidence are pending.
- **Reusable Knowledge Added:** The RFQ record distinguishes confirmed live draft handoff from
  provider acceptance and mailbox delivery. The plan records exact release evidence and remaining
  owner-supplied gates.
- **Deployment:** This evidence follow-up is a local documentation candidate. The runtime repairs
  are already live at `www.arcfortweld.com` on the exact merges above. No inquiry was sent.
- **Next Recommended Action:** Complete main CI and this evidence PR, then obtain one same-reference
  sales/buyer inbox plus attachment check with controlled account access; retain the old attempt as
  unknown until a provider log or matching reference becomes available.

## 2026-11-06 - Preserve Guided RFQ Inputs Through Hydration

- **Task:** Repair a read-only production reproduction in which early input on all six guided RFQ
  builders remained visible briefly but did not reach the direct RFQ draft after Continue.
- **Files Changed:** The shared builder hydration guard; distributor, OEM, MIG/MAG, TIG, plasma and
  welding-machine builders; focused RFQ browser regression; RFQ delivery knowledge record; this log.
- **Components / Data / Visual Changes:** Each builder now shows a persistent readiness row and
  disables its inputs and Continue button until the client is ready. A direct RFQ link remains
  available during loading and without scripts. No product facts, buyer data, API, DNS or provider
  settings changed.
- **SEO Impact:** No route, canonical, sitemap, robots or schema change. The readiness row appears
  in server-rendered HTML.
- **Validation:** Before the fix, delayed-script production checks reproduced missing draft values
  on 6/6 builders without a POST. After the fix, local delayed-script browser regressions passed
  on all six at 390px, including draft handoff, with a no-script fallback check and zero POSTs.
  Six builder domain test suites, shared RFQ tests, lint, typecheck, production build and performance
  budget passed. Visual geometry review at 360, 390, 768, 1024, 1280 and 1440px found no horizontal
  overflow or page errors on representative distributor and MIG pages. Public hydration stress
  passed 120/120 loads with zero page errors or refused requests. The 775-file secret scan,
  formatting and diff hygiene passed. Hosted CI remains to be recorded with the release candidate.
- **Known Issues:** The prior no-reference inquiry and same-reference sales/buyer mailbox receipts
  remain unverified. DMARC, GA4, current GSC and exact-product source evidence remain separate gaps.
  The browser fix does not establish email provider acceptance or inbox delivery.
- **Reusable Knowledge Added:** The RFQ delivery record now distinguishes guided draft handoff from
  final inquiry submission and records the direct-form fallback.
- **Deployment:** Local candidate only at this entry; no new inquiry or provider change was sent.
  The preceding product-list fix, PR #144 merge `e6d7d3c4`, has successful Production deployment
  `7588583444` and passed 3/3 read-only live product selection checks with zero POSTs.
- **Next Recommended Action:** Complete public hydration and secret checks, then release this exact
  six-builder candidate through PR CI and verify the live readiness and draft handoff without
  submitting an inquiry.

## 2026-11-05 - Verify PR #142 Production Release

- **Task:** Record the completed RFQ and Console stability release against exact CI, deployment and
  read-only production evidence.
- **Files Changed:** This log, the dated ecosystem execution plan and the RFQ delivery knowledge
  record. This follow-up changes no runtime component, product fact or account setting.
- **Validation:** PR #142 quality and native Product Intelligence database jobs both passed in run
  `42044103817` at candidate `6be02268`. Main push run `42045882226` passed both jobs again at
  merge `be1be209`, including the previously intermittent browser workflow. GitHub Production
  deployment `7576381248` succeeded for that exact merge. The post-deploy read-only health check
  passed RFQ configuration, sender DNS, 88 sitemap URLs, 82/82 HTML pages, 40/40 product inquiry
  paths and security headers. With styles and fonts ready, production RFQ, Contact and Distributor
  Supply passed 6/6 delayed-script checks at 390px and 1440px: fields disabled until hydration,
  direct fallback links, retained synthetic input, stable form and scroll positions, no page errors
  or horizontal overflow, and zero POSTs.
- **Known Issues:** The earlier no-reference inquiry, same-reference sales and buyer inbox receipts
  and sales attachment remain unverified. DMARC is missing, GA4 inactive, current native GSC evidence
  unavailable, and the intermittent document-refresh cause is still unproven; green CI runs do not
  establish its root cause or inbox delivery.
- **Reusable Knowledge Added:** The RFQ delivery record separates verified production form readiness
  from provider acceptance, mailbox placement and attachment receipt.
- **Deployment:** PR #142 code is live at `www.arcfortweld.com` on merge `be1be209`. This
  follow-up records evidence only; it sends no inquiry and makes no DNS or provider change.
- **Next Recommended Action:** Reconcile the old attempt with provider logs when available, then
  separately verify one controlled RFQ reference in both mailboxes and its sales attachment. Collect
  current GSC and exact 15AK evidence without inferring missing results.

## 2026-11-05 - Assemble RFQ And Console Stability Candidate

- **Task:** Respond to the live RFQ input-loss reproduction and the two distinct PR #141 main CI
  database-browser failures with one reviewable release candidate.
- **Files Changed:** Combined RFQ and packaging hydration guards, focused browser regressions,
  bounded document-refresh and packaging-checkbox CI diagnostics, the dated ecosystem execution
  plan and this log. The exact diff is on `codex/ecosystem-hydration-stability-20261105`.
- **Components / Data / Visual Changes:** RFQ fields and private packaging editor controls wait for
  client hydration. The RFQ status panel stays in place to prevent scroll movement and keeps direct
  contact links available. No product facts, buyer data, external account or database changed.
- **SEO Impact:** No route, canonical, sitemap, robots, schema or product publication change.
- **Validation:** Combined production build, lint, typecheck, RFQ unit and browser tests, synthetic
  packaging command/read tests and two packaging browser suites, document library tests, SEO audit
  and performance budget passed locally. The RFQ subcandidate also passed 120 public hydration loads
  with zero page errors. The existing native Auth/database CI has not run on this candidate.
- **Known Issues:** PR #141 main CI remains failed at different document-refresh and packaging
  checkpoints. The new diagnostics preserve the failing assertion and can distinguish database,
  browser refresh and form state on recurrence; they do not fix the document refresh. The earlier
  real RFQ attempt, both mailbox receipts, DMARC, GA4 and current GSC evidence remain unknown.
- **Reusable Knowledge Added:** The execution plan records the new operational state without
  treating a 200 upload response or a green rerun as proof of complete workflow delivery.
- **Deployment:** Local candidate only. No push, PR, merge, production deployment, real RFQ, DNS
  or provider write was performed.
- **Next Recommended Action:** Obtain exact batch and destination authorization, run PR quality and
  native database CI, resolve any reproduced failure, then merge and perform read-only production
  RFQ and site health checks. Keep inbox and attachment evidence unconfirmed until inspected.

## 2026-11-05 - Prevent RFQ Input Loss Before Hydration

- **Task:** Fix the confirmed loss of RFQ fields typed immediately after the server-rendered page
  appears but before the client form is ready.
- **Files Changed:** Shared RFQ form, RFQ browser regression, public hydration test launcher, RFQ
  delivery knowledge record and this log.
- **Components / Data / Visual Changes:** The shared RFQ form on RFQ, Contact and Distributor Supply
  pages now starts with disabled controls and a visible, accessible preparation notice. Controls
  become available after hydration; the status panel remains in place to keep the form position
  stable. It provides base email and WhatsApp fallback links, including when scripts fail to load.
  No product, commercial or buyer data changed.
- **SEO Impact:** No route, canonical, sitemap, robots, schema or indexable content change. The
  readiness notice and disabled fieldset are rendered in initial HTML.
- **Validation:** The unmodified build lost the first three synthetic fields after delayed module
  hydration in 6/6 local and 2/2 production read-only trials at 390px; no RFQ POST occurred. The
  new browser regression failed on the unmodified build, then passed on the repaired build at
  390px and 1440px with delayed modules, no-script fallback, stable visible form position and zero
  real POST. Independent six-width browser review measured zero form displacement and CLS at
  390px and 1440px after scrolling to the form. The existing RFQ
  UI scenarios, RFQ unit tests, 120-load public hydration stress, production build, lint, typecheck,
  SEO audit and performance budget passed locally. The secret scanner's Git child process hit a
  sandbox `EPERM`; the same scanner passed against a shell-provided list of 772 repository text files.
- **Known Issues:** Production remains on the old form until separately authorized release. The
  previously stalled inquiry and both mailbox receipts remain unverified. DMARC, GA4, current GSC
  and exact-product technical/media evidence remain separate open items.
- **Reusable Knowledge Added:** The RFQ delivery record distinguishes pre-hydration readiness from
  submission and documents the read-only reproduction and fallback behavior.
- **Deployment:** Local isolated candidate only. No push, merge, deployment, DNS/provider change,
  real RFQ or external write was performed.
- **Next Recommended Action:** Review the exact candidate in CI and obtain batch-specific release
  authorization before production deployment. Then verify the readiness state and form input
  retention in a read-only browser without submitting an inquiry.

## 2026-11-05 - Guard Packaging Editor Until Hydration

- **Task:** Prevent pre-hydration edits in the private PackagingWorkbench while preserving server
  rendering and native Console navigation.
- **Files Changed:** `components/console/PackagingWorkbench.tsx`, dedicated hydration browser test,
  packaging browser fixture readiness wait, fixture README, `package.json`, decision record and this
  log.
- **Components Changed:** PackagingWorkbench and SourceEntry readiness behavior. **Data Changed:**
  None. **Visual Changes:** Brief accessible loading status and disabled editor controls until the
  component hydrates. **SEO Impact:** None; private Console routes and public metadata are unchanged.
- **Validation:** Synthetic browser negative control confirmed the old SSR edit window with four
  Console scripts delayed. The guarded positive control confirmed disabled SSR controls, editable
  retained values after hydration, native navigation without JavaScript and zero external/business
  mutation requests. Standard packaging UI suite passed 14 groups across six widths. Lint,
  typecheck, production build and performance budget passed. The normal secret scanner could not
  spawn `git` in this sandbox; a shell inventory and the same patterns scanned 774 repository text
  files with zero findings.
- **Known Issues:** Native Auth/database acceptance and production behavior were not retested. This
  change does not resolve the separate post-upload document refresh timeout.
- **Reusable Knowledge Added:** The dated component-local hydration decision and regression runner.
- **Deployment:** None; no push, migration, production data or provider change.
- **Next Recommended Action:** Re-run isolated native packaging acceptance once the concurrent CI
  diagnostics are integrated, then review the candidate for an authorized release.

## 2026-11-04 - Gate RFQ Inbox Evidence And Repair Delivery Handoff

- **Task:** Continue the verified-source-to-sales operating loop after the prior production release.
  Prevent a bare mailbox boolean from becoming a confirmed delivery claim, correct stale RFQ and
  DMARC instructions, and recheck available 15AK/CT0006 source material.
- **Files Changed:** `docs/operations/acquisition-production-evidence.json`,
  `scripts/rfq-inbox-evidence.ts`, its focused test, both report generators and generated reports;
  the email-domain audit/policy/test and live RFQ check; `package.json`, the CI quality workflow,
  RFQ delivery/readiness runbooks, the ecosystem review, Airtable intake record, RFQ sales knowledge
  record and this log.
- **Components / Data / Visual Changes:** No public component or layout changed. The evidence JSON
  gained blank, non-PII submission, per-mailbox, sales-attachment and review fields; all three
  outcomes remain null. No technical fact, image right, SKU relationship, product page or company
  claim advanced.
- **SEO Impact:** No public URL, metadata, canonical, sitemap, robots or indexing change. The
  acquisition report now names `goal:report` in its regeneration workflow and correctly distinguishes
  an initial DMARC `p=none` policy from aggregate reporting that needs a controlled `rua` address.
  Report readiness labels now describe configuration, and future inbox confirmations show check
  dates.
- **Validation:** RFQ inbox negative controls, RFQ constraints/email/timeouts, Search Console
  freshness, sender-domain and bounded live-audit tests passed. Both reports generated with the
  existing unknown inbox states. Lint, TypeScript, production build and secret scan passed. The
  2026-11-04 read-only production health run passed: RFQ configuration, 88 sitemap URLs, 82/82
  reachable HTML pages, 40/40 product inquiry paths and security headers. DKIM, SPF and MAIL FROM MX
  were present; DMARC remained missing, GA4 inactive and Search Console HTML verification absent.
  The first DNS audit without the environment proxy could not reach either public resolver and
  correctly failed closed; the proxy-backed audit passed. Existing `p=none` records without `rua`
  now warn about absent aggregate reporting. Prettier, performance budget and `git diff --check`
  passed. No real RFQ, email or DNS write occurred.
- **Known Issues:** Sales and buyer inbox receipt and attachment arrival remain unverified. DMARC,
  Resend credential-rotation confirmation, GA4, current native GSC evidence and exact-product
  technical/media rights remain open. Connected Drive and Dropbox searches found no new matching
  original; the Airtable 15AK intake remains unapproved. Search absence does not prove no offline
  original exists.
- **Reusable Knowledge Added:** The controlled RFQ runbook defines reference, UTC mailbox,
  attachment and reviewer evidence fields; the sales record keeps attachment proof separate from
  mailbox proof.
  The Airtable intake record dates the read-only 15AK/CT0006 source check.
- **Deployment:** Local candidate only. Previous PR #137 was verified merged to `main` at
  `84eb5714fe2c6d1b2c7c655dc4a53906dcd6f8e0`, with successful main CI and Vercel production
  deployment. That approval does not cover this new batch; no push, PR merge or deployment occurred.
- **Next Recommended Action:** Review and release this exact evidence-gate batch after new
  destination-specific authorization, then run one separately authorized controlled browser RFQ
  and inspect the same reference in both mailboxes and its sales attachment.

## 2026-10-30 - Bound RFQ Acceptance And Evidence Freshness

- **Task:** Complete the core website handoff by distinguishing RFQ provider acceptance from inbox
  placement, keeping buyer details out of contact URLs, flagging stale Search Console evidence, and
  opening a separate technical confirmation queue for `AF-MIG-CT-0006`.
- **Files Changed:** RFQ form, API and email templates; RFQ tests and delivery guidance; Search
  Console freshness helper, test, report generators and generated reports; independent CT0006
  intake, technical validator, report, product handoff and dated decision; operating-loop and SEO
  knowledge; `package.json`, CI quality workflow and this log.
- **Components / Data / Visual Changes:** RFQ success and failure messages now state bounded
  submission results. Failed submissions preserve the form and show selectable details for manual
  fallback; email and WhatsApp links contain only base contact URLs. The sales notification uses
  `Reply-To` and plain buyer contact text. The four CT0006 intake rows remain unconfirmed catalog
  references; no public product fact, image, compatibility or company claim changed.
- **SEO Impact:** No URL, metadata, canonical, sitemap, robots or structured-data change. Reports
  label the 2026-08-09 Search Console data as an 81-day-old historical baseline against the
  2026-10-29 production evidence date; current search performance remains unknown.
- **Validation:** RFQ constraint, email and timeout tests; Search Console freshness boundary and
  calendar-date tests; technical, product, image and compatibility validators; generated reports;
  SEO, internal-link, built-image and snippet audits; performance budget; secret scan, lint,
  typecheck, production build, formatting and diff checks passed locally. The independent release
  review found and the validator now rejects impossible evidence dates such as `2026-02-30`.
  Local Playwright at 390px and 1440px exercised mocked RFQ success and failure: references,
  retained fields, selectable fallback details, fixed contact links, no horizontal overflow or
  browser errors. No real RFQ or email was sent.
- **Known Issues:** Matching sales and buyer inbox receipt remains unverified. DMARC is missing,
  GA4 is inactive, current native GSC data and error URLs are unavailable, and exact-product
  technical facts, image rights and company visuals remain incomplete. CT0006 is not a confirmed
  SKU specification or 15AK relationship.
- **Reusable Knowledge Added:** The RFQ delivery guide states the API's legacy `*Delivered` aliases
  mean provider acceptance; the Search Console baseline records its overdue export handoff; the
  CT0006 decision keeps the general M6 x 27 mm reference separate from the 15AK 25 mm intake.
- **Deployment:** Local candidate only. The earlier approval covered PR #136 and its production
  release; this change set needs separate exact-target authorization before PR merge or deployment.
- **Next Recommended Action:** Obtain that authorization after the final release gate, then verify
  exact-head CI, production deployment and read-only live health. Prove inbox placement with one
  separately authorized controlled RFQ and matching references in both mailboxes.

## 2026-10-29 - Close RFQ Readiness And Email Audit Evidence Gaps

- **Task:** Trace the product-to-inquiry-to-delivery operating loop, correct RFQ readiness
  misclassifications and align production evidence reports with checks actually performed.
- **Files Changed:** `lib/rfq-qualification.ts`, `lib/rfq-email.ts`,
  `docs/rfq-email-delivery.md`, `scripts/test-rfq-email.ts`,
  `scripts/audit-email-domain.ts`, `scripts/email-domain-audit-policy.ts`,
  `scripts/test-live-audit-fetch.ts`, `scripts/fixtures/mock-dns-servfail.mjs`,
  `scripts/report-acquisition-readiness.ts`, `scripts/report-goal-progress.ts`,
  `docs/operations/acquisition-production-evidence.json`, `docs/acquisition-readiness-report.md`,
  `docs/goal-progress-report.md`, `docs/operations/website-ecosystem-review-2026-10-29.md`,
  `docs/operations/website-ecosystem-operating-loop.md`,
  `knowledge-base/seo/website-ecosystem-2026-10-25.md`,
  `knowledge-base/sales/rfq-delivery-and-qualification.md` and this log.
- **Components / Data / Visual Changes:** RFQ readiness guidance, sales-email wording and production
  DNS audit behavior change; no product fact, compatibility, image, company claim or visual layout
  changes. The production evidence date advances only for read-only checks performed on 2026-10-29.
- **SEO Impact:** No public URL, canonical, robots, sitemap, structured data or indexing submission
  changes. The previous 88-URL production audit remains a read-only observation, not Google indexing
  evidence.
- **Validation:** RFQ focused tests, bounded live-audit and full-CLI DNS-failure tests, product and
  image validators, real read-only email-domain audit, production health, SEO/internal links,
  performance, secret scan, lint, typecheck, build, formatting and diff checks passed. Local
  Playwright checked four quantity cases at 390px and 1440px with no horizontal overflow or form
  submission. The release gate is recorded in the final task report.
- **Known Issues:** Sales and buyer inbox placement, credential rotation, DMARC, GA4 conversion,
  current GSC error URLs and exact-product image/technical evidence remain unverified or incomplete.
  `AF-MIG-CT-0006` must use a separate evidence intake from the 15AK pilot.
- **Reusable Knowledge Added:** `docs/operations/website-ecosystem-operating-loop.md` maps every
  handoff and the fault-isolation sequence. The sales RFQ knowledge record now distinguishes
  buyer-provided detail from verified fit. Report dates separate fresh production checks from older
  product, company, Search Console and mailbox evidence.
- **Deployment:** Owner authorized this exact batch for PR merge to `main` and Vercel production;
  PR, CI, deployment and live verification were pending at this candidate checkpoint. No DNS or
  provider setting change is included.
- **Next Recommended Action:** Run one controlled synthetic RFQ and match its reference in the
  sales and buyer mailboxes before claiming a proven lead channel.

## 2026-10-29 - Correct Quick RFQ Starter Readiness

- **Task:** Prevent generic quick-starter copy from filling a required buyer quantity or implying
  that product details were provided when they were not.
- **Files Changed:** `app/(public)/rfq/RfqForm.tsx`, the dated website-ecosystem review and this log.
- **Components Changed:** Four RFQ quick-starter presets. **Data Changed:** None. **Visual Changes:**
  No layout change; quantity remains blank after choosing a starter.
- **SEO Impact:** No URL, metadata, canonical, sitemap, robots or structured-data change.
- **Validation:** `test:rfq`, lint, typecheck, production build, `seo:audit`, `seo:links` and
  performance budget passed. Local Chromium at 390px clicked all four starters; each left quantity
  empty and readiness at “Technical details needed”. Eight local page/viewport combinations across
  home, products, a product detail and RFQ returned 200 with one H1, zero horizontal overflow and
  no page errors.
- **Known Issues:** Real RFQ inbox placement and production behavior for this candidate are unverified.
  GA4, DMARC, GSC error URLs and exact product evidence remain separate open items.
- **Reusable Knowledge Added:** The dated operations review records the false-readiness cause and
  local browser evidence.
- **Deployment:** Owner authorized this patch for GitHub `main` and the Vercel production site;
  merge, deployment and live verification are pending at this record checkpoint.
- **Next Recommended Action:** Review this exact RFQ patch for release, then verify the production
  browser behavior after an authorized deployment.

## 2026-10-29 - Review Live Website And Acquisition Ecosystem

- **Task:** Audit the confirmed public website, repository and production buyer path; record
  verified results and the remaining external evidence gates.
- **Files Changed:** `docs/operations/website-ecosystem-review-2026-10-29.md` and this log.
- **Components / Data / Visual Changes:** None. No public product, route, design, URL, runtime,
  DNS, provider or account setting changed.
- **SEO Impact:** Read-only production audit passed for 88 sitemap URLs, 82 homepage-reachable HTML
  pages and 40/40 product inquiry paths. Google per-URL indexing status remains unverified.
- **Validation:** Production RFQ readiness, email-domain, live SEO and security-header audits passed;
  local lint, complete typecheck, production build and 758-file secret-pattern scan passed. The
  browser-runtime's separately locked dependencies were installed for complete typechecking.
  No live RFQ was sent or mailbox delivery claimed.
- **Known Issues:** Sales/buyer inbox placement remains unverified; DMARC is absent; GA4 is inactive;
  GSC Wizard is blocked by subscription status and original Search Console redirect-error URLs
  remain unavailable. Exact product imagery and technical evidence remain under review.
- **Reusable Knowledge Added:** The dated operations review records the current live evidence,
  evidence limits and prioritized handoff for RFQ, sender identity, measurement, product facts and
  Google indexing.
- **Deployment:** None. No external write, production change or rule override.
- **Next Recommended Action:** Run one controlled synthetic RFQ from a real browser and match the
  reference in the sales and buyer mailboxes before treating inquiries as a proven lead channel.

## 2026-10-28 - Check Crawl Permission And Make Indexing Submissions Reviewable

- **Task:** Continued the owner's indexing-ecosystem request with effective robots policy checks and
  an explicit, bounded IndexNow notification workflow.
- **Files Changed:** `scripts/robots-policy.ts`, `scripts/test-robots-policy.ts`,
  `scripts/indexnow-workflow.ts`, `scripts/test-indexnow-workflow.ts`, `scripts/submit-indexnow.ts`,
  `scripts/audit-live-seo.ts`, `package.json`, `.github/workflows/quality.yml`,
  `docs/search-indexing-submission.md`, the ecosystem maintenance record and this log.
- **Components / Data / Visual Changes:** No public component, product evidence, URL, sitemap entry,
  lastmod, robots directive, DNS, account, analytics or database setting changed. No new dependency.
- **SEO Impact:** Live checks now evaluate Googlebot/Bingbot rules against sitemap pages/files/images
  and the sitemap, with effective API/Console exclusions. Previously a blocking product rule or a
  bot-specific block could pass the two text-presence checks. The notification CLI now defaults to
  preview, prints the exact URL list, checks key scope/content, rejects noncanonical or nonsitemap
  targets, and requires --submit plus a reviewed URL file. All selected targets are checked before
  the one POST. HTTP 200/202 are explicitly not described as indexing. POST retries are disabled.
- **Validation:** Robots grouping/wildcard/precedence/encoding and old-check false-negative controls;
  submission default/argument/sitemap/list/key/robots/redirect/noindex/canonical/transport controls;
  real offline CLI with network disabled; existing buyer-journey and bounded-retry tests; production
  build, full typecheck, lint, SEO content/links/images/snippets and performance checks passed.
  Complete local HTTP audit: 88 sitemap URLs, both bot policies, 82 reachable HTML pages and 40
  product inquiry paths. Live read-only IndexNow preview verified the sitemap, key and Bingbot policy.
  No IndexNow POST, GSC write or real RFQ was performed. The loopback server needed an explicit
  127.0.0.1 hostname because this host disallows network-interface enumeration; the audit then passed.
- **Known Issues:** Actual Google per-URL state and the 48 notice URLs remain unknown. Existing
  GA4/DMARC/inbox/storage/product-evidence follow-ups remain bounded and unchanged. Robots checks
  do not simulate crawler cache/rendering; this submission tool covers current sitemap additions
  and updates, not deletions/migrations. Existing no-argument callers now preview instead of writing.
- **Reusable Knowledge Added:** A release-to-notification-to-GSC-evidence workflow, lastmod rules,
  exact-list handoff, 200/202 interpretation and safe failure handling in the indexing runbook.
- **Deployment:** Candidate for the existing authorized repository/main website pipeline; exact-head
  remote CI, Vercel deployment and post-release live verification must be recorded in the PR.
- **Prior Release Verified:** PR 133 merged as eee6a88b58e5e2480d50944458d33724e33aae69; both main CI
  jobs in run 40421320144 succeeded, completing its previously pending automatic recheck.
- **Next Recommended Action:** Obtain native GSC exports of Redirect error and the validated 48 URLs,
  then inspect actual affected URLs and compare last-crawl dates with the deployed fixes.

## 2026-10-26 - Reject Ambiguous Inquiry Parameters Before Release

- **Task:** Completed final candidate review of PR 133 and corrected an audit false negative.
- **Files Changed:** Buyer-journey audit and its test, live SEO integration, the ecosystem maintenance
  record and this log.
- **Data / Components / Visual / SEO Impact:** Audit-only. No public page, product or provider change.
- **Validation:** A duplicate `product` parameter was accepted by the first audit candidate even
  though the existing RFQ page rejects array-valued parameters and clears prefill. The new negative
  control first failed on that candidate, then passed after requiring a single query value for RFQ,
  email-body and WhatsApp-text SKU context. Existing link and SKU negative controls remain enforced.
  Robots-policy tests retain agent-prefixed headers without spaces and treat `none` as noindex/nofollow.
- **Known Issues:** Current public product links do not exhibit this error. GSC, GA4, DMARC,
  inbox/storage and real-product evidence follow-ups remain unchanged.
- **Reusable Knowledge Added:** The distinction between URLSearchParams' first-value lookup and
  the RFQ page's single-value contract is captured in the test and operations record.
- **Deployment:** Same PR 133 candidate; new head requires fresh CI before the authorized merge.
- **Next Recommended Action:** Complete exact-head CI and release verification for this repair.

## 2026-10-25 - Protect The Full Discovery And Product Inquiry Journey

- **Task:** Implemented the owner's continued website-ecosystem repair request as a bounded
  improvement to discovery, product/category navigation, SKU inquiry context and existing monitoring.
- **Files Changed:** `scripts/buyer-journey-audit.ts`, its negative-control test,
  `scripts/audit-live-seo.ts`, `package.json`, `.github/workflows/quality.yml`, this log and
  `knowledge-base/seo/website-ecosystem-2026-10-25.md`. The submission also retains the completed
  PR 132 release/follow-up documentation from the preceding work.
- **Components / Visual / Data Changed:** No public UI, product fact, publication state, media,
  compatibility, business policy, database, DNS or provider setting changed. No new dependency.
- **SEO Impact:** Read-only audit now traverses from home through eligible canonical HTML pages;
  it detects disconnected linked islands and excludes self-only, nofollow, query-variant and inert
  markup shortcuts. Every active public product must have direct category/body links and exact SKU
  context in RFQ plus configured email and WhatsApp fallbacks. Existing URLs remain unchanged.
- **Validation:** New graph/context negative controls, bounded-retry tests, build, full typecheck,
  lint, static/built SEO/link/image/snippet checks, performance and complete local HTTP audit passed.
  Live production health passed: 88 sitemap URLs, 82/82 reachable HTML pages, maximum depth 2,
  40/40 product journeys, existing redirect/404 checks, RFQ readiness and security headers.
  Public DOM/styles were not changed; no new visual review or inbox-delivery proof is claimed.
- **Known Issues:** GSC affected URLs remain unavailable. GA4, DMARC, RFQ inbox/storage and exact
  product/image evidence are existing bounded follow-ups. The audit checks public links, not email
  delivery, actual Google indexing, form interaction, accessibility or sales conversion.
- **Reusable Knowledge Added:** A website maintenance matrix, five-SKU evidence priority and
  canonical source/intake handoff; tests reproduce failures the former union-of-links audit misses.
- **Deployment:** Local candidate validated; submit to the same authorized repository/main website
  pipeline, verify exact-head CI before merge, then record actual release in the PR. Existing
  six-hour health workflow consumes the enhanced script; no new scheduled task or message action.
- **Next Recommended Action:** Finish this monitoring release, then obtain current GSC redirect
  errors and the five prioritized MIG products' exact measurements/photos to improve buyer content.

## 2026-10-25 - Verify Remaining Indexing Evidence And Buyer Paths

- **Task:** Continued the authorized indexing review after production release, checked the original
  Search Console notices and reviewed site-wide discoverability and product inquiry paths.
- **Files Changed:** This log, the dated indexing review and
  `knowledge-base/seo/indexing-follow-up-2026-10-25.md`.
- **Components / Visual / Data Changed:** None. Documentation and read-only analysis only.
- **SEO Impact:** No additional route or metadata change. All 82 sitemap HTML pages are reachable
  within two link hops from home; all 40 product pages have contextual inbound links and product-
  specific RFQ links. No duplicate complete title, H1 or description metadata was found.
- **Validation:** Matched production-build HTML plus live dynamic catalog/RFQ responses; complete
  link-graph traversal and metadata comparison. Main CI run `40201693055` passed both jobs for
  released merge `8c1bbe14d52267b0065d964c2c549d1e5dca8eca`. No runtime edits required a rebuild.
- **Known Issues:** The October 22 original notices confirm both a 48-page validation pass and a
  separate redirect-error notification, but contain no affected-URL list or attachment. The known
  GSC subscription limitation remains. Three MIG contact-tip descriptions and two TIG ceramic-cup
  descriptions repeat after normalizing product names; this is not proof of search cannibalization.
  Exact product facts and image rights remain unconfirmed under the existing evidence gates.
- **Reusable Knowledge Added:** Eight priority URL inspections, a complete 82-page link inventory,
  redirect triage steps, existing intake references and the boundary between email notices,
  crawlability and Google indexing. No private message headers or tracking URLs were persisted.
- **Deployment:** Existing PR 132 production release retained; no second runtime release, Google
  submission, DNS/account change or email send. Browser fallback requires access authorization
  under the browser tool rules; current notices alone cannot close the reported redirect issue.
- **Next Recommended Action:** Read the actual Search Console redirect-error and validation
  reports through an authorized browser session or an owner-supplied export, then repair only
  demonstrated URL failures; strengthen the priority MIG product evidence in parallel.

## 2026-10-25 - Publish And Verify Indexing Repair

- **Task:** Completed the owner's authorized PR 132 merge and existing Vercel website release.
- **Files Changed:** The seven-file repair in PR 132; this completion record and the dated indexing
  review capture the resulting release evidence. No additional runtime change in this record.
- **Components / Visual / Data Changed:** Metadata and redirect behavior only in the repair;
  no visual, product, media, commercial, RFQ, database, DNS or account-setting change.
- **SEO Impact:** Six missing-page families retain 404/noindex without an inherited homepage
  canonical. Two compound legacy aliases reach their existing destination in one permanent hop,
  including query parameters. All 88 sitemap URLs retain their canonical addresses.
- **Validation:** PR head `37c7a45ac8295a354247b3ff9a6455053063c33c` passed both complete CI jobs in
  run `40164509618` and the Vercel preview. Merge `8c1bbe14d52267b0065d964c2c549d1e5dca8eca`
  has the same file tree. Production `health:production` passed: 88 sitemap URLs / 82 HTML pages /
  6 downloads; 2 category, 5 product and 2 combined legacy redirects; 6 missing-page families;
  RFQ readiness, core sender DNS and security headers. No transient retries or terminal failures.
  IndexNow dry run found 88 URLs and submitted nothing. No real RFQ/email was sent.
- **Deployment:** PR 132 merged to `main`; Vercel deployment
  `EKocWfUfQ5LoCtTPcmCbhcNh5rrs` reports success for the exact merge. Latest live responses and
  the complete audit verify the repair after an initial probe during the deployment transition.
- **Known Issues:** Owner-accepted, pre-existing GSC access, GA4, DMARC, RFQ inbox/storage and
  product-evidence follow-ups remain. Technical health does not establish Google indexing.
- **Reusable Knowledge Added:** Exact commit/tree/deployment identity, release gate
  `PASS_WITH_WARNINGS`, production evidence, residual boundaries and rollback in
  `knowledge-base/seo/indexing-review-2026-10-25.md`; the PR description also records completion.
- **Next Recommended Action:** Obtain current GSC indexing and validation exports, inspect the
  original 48 URLs and unresolved reasons, then prioritize verified MIG/MAG purchasing evidence.

## 2026-10-25 - Indexing Repair Publication Authorization

- **Task:** Recorded the owner's explicit approval after review of the tested indexing repair.
- **Files Changed:** This log and `knowledge-base/seo/indexing-review-2026-10-25.md`.
- **Data Changed / SEO Impact:** Documentation only; the previously validated runtime patch is unchanged.
- **Authorization:** Submit the repair to `18803076512/arcfort-website`, run checks, then merge `main`
  and deploy through the existing website pipeline. This resolves the preceding automatic approval
  rejection. DNS, account settings, new paid services, database migrations and new product claims
  remain outside scope.
- **Validation / Deployment:** Existing local evidence retained; current remote CI and actual
  production deployment must still be verified. No publication is claimed by this authorization entry.
- **Reusable Knowledge Added:** Explicit destination/action scope in the dated indexing review.
- **Known Issues / Next Recommended Action:** Publish and verify the scoped repair, then obtain the
  current GSC URL export; the existing analytics and product-evidence follow-ups remain unchanged.

## 2026-10-25 - Public Indexing Route Hygiene

- **Task:** Reviewed the owner's 48-URL validation notice against the live site and corrected
  inherited home canonicals on missing pages plus overlapping legacy category/product redirects.
- **Files Changed:** `app/(public)/layout.tsx`, `lib/content/product-redirects.ts`, `next.config.ts`,
  `scripts/audit-live-seo.ts`, `.github/workflows/quality.yml`, this log and
  `knowledge-base/seo/indexing-review-2026-10-25.md`.
- **Components And Visual Changes:** Metadata-only layout correction; no new UI, DOM, style or
  interaction changes. Existing recovery navigation and RFQ behavior remain unchanged.
- **Data Changed:** No product facts, identifiers, media evidence, commercial policy or database
  data changed. Two compound legacy aliases are derived from the existing redirect registries.
- **SEO Impact:** All existing 88 sitemap entries retain their URLs/indexability. Missing pages
  retain HTTP 404/noindex without a home canonical. Compound MIG aliases reach the same final
  category in one permanent hop, preserving query parameters. The read-only audit now checks
  redirect destinations and six not-found route families; CI runs it on the production build.
- **Validation:** Build (96 static outputs), full typecheck, lint, static SEO, built links/images/
  snippets, performance budget, bounded-retry tests and secret scan passed. Expanded audit produced
  10 expected failures against the previous live behavior and passed against the repaired build,
  including all 88 sitemap URLs. No visual/browser check is claimed for this non-visual change.
- **Known Issues:** GSC Wizard subscription access is unavailable, so the 48 URLs and current
  Google-selected canonicals remain unverified. GA4, DMARC and final RFQ inbox/storage evidence
  remain separate operational follow-ups. Normal domain redirects and product evidence gates stay.
- **Reusable Knowledge Added:** Dated indexing review, exact evidence boundaries, priority page
  strategy and Search Console export/verification checklist in the linked knowledge record.
- **Deployment:** Local candidate only. Automatic approval rejected creating the GitHub tree for
  these seven files, citing missing explicit authorization to publish code/operational documents
  to `18803076512/arcfort-website`. No remote branch/PR, merge or deployment was performed. The
  owner must authorize that destination and publication before external work resumes. No DNS,
  account, database or analytics settings changed.
- **Next Recommended Action:** Obtain the current GSC indexing/redirect-error URL export and
  compare it with the final production behavior; then strengthen real MIG product evidence.

## Required Entry Schema

Every substantial completed task must add one dated entry containing:

- Date
- Task
- Files Changed
- Data Changed
- SEO Impact
- Known Issues
- Reusable Knowledge Added
- Next Recommended Action

Components Changed, Visual Changes, Validation and Deployment may be added when relevant. Entries
created before this schema remain valid historical records and must not be rewritten only for
formatting consistency.

## 2026-09-03 - Milestone 2 Plan And Read-Only Auth Preflight

- **Task:** Inspected the current route/layout, analytics, security, RLS/readiness and source-test
  dependencies, checked real staging Auth capabilities and prepared the next scoped Console plan.
- **Files Changed:** Added `docs/operations/product-intelligence-console-milestone-2-plan.md`;
  updated `README.md`, `docs/CODEX_GOAL.md`, `docs/CHANGELOG_AI.md` and
  `knowledge-base/technical/console-validation-reproducibility.md`. The six pending M1 completion
  documents were preserved; no previous milestone evidence was discarded.
- **Components And Visual Changes:** None. The M2 route/layout/auth/DTO files are proposed, not
  implemented. A credential-free local inspection helper was removed after use.
- **Data Changed:** Operational observations only. Authenticated target identity was rechecked and
  `GET /auth/v1/settings` returned `disable_signup=false`, email enabled, email autoconfirm off and
  anonymous sign-ins off. SMTP and redirects were not exposed by that endpoint and remain unknown.
  No signup, email, invitation, role grant, database mutation or provider configuration change.
- **SEO Impact:** None. The plan identifies URL-preserving server-layout isolation and public
  metadata/analytics protection as an approval item; no routes or public tracking changed.
- **Validation:** Inspected actual implementation and public provider settings with only whitelisted
  non-sensitive output. Documentation formatting, local references, scope consistency, diff hygiene
  and secret scanning passed. Additional regression checks passed: ESLint, TypeScript and a
  production build with 90 pages. Runtime/source/dependency files remain unchanged from `4518b885`.
  The plan contains future M2 tests; none is represented as passing implemented M2 authentication
  or browser QA. M2 activation is `BLOCKED` pending its scoped approval and actual implementation/
  access validation; this does not reopen the completed M1 data-foundation gate.
- **Known Issues:** Hosted signup must be disabled under new scoped approval before activation.
  M2 implementation scope, the layout move, Auth settings, exact callbacks, invitation delivery and
  first owner mailbox/role handoff remain unapproved or missing. The earlier M1 runtime result
  remains valid, but it is not a completed Console UI or an Auth-provider write authorization.
- **Reusable Knowledge Added:** Local Auth TOML differs from real hosted settings; public settings
  cannot prove SMTP/redirect readiness. Root layout inheritance introduces a separate Console
  analytics/metadata boundary. The proposed plan maps source-path consumers and acceptance tests.
- **Deployment:** No commit, push, merge, deployment, production connection or account-setting write.
- **Next Recommended Action:** Obtain scoped approval for M2-A/B/C/D/E and the first owner's login
  mailbox, then implement the staged plan. Keep product editing, publication and source-of-truth
  cutover out of this batch.

## 2026-09-03 - Hosted Milestone 1 Migration And Shadow Parity

- **Task:** Accepted the requested paired project/Free Plan Dashboard evidence and completed the
  previously authorized Milestone 1 hosted replay only in `fdsvzuqixppsakukkrsf`.
- **Files Changed:** `README.md`, `docs/CODEX_GOAL.md`, `docs/CHANGELOG_AI.md`,
  `docs/operations/product-intelligence-console-milestone-1.md`,
  `knowledge-base/decisions/2026-09-03-product-intelligence-staging-replacement.md` and
  `knowledge-base/technical/console-validation-reproducibility.md`.
- **Components And Visual Changes:** None. Temporary local audit/type/import wrappers were removed
  after use; no public or persistent runtime component was created, changed or removed.
- **Data Changed:** Applied the five existing reviewed migrations to the previously empty staging
  schema. Imported unchanged revision `f185ebc9ebba875bc59141b872780297804fef894866108fa14d65bf995fc41b`
  twice through the existing guarded importer. All 17 source tables reconciled by exact identifier
  and source column on both runs. Canonical repository product/media/technical data are unchanged.
  Staging now contains 43 products/variants, 604 technical values, 617 evidence links and 46 media
  records; all 14 conflicts and zero-confirmed fact/compatibility/media states are preserved.
- **SEO Impact:** No route, canonical, metadata, schema projection, sitemap, robots or indexed-content
  change. Supabase remains shadow-only; the public site still consumes repository adapters.
- **Validation:** Fresh authenticated target/schema/dry-run checks, five applied migrations,
  hosted SQL runner controls and 74/74 assertions on pgTAP `1.3.3`, generated schema-member parity,
  and two exact-row imports passed. Final SQL inspection confirms 28 forced-RLS tables, two private
  buckets, zero duplicate SKU/slug, zero Auth users/roles, zero verification/release/publish records
  and one `RECONCILED` batch. The 3,634 append-only audit events remain intact. Local domain/config/
  REST/report/migration/shadow tests, RFQ tests, secret scanning, ESLint, typecheck and a 90-page
  production build passed; built SEO/link/image/snippet and performance audits passed.
- **QA Scope:** `PASS_WITH_WARNINGS` for the M1 data-foundation gate only. The tested runtime is
  unchanged from `4518b885ad0971533c4408fee216b5bec2a4ebaf`, whose isolated
  [CI run 33714840051](https://github.com/18803076512/arcfort-website/actions/runs/33714840051)
  passed before hosted execution. Console V1, M2 UI and the end-to-end 15AK pilot are not complete.
- **Known Issues:** Hosted type generation adds five PostgREST `14.5` metadata/comment lines; every
  actual schema member and the rest of the formatted file match. No canonical type overwrite was
  made. Windows Docker remains unavailable. Hosted invite-only Auth settings and owner-role bootstrap
  are not yet configured/verified. Billing evidence is an owner-provided paired Dashboard capture,
  not an organization API read. No new factory facts, image rights or inbox-delivery proof were added.
- **Reusable Knowledge Added:** Exact hosted test hashes, migration history and parity/audit counts;
  how to distinguish hosted generator metadata from schema drift; bounded in-memory use of an
  existing project key; why repeat-import idempotency must retain audit history.
- **Deployment:** Only the owner-authorized staging migration/import was performed. No billing
  change, credential creation/rotation, production connection, merge or production deployment.
  PR #130 remains open at `4518b885` with no auto-merge; this six-document completion record is local
  and has not been committed or pushed. Local write guard remains false and its server-key field empty.
- **Next Recommended Action:** Review the Milestone 2 invite-only Console shell/read-only dashboard
  plan and complete the scoped Auth/owner handoff, preserving repository authority and 15AK evidence
  gates. Do not start product publication or unrelated sales/CRM work.

## 2026-09-03 - Authorized PR 130 Push And Isolated Database QA

- **Task:** Completed the owner's explicit authorization to commit and push the prepared SQL QA
  tooling to PR #130, then waited for and inspected its real isolated database and website CI.
- **Files Changed:** The implementation commit `202c189f1f062fa20fff8219aca3a0aba66f1c79`
  contains the 13 files listed in the preparation entry below. This evidence follow-up updates only
  `README.md`, `docs/CODEX_GOAL.md`, `docs/CHANGELOG_AI.md`,
  `docs/operations/product-intelligence-console-milestone-1.md`,
  `knowledge-base/decisions/2026-09-03-product-intelligence-staging-replacement.md` and
  `knowledge-base/technical/console-validation-reproducibility.md`.
- **Components And Visual Changes:** Development QA helpers only; no public component created,
  removed or changed. No visual changes.
- **Data Changed:** Operational authorization/test evidence only. Canonical product, technical,
  compatibility, media and shadow-snapshot records are unchanged. CI imported into its disposable
  local database only; no staging or production database was modified.
- **SEO Impact:** No URL, metadata, schema, sitemap, robots or public-content change.
- **Validation:** Local SQL-report/config/REST/domain/migration/shadow tests, lint, typecheck,
  formatting, diff hygiene and secret scanning passed; local production build generated 90 pages.
  [CI run 33714502709](https://github.com/18803076512/arcfort-website/actions/runs/33714502709)
  passed both jobs for `202c189`: all five migrations, original pg_prove 74/74, SQL-report 74/74 on
  pgTAP `1.3.3`, real pass/fail/count-mismatch controls, generated-type parity and two complete
  17-table exact-row imports. Website quality, RFQ, SEO, image and performance gates passed.
- **QA Scope:** PASS for this tooling-only PR update and isolated CI. Hosted parity and production
  release are separate gates and are not marked complete by this result.
- **Known Issues:** Free remains owner-reported after an organization-read HTTP 403. Hosted
  migration/test/type/import replay, the local project server key and hosted Auth settings remain
  outstanding. No new factory facts or product-image evidence was supplied in this task.
- **Reusable Knowledge Added:** The SQL counter adapter and negative controls now have actual
  PostgreSQL evidence with an exact candidate/run; preserve the distinction from untested hosted
  API transport. The runbook contains the assertion totals and two-import reconciliation proof.
- **Deployment:** Pushed only to `codex/v2-industrial-brand-system` in the existing open PR #130;
  no merge, auto-merge enablement, production deployment or staging write. Evidence-only follow-up
  changes do not alter the tested implementation.
- **Next Recommended Action:** Obtain non-sensitive Dashboard evidence of the exact staging project
  and Free plan, then resume its approved migration/test/type/import workflow with local credentials.

## 2026-09-03 - Docker-Independent Staging SQL QA Preparation

- **Task:** Prepared a strict SQL report path for the existing Milestone 1 pgTAP suites, avoiding
  the local Docker requirement for future hosted execution without weakening assertion checks.
- **Files Changed:**
  - `scripts/console/database-test-report.ts` (new): reviewed test-envelope adapter and strict
    suite/hash/count/failure/diagnostic validation.
  - `scripts/console/run-database-sql-tests.ts` (new): explicit local/staging runner with real
    positive, negative and count-mismatch probes; normal fixtures end in ROLLBACK.
  - `scripts/console/test-database-test-report.ts` (new): result, envelope, source-preservation and
    rejected CLI-destination tests.
  - `lib/supabase/product-intelligence-config.ts`: shared target guard; administrative import still
    separately requires the server key and all previous destination/write protections.
  - `scripts/console/test-product-intelligence-config.ts`: covered the shared target reader and
    preserved the import credential requirement.
  - `package.json`: added `console:sql-qa:test`, `console:db:test:sql` and
    `console:db:test:staging`; no dependency or lockfile change.
  - `.github/workflows/quality.yml`: retained original pg_prove coverage; added unit and real local
    PostgreSQL SQL-report validation steps for the next approved CI run.
  - `README.md`, `docs/CODEX_GOAL.md`,
    `docs/operations/product-intelligence-console-milestone-1.md`,
    `knowledge-base/decisions/2026-09-03-product-intelligence-staging-replacement.md`,
    `knowledge-base/technical/console-validation-reproducibility.md` and `docs/CHANGELOG_AI.md`:
    usage, current evidence and remaining authorization/runtime gates.
- **Data Changed:** No migration, existing SQL test, product, technical, media, compatibility or
  canonical snapshot changes. A target-only authenticated read confirmed project identity, then
  the organization-plan endpoint returned HTTP 403. Free remains owner-reported. No credentials
  were printed, persisted in sources or expanded; no other account/project was queried.
- **Components And Visual Changes:** New development QA helpers only; no public UI component was
  created, removed or changed.
- **SEO Impact:** None; URLs, metadata, schema, sitemap, robots and RFQ are unchanged.
- **Validation:** Report/envelope/CLI rejection tests, target/config tests, REST transport tests,
  catalog-domain checks, static migration and shadow validation passed. The adapter preserves all
  five source test bodies and their 74 planned assertions; this is static evidence, not 74 hosted
  passes. Full lint, typecheck and `npm run build` passed with 90 generated pages.
- **Known Issues:** Actual PostgreSQL execution of the new runner remains unverified. A fresh local
  Docker check failed because its Linux-engine pipe was absent; no reset/restart was attempted.
  The organization endpoint denied the read with HTTP 403. The owner-side project/Free screenshot
  and approval to commit/push this tooling to PR #130 are pending. No hosted migrations, test suite,
  generated-type parity or double shadow import have run.
- **Reusable Knowledge Added:** The CLI's linked pg_prove command still requires Docker; local SQL
  uses the extended protocol while hosted SQL can return only its last result set. Keep original
  pgTAP functions and tests intact, validate counters/diagnostics and reject transport errors as
  negative-control evidence. Project access does not establish billing-read access.
- **Deployment:** No commit, push, merge, production deployment, staging mutation or provider
  permission change in this preparation batch. The local staging write guard remains disabled.
- **Next Recommended Action:** Obtain the pending PR push approval and run the new isolated CI gate;
  obtain plan evidence before using the approved staging migration/test/type/import workflow.

## 2026-09-03 - Hosted Staging Preflight And Recovery Ownership

- **Task:** Recorded the owner's management/recovery confirmation, inspected the authorized empty
  hosted database and reviewed the exact Milestone 1 migration preview without applying it.
- **Files Changed:** `README.md`, `docs/CODEX_GOAL.md`,
  `docs/operations/product-intelligence-console-milestone-1.md`,
  `knowledge-base/decisions/2026-09-03-product-intelligence-staging-replacement.md`,
  `knowledge-base/technical/console-validation-reproducibility.md` and `docs/CHANGELOG_AI.md`.
- **Data Changed:** Operational evidence only. Authenticated project metadata identifies organization
  `xycjhlnlacqocitjkagq`. Inspection found PostgreSQL `17.6`, no public relations/functions or
  migration-history table, zero Auth users and zero storage buckets. The owner confirmed managing
  this project and responsibility for recovery. No product, source, media or verification data changed.
- **Components And Visual Changes:** None. Corrected the runbook's hosted-signup claim: local config
  disables signup, but the hosted setting is not yet verified. No Auth setting was changed.
- **SEO Impact:** None; public URLs, metadata, structured data, sitemap, robots and RFQ code unchanged.
- **Validation:** Exact-target hosted dry-run passed for five migrations, with no seeds/custom roles
  and Vault synchronization skipped. Migration, domain, destination, REST and shadow checks passed.
  The candidate schema/importer/contracts/snapshot are unchanged from tested commit `21c877a1`.
  A rollback-only SQL probe proved the Management API returns only the last SELECT result.
  Full ESLint, TypeScript and `npm run build` passed; the build generated 90 pages. Repository secret
  scanning passed across 409 text files. No hosted pgTAP suite or import has run.
- **Known Issues:** Free plan is owner-reported, not independently verified. The CLI organization
  list returned no records and the available Dashboard browser required sign-in; non-sensitive
  project/plan evidence was requested. Actual migrations, 74 hosted TAP assertions, generated-type
  parity and two exact-row imports remain pending. Windows Docker remains a separate runtime issue.
- **Reusable Knowledge Added:** Explicit-ref hosted command usage, the last-result-set limitation,
  dry-run versus apply evidence, provider-managed temporary login roles and separate local/hosted
  signup configuration. Never infer TAP success from a successful SQL transport alone.
- **Deployment:** No commit, push, merge, public deployment or hosted business migration in this batch.
  CLI preflight may initialize a temporary provider login role; no production service was connected.
  The local import key remains empty and the shadow-write flag remains disabled.
- **Next Recommended Action:** Verify the Free plan, then complete the approved exact-target
  migration/test/type/double-import replay before considering Milestone 1 exit. Do not start M2 yet.

## 2026-09-03 - Local CLI Authentication Verified

- **Task:** Opened the requested local masked-input login tool, independently verified successful
  account authentication and corrected a false failure in its Windows PowerShell error handling.
- **Files Changed:** `docs/CODEX_GOAL.md`,
  `docs/operations/product-intelligence-console-milestone-1.md`,
  `knowledge-base/decisions/2026-09-03-product-intelligence-staging-replacement.md`,
  `knowledge-base/technical/console-validation-reproducibility.md` and `docs/CHANGELOG_AI.md`.
  Updated the ignored local-only `.tmp/supabase-token-login.cmd`.
- **Data Changed:** Authenticated lookup confirmed project `fdsvzuqixppsakukkrsf`, name
  `arcfort-product-intelligence-staging`, region `ap-southeast-1` (Singapore), and provider status
  `ACTIVE_HEALTHY`. No business/product/technical/media data changed. No credential was printed or
  stored in repository sources; CLI account credential storage is separate from the empty project
  server-key configuration.
- **Components And Visual Changes:** No website component or visual change. The local helper keeps
  masked input and credential cleanup, checks both native exit codes and reports a safe failure stage.
- **SEO Impact:** None; public routes, metadata, schema, RFQ, sitemap and robots are unchanged.
- **Validation:** Independent authenticated project lookup passed. The old stderr/Stop behavior was
  reproduced as `NativeCommandError`; a corrected read-only query passed under Windows PowerShell.
  Local-helper parsing, hidden-input/cleanup, exit-code and no-mutation checks passed. No website
  build or database replay was required to establish this scoped authentication result.
- **Known Issues:** Account/organization, billing plan, existing schema and rollback owner remain
  unverified. No project linking, hosted migration preview, migration, pgTAP replay or shadow import
  has run. Provider health metadata is not hosted database parity.
- **Reusable Knowledge Added:** Treat native stderr separately from exit status in Windows
  PowerShell; restore strict handling and verify JSON/identity. Do not ask for another credential
  after independent authentication succeeds or link a database solely to silence a warning.
- **Deployment:** Local login and read-only remote metadata checks only. No push, merge, website
  deployment or hosted database write in this authentication batch.
- **Next Recommended Action:** Inspect remaining staging metadata/schema, record recovery ownership
  and review the exact migration dry-run before the already authorized Milestone 1 replay.

## 2026-09-03 - Replacement Staging Authorization And Local Token Handoff

- **Task:** Recorded the owner's replacement staging project and fresh explicit authorization;
  prepared a local masked-input authentication fallback after unsuccessful browser-login attempts.
- **Files Changed:** `README.md`, `docs/CODEX_GOAL.md`,
  `docs/operations/product-intelligence-console-milestone-1.md`,
  `knowledge-base/decisions/2026-09-03-product-intelligence-staging-replacement.md`,
  `knowledge-base/technical/console-validation-reproducibility.md` and `docs/CHANGELOG_AI.md`.
  Local-only `.env.product-intelligence.local` was updated and
  `.tmp/supabase-token-login.cmd` was added; both remain ignored by Git.
- **Data Changed:** Current authorized destination is `fdsvzuqixppsakukkrsf`, named
  `arcfort-product-intelligence-staging`, with Singapore and Free plan reported by the owner.
  `bdaucwemujiunpyptkpq` is superseded, not deleted. Authentication, hosted identity/schema checks,
  billing verification and rollback-owner confirmation remain outstanding. No canonical product,
  technical, compatibility, company or media records changed.
- **Components And Visual Changes:** No website components created, changed or removed. The local
  helper invokes the official CLI for login and read-only project lookup only.
- **SEO Impact:** None; no URL, canonical, metadata, schema, sitemap, robots or RFQ changes.
- **Validation:** PowerShell parser and local-helper safety checks passed. The local configuration
  matches the new reference/URL, has an empty server key and rejects writes with its disabled guard.
  Destination-guard regression tests passed; Git ignore rules protect both local files. The goal
  report regenerated without content changes, retaining existing media-evidence warnings. Full
  website build/lint/typecheck and hosted database tests were not rerun for this documentation and
  local-setup batch; no website runtime or database contract changed.
- **Known Issues:** CLI still reports no access token. The helper's successful credential flow is
  unverified until the owner supplies a token locally and the operator independently checks access.
  No migration preview, migration, pgTAP replay or shadow import has run on the replacement project.
- **Reusable Knowledge Added:** Destination changes require fresh scoped authorization even when
  project names match. Browser process startup and HTTP reachability do not prove authentication.
  Use local masked input, temporary environment transport and target-only metadata output; retain
  the CLI's native-storage/plaintext-fallback distinction without claiming unverified encryption.
- **Deployment:** Local preparation only; no push, merge, deployment, production connection or
  hosted database write was performed in this batch.
- **Next Recommended Action:** Complete local token login, authenticate the exact new project and
  inspect the migration dry-run before the approved staging replay. Do not resume the old project
  or begin Console Milestone 2.

## 2026-09-02 - Native Windows Supabase Login Recovery

- **Task:** Diagnosed the owner's screenshot: PowerShell blocked the temporary `.ps1` helper before
  Supabase login started. Replaced that local helper with a Command Prompt/native-executable path.
- **Files Changed:** `docs/operations/product-intelligence-console-milestone-1.md`,
  `knowledge-base/technical/console-validation-reproducibility.md` and `docs/CHANGELOG_AI.md`.
  Local-only `.tmp/supabase-login.cmd` replaces the removed `.tmp/supabase-login.ps1`; neither is
  tracked or deployed.
- **Data Changed:** None. The only authorized hosted destination remains `bdaucwemujiunpyptkpq`.
- **Components And Visual Changes:** None.
- **SEO Impact:** None; public URLs, content, schema and RFQ behavior are unchanged.
- **Validation:** Resolved and verified the installed Windows x64 native CLI executable. The new
  visible Command Prompt process remained live after launch. This does not prove authentication.
- **Known Issues:** Browser consent/local verification and authenticated project inspection remain
  necessary. No hosted migration or shadow import has run. No execution policy or trusted-publisher
  setting was relaxed.
- **Reusable Knowledge Added:** Distinguish shell script-policy failures from Supabase auth failures;
  use the installed native binary and keep all login codes local.
- **Next Recommended Action:** Finish login in the new terminal, verify the exact authorized project
  and inspect the migration dry-run before the approved shadow replay.

## 2026-09-02 - Named Staging Authorization And Modern Secret-Key Transport

**Task**

Recorded the owner's exact non-production project and migration/shadow-import authorization,
prepared a local-only destination configuration and corrected API-key transport for modern Supabase
secret keys while preserving legacy JWT behavior. Hosted execution still requires local login.

**Files Changed**

- `lib/supabase/product-intelligence-rest.ts` - modern opaque secret keys use `apikey` without a
  Bearer header; legacy service-role keys retain Bearer authentication and request-specific headers.
- `scripts/console/test-product-intelligence-rest.ts` - added mocked GET/PATCH/RPC transport checks
  for both key types, preserved mutation-filter tests and verified rejected operations never fetch.
- `.env.example` and `README.md` - documented the existing server-only variable's supported key types.
- `docs/CODEX_GOAL.md`, `docs/operations/product-intelligence-console-milestone-1.md`,
  `scripts/report-goal-progress.ts` and `docs/goal-progress-report.md` - recorded the named authorized
  target and changed the next action from project creation to authenticated verification.
- `knowledge-base/technical/console-validation-reproducibility.md` - retained key transport and
  separate authorization/login/API-credential boundaries.
- `docs/CHANGELOG_AI.md` - this record.
- Local-only `.env.product-intelligence.local` - non-secret target values, empty key and disabled
  write flag; ignored by Git and excluded from commits/deployments.
- Local-only `.tmp/supabase-login.ps1` - user-requested interactive login helper that keeps errors
  visible; it contains no credentials and is excluded from Git.

**Data Changed**

Owner-supplied operational target: `arcfort-product-intelligence-staging`, reference
`bdaucwemujiunpyptkpq`, Singapore, Free plan. The owner explicitly confirmed migration and shadow
import only in this non-production project. Region, billing/account and existing schema still need
authenticated verification. No product, technical, compatibility, company, media or public SEO data
changed; the shadow source revision remains `f185ebc9ebba875bc59141b872780297804fef894866108fa14d65bf995fc41b`.

**Components, Visual Changes And SEO Impact**

No public component, page, route or visual asset was created or removed. Public UI, URLs, canonical
metadata, structured data, sitemap, robots and RFQ behavior are unchanged.

**Validation**

- Destination and REST transport regression tests passed using synthetic keys and mocked fetch.
- Static migration validation passed for five migrations and 28 governed tables; deterministic
  shadow validation retained all 43 product records and existing evidence states.
- Full ESLint and typecheck passed. `npm run build` passed with 90 generated pages.
- A 408-file secret scan found no high-confidence secrets; `git check-ignore` confirmed the local
  environment file is excluded by `.env*.local`.
- The expected hosted API endpoint returned unauthenticated HTTP 401. This proves reachability only,
  not ownership, authenticated database health, applied migrations or remote parity.

**Known Issues**

Supabase CLI still reports no access token. The requested interactive login process was started and
later exited without a detected CLI credential; the cause is not established. The owner was asked
for the non-sensitive prompt/error, not a token or verification code. At the owner's request, a local
helper retried login in a verified live window; a later manually pasted command contained path typos,
so the owner received the shorter helper command. Hosted schema inspection,
dry-run, migration, pgTAP and shadow replay have not run. Modern key transport is unit-tested, not
yet authenticated against the hosted destination. Milestone 1 exit remains blocked on remote proof.

**Reusable Knowledge Added**

Modern secret keys are not JWTs. Project naming, owner approval, browser login, CLI login and project
API credentials are independent evidence states. A reachable host does not satisfy the hosted gate.

**Deployment**

No hosted database write, production connection, provider-permission change or production deployment.
The local-only write flag remains disabled. No database reset or existing-data deletion is authorized.

**Next Recommended Action**

Complete the local Supabase CLI login, verify only `bdaucwemujiunpyptkpq`, review its existing schema
and the migration dry-run, then perform the approved Milestone 1 shadow replay without publishing.

## 2026-09-02 - Milestone 1 CI Runtime Proof And Hosted Setup Handoff

**Task**

Completed reproducible validation of the committed Milestone 1 foundation, repaired two clean-CI
toolchain failures and documented the exact hosted staging setup still needed. This supersedes the
unrun-current-database status in the earlier same-day entry without rewriting that historical record.

**Files Changed**

- `package-lock.json` - narrowly repaired missing optional `@emnapi` dependency entries from the
  committed lock baseline; unrelated dependency versions were retained.
- `lib/supabase/database.types.ts` - regenerated formatting using locked Prettier `3.8.4`; no schema
  field, table, function or type semantics changed.
- `README.md`, `docs/CODEX_GOAL.md` and
  `docs/operations/product-intelligence-console-milestone-1.md` - recorded the verified CI candidate,
  separated Windows runtime failure from Linux proof and added owner-facing staging setup steps.
- `scripts/report-goal-progress.ts` and `docs/goal-progress-report.md` - replaced stale unrun-runtime
  wording with candidate-scoped evidence guidance and the hosted project as the next action.
- `knowledge-base/technical/console-validation-reproducibility.md` - retained locked-generation,
  minimal lock-repair and isolated-versus-hosted verification lessons.
- `docs/CHANGELOG_AI.md` - this record. The foundation file inventory is retained in the preceding
  Milestone 1 entries and commit `daab9f8` (59 files).

**Components And Visual Changes**

None. No public page, UI component, route, RFQ endpoint or visual asset was created, changed or removed.

**Data Changed**

No canonical product, company, technical, compatibility, media or SEO value changed. The shadow
source revision remains `f185ebc9ebba875bc59141b872780297804fef894866108fa14d65bf995fc41b`.
The progress report still distinguishes 43 structured records from zero strict verified SKUs.

**SEO Impact**

None. Public URLs, canonicals, metadata, schema, sitemap, robots and indexed content are unchanged.

**Validation**

- Committed and pushed foundation `daab9f8`, minimal lock repair `80347da` and formatter correction
  `6383171` to `codex/v2-industrial-brand-system` in PR #130.
- Run `33572913056` exposed missing optional dependencies during clean Linux `npm ci`; the next run
  `33590716692` passed quality and all 74 database tests but exposed generated-type formatting drift.
- Exact commit `6383171365fa1ae14904025789cf52ae9718c815` passed both jobs in
  [run 33591108612](https://github.com/18803076512/arcfort-website/actions/runs/33591108612).
- Direct logs prove reset from all five migrations, 74 pgTAP assertions, exact generated-type parity,
  two exact-row reconciliations across 17 imported tables and clean local-stack teardown.
- Full quality CI passed source/generated-data validation, secret scanning, RFQ and domain tests,
  lint, typecheck, production build and built link/image/snippet/performance audits.
- The documentation follow-up regenerated the goal report twice with identical output and passed
  company evidence validation, evidence-gate regression tests, focused lint, typecheck, formatting,
  `git diff --check` and a 408-file secret scan. It changes report wording only, not SQL, importer
  contracts or database fixtures.

**Known Issues**

- Milestone 1 exit remains `BLOCKED` pending a named, authorized hosted non-production Supabase
  project and exact parity replay. No project reference, CLI login or staging secrets are configured.
- The approved Docker Desktop upgrade to `4.89.0` from the official checksum-verified installer
  completed, but Windows still cannot access/rename the new `sailor-ingest.sock`. No factory reset,
  WSL removal, Windows feature change or reboot was performed. Linux CI is separate runtime proof.
- Automated Codex Security diff scanning remains unavailable as described in the previous entry;
  no automated semantic-scan pass is claimed.
- Product evidence gaps remain unchanged: no strict verified SKU, confirmed exact-SKU technical
  fact, confirmed compatibility or rights-approved exact main image. Representative company visuals
  are not factory evidence.

**Reusable Knowledge Added**

Added the validation reproducibility record and a safe owner-to-operator hosted setup handoff.
Reference-only data cannot become confirmed because infrastructure tests pass.

**Deployment**

The authorized branch push triggered successful automatic Vercel previews. The PR is not merged;
no production deployment, hosted Supabase write, provider-permission change or data-authority
cutover was made. Installing the approved Docker update changed only the local tool installation.

**Next Recommended Action**

Create and name the dedicated Supabase staging project, confirm its owner/region/plan/rollback owner,
configure credentials locally and review the migration dry-run before the authorized hosted replay.
Do not start Console Milestone 2 until staging parity is accepted.

## 2026-09-02 - Product Intelligence Milestone 1 Release-Audit Hardening

**Task**

Audited the exact uncommitted Product Intelligence Console V1 Milestone 1 candidate, closed four
fail-open or operational failure paths, reran all non-container quality gates and corrected the
documentation so the earlier 68-test runtime record is not presented as proof of the current
74-assertion working tree. This batch did not start Console UI or change the public data source.

**Files Changed**

- `lib/supabase/product-intelligence-config.ts` and
  `scripts/console/test-product-intelligence-config.ts` - restricted local writes to HTTP loopback
  destinations and retained exact project-reference matching for hosted staging.
- `lib/supabase/product-intelligence-rest.ts` and
  `scripts/console/test-product-intelligence-rest.ts` - rejected empty-filter `selectOne` and
  `update` operations so a caller cannot accidentally address an entire table.
- `scripts/console/apply-shadow-catalog.ts` - marked an import batch `FAILED` when any post-creation
  import, reconciliation or exact-parity step fails without masking the original error.
- `supabase/migrations/202608300003_product_intelligence_readiness.sql` and
  `202608310005_product_intelligence_workflow_guards.sql` - blocked readiness on unconfirmed legacy
  data, missing or unresolved technical evidence, compatibility conflicts, missing exact eligible
  main media and unapproved SEO; required at least one applicable critical field before verification;
  and aligned publisher SEO approval with RLS.
- `supabase/tests/database/product_intelligence_workflow_guards.test.sql` and
  `scripts/console/validate-product-intelligence-migrations.ts` - expanded fail-closed workflow
  coverage from 16 to 22 assertions and added static checks for the new gates.
- `package.json` and `.github/workflows/quality.yml` - added the REST guard test to the local and CI
  validation surfaces.
- `README.md`, `docs/CODEX_GOAL.md`,
  `docs/operations/product-intelligence-console-milestone-1.md`,
  `scripts/report-goal-progress.ts` and `docs/goal-progress-report.md` - separated historical runtime
  evidence from the current candidate and made fresh local replay the first next action.

**Components Changed**

- No public page, component, route, RFQ endpoint or browser bundle behavior changed.

**Data Changed**

- No canonical product, company, technical, compatibility, media or public SEO value changed.
- The deterministic shadow projection still contains 43 products and the same source revision
  `f185ebc9ebba875bc59141b872780297804fef894866108fa14d65bf995fc41b`.
- Two consecutive generations retained SHA-256
  `4D98BC4678F6C75FAF03D03BD569CAB3B1170276333C1F4C794456F1201909F7`.

**SEO Impact**

- No public URL, canonical, metadata, schema, sitemap, robots rule or indexable content changed.
- Shadow database readiness now requires an approved or published SEO record instead of treating a
  generated shadow record as publication approval.

**Validation**

- Console domain, destination, REST, migration and shadow validators passed; five migrations and 28
  governed tables were checked statically.
- Company evidence, product CSV, image, series, compatibility, technical, RFQ, promotion, search and
  SEO tests passed with only the already-governed media/evidence warnings.
- Secret scanning checked 407 repository text files and found no high-confidence secret pattern.
- Focused Prettier, ESLint, TypeScript, deterministic generated-artifact checks and `git diff
--check` passed.
- Next.js `15.5.22` production build passed with 90 generated pages. Built internal-link,
  product-image evidence, snippet and performance-budget audits also passed.
- The current PostgreSQL reset, 74 declared pgTAP assertions, generated-type drift check and double
  database import were not run because Docker Desktop `4.88.1` crashes before engine startup on the
  host's AF_UNIX runtime socket failure.
- Codex Security could not create a durable automated diff scan: the original Chinese path caused a
  GBK decode failure, and an equivalent ASCII-path working copy was incorrectly rejected as a bare or
  unresolved worktree before a `scanId` was created. Manual trust-boundary review and repository
  secret scanning were completed, but automated semantic-scan coverage remains unavailable.

**Known Issues**

- `$release-qa` status is `BLOCKED` because applicable database tests for the exact current candidate
  are unrun. No local commit was created.
- A named, authorized hosted non-production Supabase project and exact staging parity are still
  required before Milestone 2.
- Product and company evidence gaps remain unchanged: zero strict verified SKUs, zero confirmed
  compatibility relationships, zero confirmed exact-SKU technical facts, and zero rights-approved
  exact main product images.

**Reusable Knowledge Added**

- Recorded destination-label bypass, empty-filter mutation, incomplete-batch status, vacuous critical
  verification and shadow-SEO approval as required regression cases for later Console work.
- Recorded that historical database evidence is candidate-specific and cannot validate later SQL or
  test edits.

**Deployment**

- None. No commit, push, merge, hosted database write, public deployment or provider setting changed.

**Next Recommended Action**

- Restore a Docker-compatible local runtime, then run database reset, all 74 pgTAP assertions,
  generated-type drift validation and two exact-row shadow imports for this same candidate before
  creating the local Milestone 1 commit.

## 2026-09-01 - Company Evidence Governance And Goal Progress Baseline

**Task**

Added fail-closed company-claim and company-media governance, recorded durable company, search and
RFQ operating baselines, and generated a deterministic Goal progress report for the 100, 300, 500
and 1,000 verified-SKU milestones. This batch improves evidence control without publishing new
claims or starting Product Intelligence Console Milestone 2.

**Files Changed**

- `data/evidence/company-claims.csv` and `data/assets/company-media-assets.csv` - created canonical
  claim and company-media evidence registries.
- `scripts/company-evidence-utils.ts`, `scripts/validate-company-evidence.ts` and
  `scripts/test-company-evidence.ts` - added governed parsing, fail-closed validation and negative
  evidence-state tests.
- `scripts/report-goal-progress.ts` and `docs/goal-progress-report.md` - added a deterministic Goal
  baseline report and milestone-gap calculations.
- `knowledge-base/company/company-profile-evidence.md`,
  `knowledge-base/seo/search-console-baseline.md` and
  `knowledge-base/sales/rfq-delivery-and-qualification.md` - retained reusable operating evidence
  outside chat history.
- `AGENTS.md`, `docs/CODEX_GOAL.md`, `docs/CONTENT_RULES.md`, `docs/QA_CHECKLIST.md` and `README.md` -
  documented the new sources of truth, publication gates and operating commands.
- `package.json` and `.github/workflows/quality.yml` - added company-evidence validation, negative
  tests and Goal-report drift detection to the local and CI workflows.

**Components Changed**

- No public component, page, route or RFQ behavior changed.

**Data Changed**

- Registered 22 company claims: 16 Level A confirmed claims are approved and six unsupported claim
  topics remain explicitly blocked.
- Registered three current site visuals as representative legacy references; none is approved as
  real company, factory, production, inspection, packing or shipment evidence.
- Recorded the current structured baseline: 43 products, zero strict verified SKUs, 15 governed
  technical facts with zero confirmed values, four reference relationships with zero confirmed
  relationships, 46 product-image assets with zero search-eligible exact main images, and 589 series
  component facts including 14 unresolved conflicts.

**SEO Impact**

- No public URL, canonical, metadata, schema, sitemap, robots rule or indexable content changed.
- Preserved the Search Console baseline of eight clicks, 422 impressions and 1.90% CTR for
  2026-06-26 through 2026-08-09 as evidence for later acquisition decisions.

**Validation**

- Company evidence validation passed with expected warnings for three representative-only visuals.
- Negative evidence tests passed and proved that weak-source claims, generated company visuals,
  unresolved conflicts and duplicate claim IDs fail closed.
- Product validation, canonical image-asset validation, Console domain/config/migration validation,
  deterministic shadow validation, Goal-report determinism, Prettier, ESLint, TypeScript, secret
  scanning, `git diff --check` and the Next.js production build passed. The build generated 90 pages.

**Known Issues**

- Product Intelligence Console Milestone 1 still requires exact-parity replay in a named,
  authorized hosted non-production Supabase project before Milestone 2 may begin.
- The local Docker Desktop engine currently returns HTTP 500 after a Windows/WSL socket failure, so
  the final local generated-database-type drift rerun could not be repeated in this batch. Previous
  clean local migration, pgTAP and generated-type evidence remains recorded.
- Forty-three legacy product-image references still require usage-rights review, two duplicate image
  content groups remain, and no exact main product image is search eligible.
- No technical fact, compatibility relationship or company/factory image has yet passed its strict
  publication gate. Owner-side RFQ inbox delivery, credential rotation, GA4 and Search Console
  sitemap evidence also remain unconfirmed.

**Reusable Knowledge Added**

- Added canonical company-claim and company-media registries, durable company/SEO/RFQ evidence
  notes, and a reproducible Goal progress report suitable for CI drift checks.

**Deployment**

- None. No hosted database, public website, provider account or production configuration changed.

**Next Recommended Action**

- Authorize a dedicated hosted non-production Supabase project for Milestone 1 parity replay, then
  collect Level A 15AK technical evidence and rights-cleared exact product/company photography.

## 2026-08-31 - Product Intelligence Local Runtime And Idempotent Import Proof

**Task**

Installed and stabilized the local Docker/WSL runtime, executed the complete Supabase Milestone 1
schema, corrected runtime-only import and authorization defects, generated official database types
and proved the deterministic shadow import can reconcile twice with exact source-field parity.

**Files Changed**

- `scripts/console/build-shadow-catalog.ts` and `validate-shadow-catalog.ts` - deduplicated identical
  technical-evidence links, rejected duplicate composite links and validated SEO product subjects.
- `scripts/console/apply-local-shadow-catalog.ts` - replaced the Windows shell wrapper with a direct,
  argument-safe Node invocation of the pinned Supabase CLI.
- `lib/domain/catalog/shadow-catalog.ts` - aligned shadow SEO records with the database
  `entity_type` contract.
- `lib/supabase/product-intelligence-rest.ts` - accepted successful empty PostgREST responses and
  used a TypeScript-compatible explicit class field; added paginated reads and filtered updates for
  exact import reconciliation.
- `lib/domain/catalog/shadow-parity.ts` and `scripts/console/apply-shadow-catalog.ts` - added
  deterministic per-row, per-source-field parity across all 17 imported tables and fail-closed batch
  status when destination drift is detected.
- `scripts/console/sync-database-types.ts`, `package.json` and `.github/workflows/quality.yml` - added
  generated-type drift detection and made CI prove two consecutive exact-parity imports.
- `lib/supabase/product-intelligence-config.ts`, `.env.example` and
  `scripts/console/test-product-intelligence-config.ts` - required the authorized staging project
  reference to match the direct HTTPS destination before a hosted shadow write can begin.
- `lib/supabase/database.types.ts` - generated the full TypeScript schema from the verified local
  PostgreSQL database.
- `supabase/migrations/202608300002_product_intelligence_security.sql`,
  `202608300003_product_intelligence_readiness.sql` and
  `202608310005_product_intelligence_workflow_guards.sql` - supported current JSON JWT claims,
  corrected enum reconciliation and allowed controlled service-role lifecycle validation.
- `supabase/tests/database/` - strengthened immutable-evidence coverage and added the service-job,
  JWT-claims, reconciliation and idempotent-upsert permission tests.
- `supabase/product-catalog-schema.sql`, `docs/supabase-product-catalog-setup.md` and
  `docs/product-data-workflow.md` - fail-closed the superseded schema prototype and redirected old
  setup instructions to the versioned Product Intelligence migrations.
- `.gitignore`, `README.md`, `docs/CODEX_GOAL.md` and this operations runbook - recorded the verified
  local state and retained hosted parity gate.

**Components Changed**

- No public component, page or route changed. Milestone 2 Console UI was not started.

**Data Changed**

- Created only an isolated local shadow database. It contains 43 products, 604 technical values,
  617 technical-evidence links, 43 SEO rows and 46 media rows for the deterministic source revision.
- Preserved all 14 `DATA_CONFLICT` facts and zero confirmed technical, compatibility or
  search-eligible media states. Canonical repository data and the public website remain unchanged.

**SEO Impact**

- None. No public URL, metadata, schema, canonical, sitemap, robots rule or indexable content changed.

**Validation**

- Docker Desktop `4.88.1`, Engine `29.7.2` and WSL `2.7.12.0` ran the isolated local stack.
- `supabase db reset --local` applied all five migrations and seed data successfully.
- Five pgTAP files passed all 68 schema, RLS, lifecycle, workflow and service-job tests.
- The complete shadow import reconciled twice at revision `f185ebc9ebba`, comparing all governed
  source fields across 17 imported tables and proving current-baseline idempotency.
- A synthetic unexpected SEO row passed aggregate reconciliation but was rejected by exact-row
  parity; the importer exited non-zero and marked the batch `FAILED`. A clean reset and two imports
  then passed again.
- The deprecated schema draft failed closed and created no legacy product table.
- Generated database types match the clean migrated schema through the automated drift check.
- Catalog-domain, static migration, deterministic shadow, ESLint, TypeScript, secret scan and the
  Next.js production build all pass; the build generated 90 pages.

**Known Issues**

- The full Milestone 1 exit remains blocked until this batch is reviewed/committed and the exact
  snapshot reconciles in a named, dedicated hosted non-production Supabase project.
- Windows build `26200` currently needs Docker AI/inference disabled on this workstation because of
  an upstream AF_UNIX socket failure. Renamed stale socket directories were retained outside the
  repository and were not deleted.
- Existing product evidence blockers remain unchanged: zero confirmed technical facts, zero
  confirmed compatibility and zero search-eligible exact-product media.

**Reusable Knowledge Added**

- PostgREST service jobs must read `request.jwt.claims` as well as the legacy single-role setting.
- Shadow link tables require deterministic composite-key deduplication before PostgREST upsert.
- Importers must prove both clean first-run reconciliation and a second idempotent run.
- Aggregate counts are insufficient migration evidence; imported source columns need deterministic
  multiset parity so status changes, duplicates and unexpected rows cannot hide behind equal counts.
- A staging label is not destination evidence; guarded writes must also match the exact authorized
  project reference to the direct service hostname.
- Superseded executable database drafts must remain fail-closed and cannot coexist as an alternate
  installation path beside the governed migration chain.

**Deployment**

- Local development only. No hosted Supabase, production database, website deployment, DNS or
  provider configuration was changed.

**Next Recommended Action**

- Review and commit this batch, then name and explicitly authorize one dedicated Supabase staging
  project for dry-run, migration replay, pgTAP and shadow reconciliation parity.

## 2026-08-31 - Product Intelligence Console V1 Milestone 1 Repository Foundation

**Task**

Implemented the approved D0-D7 Milestone 1 data foundation for Product Intelligence Console V1.
Added a versioned Supabase schema, human verification and lifecycle guards, versioned release QA,
forced RLS, private evidence storage policies, a deterministic repository-to-database shadow
projection, guarded import and reconciliation tooling, database tests and CI coverage. The existing
repository remains canonical and the public website continues to use its current static product
adapters.

**Files Changed**

- `supabase/config.toml`, `supabase/seed.sql`, `supabase/migrations/` and `supabase/tests/database/`
  - added the local database configuration, 28-table governed schema, five
    security/readiness/storage/workflow migrations and pgTAP schema, lifecycle, RLS and workflow
    tests.
- `lib/domain/catalog/` - added lifecycle, verification and deterministic shadow-catalog domain
  logic.
- `lib/supabase/` - added the Milestone 1 import contract, guarded environment configuration and
  server-only REST transport.
- `scripts/console/` - added shadow generation, validation, guarded apply/reconciliation, local
  apply, domain tests and static migration validation.
- `generated/console/product-intelligence-shadow-v1.json` - added the deterministic, private
  repository shadow snapshot.
- `.env.example`, `.gitignore`, `package.json`, `package-lock.json` and
  `.github/workflows/quality.yml` - documented isolated Product Intelligence variables, pinned the
  Supabase CLI and added local/CI validation commands.
- `docs/product-intelligence-console-v1-architecture.md`,
  `docs/operations/product-intelligence-console-milestone-1.md`, `docs/CODEX_GOAL.md`, `README.md`
  and `knowledge-base/decisions/2026-08-30-product-intelligence-console-v1-foundation.md` - recorded
  the approved decisions, authority boundary, operations, rollback and milestone exit gates.

**Components Changed**

- No public website component or route changed.
- Added backend domain modules and operational commands only; the protected Console UI remains a
  Milestone 2 concern.

**Data Changed**

- Generated a non-public shadow projection for 43 canonical CSV products, 6 categories, 10 series,
  589 component facts, 15 exact-SKU technical facts, 4 compatibility relationships and 46 governed
  media assets.
- Preserved 14 `DATA_CONFLICT` component facts, zero confirmed technical facts, zero confirmed
  compatibility relationships and zero search-eligible assets. No reference evidence was promoted.
- Did not write to a local, staging or production database and did not change canonical product,
  company, RFQ or publication data.

**SEO Impact**

- None. No public URL, canonical, metadata, schema, internal link, sitemap, robots rule or indexable
  content changed. The public site has no runtime dependency on the new database.

**Validation**

- Passed full ESLint and TypeScript checks.
- Passed product CSV, series component, technical evidence, compatibility, media asset, local image
  triage, secret, catalog-domain, migration and shadow reconciliation validations. All migration and
  pgTAP SQL files also passed PostgreSQL syntax parsing.
- Passed the production Next.js build with 90 generated pages, the built internal-link and SEO
  audits, and the existing performance budgets.
- The deterministic shadow baseline contains 43 products and source revision
  `f185ebc9ebba875bc59141b872780297804fef894866108fa14d65bf995fc41b`.
- Supabase CLI `2.116.0` parsed the project configuration. Database reset, pgTAP execution, official
  type generation and an actual shadow write were not run because this host has no Docker/Podman
  runtime and no named hosted non-production project was authorized.
- `$release-qa` result for the Milestone 1 exit is `BLOCKED`: repository checks pass, but database
  runtime and hosted shadow-parity evidence are applicable critical gates and remain unverified.

**Known Issues**

- Milestone 1 has not met its runtime exit gate until migrations and pgTAP tests pass in a real local
  stack, CLI database types are reviewed and the snapshot reconciles in a named hosted
  non-production Supabase project.
- Three SKUs remain `needs_photo`; 43 legacy public reference assets still need explicit usage-rights
  confirmation, two image groups reuse identical content, and 73 local candidates have neither
  approved website rights nor confirmed exact-product identity.
- Four legacy starter records remain in generated `lib/data/products.ts` but not in the canonical
  product CSV. They remain draft-only and were deliberately excluded from the shadow baseline.
- The production dependency audit still reports one moderate and three high advisories in the
  existing Next.js/PostCSS/Sharp/Nanoid tree. A framework-major upgrade is outside this controlled
  data-foundation batch and must be assessed separately.

**Reusable Knowledge Added**

- The repository now has an approved shadow-authority boundary, explicit catalog lifecycle,
  field-level evidence model, compatibility evidence model, append-only audit strategy, private
  media policy and deterministic import/reconciliation contract.
- `docs/operations/product-intelligence-console-milestone-1.md` is the runbook for local and hosted
  non-production verification without exposing service-role credentials or changing the public
  catalog.

**Next Recommended Action**

- Start Docker Desktop/Podman for an isolated local Supabase run, then execute database reset,
  pgTAP tests, local shadow reconciliation and CLI type generation. After local evidence passes,
  name and authorize one dedicated hosted non-production Supabase project for the same replay.

## 2026-08-30 - Product Intelligence Console V1 Architecture Proposal

**Task**

Inspected the current website, product pipeline, evidence registries, media governance, Supabase
drafts, authentication state, deployment flow and operational checks. Produced an architecture-first
proposal for a protected Product Intelligence Console V1 and stopped before implementation as
required.

**Files Changed**

- `docs/product-intelligence-console-v1-architecture.md` - recorded the current-state audit,
  reusable systems, refactoring boundaries, proposed data model, authentication and publication
  architecture, migration/rollback plan, milestones, risks and owner decision gates.
- `docs/CODEX_GOAL.md` - added the proposal to the canonical source map without changing the current
  source-of-truth boundary.
- `docs/CHANGELOG_AI.md` - recorded this architecture milestone.

**Data Changed**

- No company, product, technical, compatibility, packaging, media, SEO or RFQ record changed.
- No database, Supabase project, authentication account, release candidate or publication state was
  created.

**SEO Impact**

- None. No public route, canonical, metadata, schema, internal link, sitemap, robots rule or
  indexable content changed.

**Known Issues**

- The current Goal Mode still prioritizes company and 15AK evidence before a database backend. The
  proposed Console V1 implementation phase requires an explicit owner decision and a dated Goal
  Mode decision before code or schema work begins.
- Supabase, console placement, authentication, authority transition, release projection, media
  storage and environment decisions remain proposals pending owner approval.
- All 43 product records remain `needs_review`; current governed technical, compatibility and media
  evidence still contains no confirmed technical fact, confirmed relationship or search-eligible
  exact-product image.
- The existing `supabase/product-catalog-schema.sql` is not sufficient for Console V1 and must not be
  applied as the approved schema.

**Reusable Knowledge Added**

- The repository now has one architecture proposal explaining how to preserve the current static
  website and evidence gates while introducing a central database, human approvals, audit history,
  private previews and immutable release snapshots.
- The proposed migration keeps repository sources canonical during shadow mode and limits the first
  authority cutover to an owner-approved 15AK scope.

**Next Recommended Action**

- Resolve decisions D0-D7 in `docs/product-intelligence-console-v1-architecture.md`, record the
  approved Goal Mode phase, then implement Milestone 1 only: versioned schema, RLS tests,
  audit/lifecycle foundations and a read-only shadow import.

## 2026-08-30 - Core Workflow Skill System

**Task**

Created seven repository-scoped ArcFort Weld workflow skills for governed product ingestion,
technical verification, compatibility mapping, product media, publication preparation, SEO
architecture and final release QA. Defined explicit handoff contracts, mutation boundaries,
approval gates and stop conditions without publishing or changing any product.

**Files Changed**

- `.agents/skills/product-data-ingestion/SKILL.md` - defined evidence-preserving ingestion for
  spreadsheets, PDFs, technical sheets, measurements and product lists.
- `.agents/skills/technical-verification/SKILL.md` - defined field-level verification statuses and
  source requirements.
- `.agents/skills/compatibility-mapping/SKILL.md` - defined governed compatibility relationships and
  evidence thresholds.
- `.agents/skills/product-media-manager/SKILL.md` - defined SKU media roles, rights, exact-match and
  geometry-protection controls.
- `.agents/skills/product-publishing/SKILL.md` - defined preparation and explicitly approved publish
  modes using only publishable verified inputs.
- `.agents/skills/seo-architecture/SKILL.md` - defined intent, URL ownership, internal linking and
  cannibalization controls.
- `.agents/skills/release-qa/SKILL.md` - defined the final `PASS`, `PASS_WITH_WARNINGS` and `BLOCKED`
  release gate.
- `docs/SKILLS_INDEX.md` - indexed skill triggers, inputs, outputs, mutation rights, publication
  rights, approval requirements and handoffs.
- `scripts/validate-core-skills.ts` and `package.json` - added a dependency-free structural skill
  validation command.
- `AGENTS.md`, `docs/CODEX_GOAL.md` and `docs/QA_CHECKLIST.md` - connected repository skills to the
  permanent workflow, canonical source map and QA selection rules.
- `docs/CHANGELOG_AI.md` - recorded this controlled setup batch.

**Data Changed**

- No company fact, product record, technical value, compatibility relationship, media assignment,
  publication status or database record changed.

**SEO Impact**

- No public URL, metadata, schema, internal link, Sitemap entry, robots rule or indexable page
  changed. The SEO skill now protects these surfaces in future architecture work.

**Known Issues**

- The optional external `skill-creator` quick validator requires PyYAML, which is not present in the
  bundled Python runtime. The repository validator covers the required frontmatter, sections,
  contracts, index links and domain-specific controls without adding a project dependency.
- The skills define controlled capabilities only; no external database connector or publishing
  transport is granted by them.

**Reusable Knowledge Added**

- Repository-local skills live under `.agents/skills/` and are invoked explicitly with
  `$skill-name` or selected automatically from precise trigger descriptions.
- Workflow ownership is now explicit: ingestion owns candidate structure, technical verification
  owns facts, compatibility mapping owns relationships, media management owns assets, SEO owns
  search architecture, publishing assembles approved inputs and release QA owns the final verdict.

**Next Recommended Action**

- Use `$product-data-ingestion` on one bounded, evidence-backed factory product sheet and keep the
  resulting records in review state; do not publish until the downstream verification, media and QA
  gates pass.

## 2026-08-30 - Permanent Repository Rules Harmonization

**Task**

Reviewed the permanent repository rules against Goal Mode and the active knowledge-base decisions.
Established one consistent pre-task reading order, document ownership model, autonomy and approval
boundary, product-data prohibition list, QA selection model and change-log contract.

**Files Changed**

- `AGENTS.md` - added Goal Mode authority, mandatory pre-task inspection, explicit document
  responsibilities, safe autonomy, approval boundaries, production safety, knowledge retention and
  the required change-log fields.
- `docs/CODEX_GOAL.md` - aligned its hierarchy with the permanent repository rules and decision
  records.
- `docs/DESIGN_SYSTEM.md` - clarified its visual-only ownership and Goal Mode reading prerequisites.
- `docs/CONTENT_RULES.md` - clarified its content/data ownership and expanded the permanent
  no-invention list.
- `docs/QA_CHECKLIST.md` - added scope-based check selection, Goal Mode/knowledge reading, duplicate
  SKU/slug gates, critical-data checks and reusable-knowledge reporting.
- `docs/CHANGELOG_AI.md` - defined the mandatory future entry schema and recorded this task.

**Data Changed**

- No company fact, product record, technical value, compatibility relationship, image state, route
  or publication status changed.

**SEO Impact**

- None. No public URL, metadata, structured data, internal link, Sitemap entry, robots rule or
  indexable content changed.

**Known Issues**

- The rules intentionally reference future company, SEO and sales knowledge-base areas that remain
  to be created in the next evidence-infrastructure phase.
- Existing historical change-log entries use earlier schemas and were left unchanged.

**Reusable Knowledge Added**

- The repository now defines where each rule belongs, what every substantial task must read, which
  actions are autonomous and which require approval, and how validation must match the changed
  surface.

**Next Recommended Action**

- Create the governed company-claim and company-media evidence registries defined in
  `docs/CODEX_GOAL.md`, then complete the existing 15AK Level A evidence intake.

## 2026-08-30 - Codex Goal Mode Initialization

**Task**

Inspected the repository architecture, product and media governance, knowledge base, SEO system,
RFQ dependencies and current evidence baseline. Added one long-term Goal Mode document that connects
future work to a verified product-data, compatibility, media, acquisition and sales-support system.

**Files Changed**

- `docs/CODEX_GOAL.md` - recorded the long-term operating goal, canonical source map, current
  evidence baseline, staged SKU milestones, infrastructure gaps, execution boundaries and next
  evidence setup phase.
- `docs/CHANGELOG_AI.md` - recorded this initialization batch.

**Components Changed**

- No public component, route, RFQ handler, data adapter or deployment setting changed.

**Data Changed**

- No company fact, product record, technical value, compatibility relationship, image assignment or
  publication status changed.
- The baseline documents 43 products, 40 active products, three drafts, zero confirmed technical
  facts, zero confirmed compatibility relationships and zero exact search-eligible product images.

**Visual Changes**

- None.

**SEO Impact**

- None. No URL, metadata, structured data, Sitemap entry, robots rule or public content changed.

**Known Issues**

- Verified product and company evidence remains the principal acquisition constraint.
- The knowledge base has no dedicated company, SEO or sales area yet.
- Company media has no canonical evidence registry.
- RFQ inbox placement, credential rotation, DMARC, GA4 conversion evidence and Search Console
  submission still require owner-side confirmation.

**Next Recommended Step**

- Build the governed company-claim and company-media registries, then complete the existing 15AK
  factory confirmation and exact-image intake before another major public-site phase.

## 2026-08-29 - P0 MIG Local Image Lineage Extension

**Task**

Extended the P0 product-image provenance audit beyond repository history by comparing the unresolved
contact-tip and MB15-nozzle assets with available local image archives. Recorded only reproducible
file-lineage evidence and kept ownership, usage-rights and exact-product gates unchanged.

**Files Changed**

- `data/assets/product-image-assets.csv` - recorded the older local source filename, file hash and
  review date for the three shared contact-tip references.
- `data/evidence/local-product-image-triage.csv` - attached the same local-lineage evidence to the
  unassigned repository contact-tip candidate.
- `knowledge-base/assets/p0-repository-image-lineage.md` - documented the local exact-hash and
  perceptual-hash method, the contact-tip match and the bounded no-match result for the nozzle set.
- `lib/data/product-image-assets.ts` and `docs/product-image-tasks.csv` - regenerated from canonical
  evidence after validation.
- `docs/CHANGELOG_AI.md` - recorded this evidence batch.

**Components Changed**

- No public component, route, RFQ handler or deployment setting changed.

**Data Changed**

- The historical contact-tip image now has a traceable local source filename (`15AK导电嘴.png`),
  750 x 750 PNG dimensions, SHA-256 fingerprint and older file timestamp.
- The three contact-tip asset records remain `unknown`, `needs_confirmation`,
  `product_family_reference` and `legacy_reference`.
- No credible external source copy was found for the MB15 gas-nozzle main or gallery images. Their
  evidence states remain unchanged.

**Visual Changes**

- None. No image file or public rendering changed.

**SEO Impact**

- None. Legacy references remain excluded from Open Graph, Product structured data and image sitemap
  projection.

**Known Issues**

- Source ownership and website-use rights for all four P0 main images remain unresolved.
- The shared contact-tip image does not prove the 0.8 mm, 1.0 mm or 1.2 mm variant.
- The gas-nozzle images do not prove exact MB15 identity.

**Next Recommended Step**

- Capture or obtain company-authorized exact-product views for the four P0 SKUs, including labels or
  controlled sample/drawing evidence, then record owner, usage basis, reviewer and date before any
  search-eligibility upgrade.

## 2026-08-29 - Product Main-Image Evidence Reconciliation

**Task**

Corrected the internal readiness language that previously treated the product CSV's
`own_photo`/`supplier_photo` workflow states as reviewed image evidence. Both product and acquisition
reports now use the canonical image asset registry to distinguish a retained public reference from
a rights-approved, exact-product, search-eligible main image.

**Files Changed**

- `scripts/product-image-readiness-utils.ts` - added one shared, evidence-complete main-image
  assessment with explicit missing controls.
- `scripts/product-image-asset-utils.ts` - allowed report callers to bind asset validation to an
  explicit product CSV instead of silently falling back to the default source.
- `scripts/test-product-image-readiness.ts` - added regression coverage for exact, legacy,
  incomplete, unregistered and missing-file states.
- `scripts/report-product-readiness.ts` and `docs/product-readiness-report.md` - reconciled CSV and
  asset-registry states and generated the active-SKU evidence gap queue.
- `scripts/report-acquisition-readiness.ts` and `docs/acquisition-readiness-report.md` - replaced
  ambiguous image readiness counts with registered-public, retained-legacy and search-eligible exact
  main-image counts.
- `package.json` and `.github/workflows/quality.yml` - added the image-readiness regression gate.
- `README.md` and `docs/QA_CHECKLIST.md` - documented the evidence boundary and required check.
- `docs/CHANGELOG_AI.md` - recorded this batch.

**Components Changed**

- No public page, route, component, RFQ handler or deployment setting changed.

**Data Changed**

- No product fact, image file, image assignment, rights state or publication state changed.
- The generated reports now state that all 40 active products retain registered legacy-reference
  main images, zero active products have search-eligible exact main images and three draft main
  images remain blocked.
- The product report lists the specific missing controls for each active SKU without upgrading any
  evidence state.

**Visual Changes**

- None on the public website.

**SEO Impact**

- No URL, metadata, structured data, sitemap entry, image path or indexation state changed.
- The corrected internal evidence counts reduce the risk of treating family-reference imagery as
  exact-product image-search evidence in a later publication decision.

**Validation**

- Product main-image classification tests passed for exact, legacy, incomplete, unregistered and
  missing-file cases.
- Product and acquisition reports regenerated from 43 products and 46 governed image assets.
- Product CSV, product-file, canonical image-asset and 73-file local-triage checks passed. The three
  existing draft-image warnings and 43 legacy-rights warnings remain intentionally visible.
- ESLint, TypeScript and the 350-file repository secret scan passed.
- Static SEO, built internal links across 80 HTML and two dynamic source pages, snippet hygiene and
  performance budgets passed.
- The Next.js production build passed with 90 generated pages.

**Known Issues**

- Zero active products currently have a rights-approved, exact-product, search-eligible main image.
- Four active main images have unknown provenance; three draft products remain blocked for dedicated
  exact-product images.
- No product data status, compatibility status or OEM status is confirmed yet.

**Next Recommended Step**

- Collect company-owned exact-product main images for the four active unknown-provenance SKUs and the
  three blocked draft SKUs, then record source, rights, exact match, reviewer and date before any
  registry upgrade.

## 2026-08-29 - Bounded Production Health Retries And DNS Evidence

**Task**

Reduced false production-health incidents by adding bounded retries for read-only live SEO and
DNS-over-HTTPS checks, while preserving final HTTP failures as blocking results. Refreshed the
non-sensitive acquisition evidence from live RFQ, SEO, security-header and public email-DNS checks.

**Files Changed**

- `scripts/live-audit-fetch.ts` - added the shared read-only retry, per-attempt timeout, response-body
  consumption and bounded backoff implementation.
- `scripts/test-live-audit-fetch.ts` - added local transport/status retry tests without contacting
  production.
- `scripts/audit-live-seo.ts` - added bounded retries, lower concurrency, retry metrics and an early
  terminal-failure budget.
- `scripts/audit-email-domain.ts` - routed DNS-over-HTTPS checks through the same retry boundary.
- `package.json` and `.github/workflows/quality.yml` - added `test:live-audit` and its CI gate.
- `docs/operations/acquisition-production-evidence.json`,
  `scripts/report-acquisition-readiness.ts` and `docs/acquisition-readiness-report.md` - recorded and
  projected the 2026-08-29 production and sender-domain evidence.
- `README.md`, `docs/launch-checklist.md` and `docs/QA_CHECKLIST.md` - documented retry controls,
  operational limits and email-authentication review.
- `docs/CHANGELOG_AI.md` - recorded this batch.

**Components Changed**

- No public page, component, route, RFQ handler or deployment configuration changed.

**Data Changed**

- Recorded successful read-only checks for production RFQ readiness, 88 Sitemap URLs and required
  security headers on 2026-08-29.
- Recorded public DKIM, SPF and custom MAIL FROM MX as present.
- Recorded DMARC as confirmed missing. No DNS record was created or modified.
- Mailbox placement, Resend credential rotation, GA4, Search Console submission and image rights
  remain unconfirmed.

**Visual Changes**

- None.

**SEO Impact**

- No public metadata, canonical, structured data, Sitemap entry or indexed page changed.
- The live SEO monitor can now recover from limited network or retryable HTTP failures without
  masking a deterministic or persistent production error.

**Validation**

- Local bounded-retry tests passed for transient `503`, connection reset, response-body timeout,
  non-retryable `404`, persistent `503` and non-read-only method protection.
- Live SEO passed across 88 Sitemap URLs and 43 Sitemap images after two transient retries.
- Email-domain audit verified DKIM, SPF and custom MAIL FROM MX; DMARC remained the only DNS warning.
- Production RFQ status and live security-header checks passed without sending an inquiry or email.
- ESLint, TypeScript, the repository secret scan and the Next.js production build passed; the build
  generated 90 pages.
- Built internal links, snippet hygiene and performance budgets passed. The live SEO audit recorded
  zero terminal request failures.

**Known Issues**

- DMARC is absent at `_dmarc.arcfortweld.com` and requires an approved DNS change.
- Actual sales/buyer inbox placement and exposed Resend credential rotation remain externally
  unconfirmed.
- GA4 is inactive; Search Console HTML verification is absent and DNS-based ownership remains
  externally unconfirmed.

**Next Recommended Step**

- After operator approval, add a monitoring-mode DMARC record, rerun the email-domain audit and then
  confirm one controlled RFQ reference in both the sales and buyer-confirmation inboxes.

## 2026-08-29 - Six-Series MIG/MAG Factory Evidence Workbook

**Task**

Regenerated the private MIG/MAG factory-review workbook from the canonical series confirmation,
image-intake and conflict queues so 602 can be reviewed in the same controlled surface without
weakening its blocked catalog-identity boundary.

**Files Changed**

- `README.md` - updated the private workbook scope and current queue totals.
- `docs/operations/mig-mag-series-evidence-handoff.md` - documented the six-series workbook,
  per-series counts, 602 conflict handling and controlled return procedure.
- `knowledge-base/products/mig-mag-series-evidence-registry.md` - synchronized the long-term series
  evidence record with the refreshed workbook.
- `docs/QA_CHECKLIST.md` - added a reusable factory-review workbook reconciliation gate.
- `docs/CHANGELOG_AI.md` - recorded this batch.
- `outputs/019eb6d1-0ad6-7fd1-b285-3ffd5cf0b73d/ArcFort-Weld-MIG-MAG-Series-Evidence-Intake.xlsx`
  - refreshed the ignored local reviewer artifact; it is not tracked or published.

**Components Changed**

- No website component, route or public download changed.

**Data Changed**

- The workbook now projects six governed queues: 143 component candidates, 218 image requests and
  14 controlled source conflicts.
- Added the existing 22 602 candidates, 37 image requests and one identity conflict to the private
  reviewer surface.
- No canonical CSV value, SKU, technical fact, relationship, product image status or publication
  state changed.

**Visual Changes**

- The five-sheet workbook retains industrial-blue hierarchy, wrapped technical cells, frozen review
  headers, restrained input highlighting and visible blocked/conflict states.
- The 602 rows use the same controlled review formatting as the existing series and include a clear
  page-identity warning.

**SEO Impact**

- None. The workbook remains private and ignored. No product page, series route, metadata, structured
  data, sitemap entry or RFQ claim changed.

**Validation**

- Workbook verification passed for six series, 143 candidates, 218 image requests and 14 conflicts;
  formulas, data validation, queue totals and visible 602 blocked states were checked against the
  canonical queues.
- Series component validation passed for 589 facts, 189 candidates, 276 image requests and all seven
  confirmation/image-intake file pairs with no errors or warnings.
- Product-series evidence validation passed with ten reviewed catalog records: zero published, nine
  in evidence review and one blocked.
- Compatibility validation retained four reference-only relationships, zero confirmed
  relationships and no 602 public relationship.
- MIG/MAG RFQ and SEO audits passed; the SEO audit retained 40 indexable products, six categories and
  zero public series pages.
- ESLint, TypeScript, repository secret scanning and the Next.js production build passed. The build
  generated 90 pages.

**Known Issues**

- The workbook still contains no factory-confirmed candidate responses or approved exact-product
  images.
- The 501D/602 page-identity conflict is unresolved and 602 remains `blocked` / `DATA_CONFLICT`.
- Returned workbooks require stable-ID, field-by-field repository reconciliation; direct import is
  intentionally prohibited.

**Next Recommended Step**

- Have the factory or product owner resolve the 602 page identity with a controlled record, drawing,
  approved sample, verified reference or confirmed measurement before reviewing its component and
  image rows for SKU creation.

## 2026-08-21 - V2 Phase 7 Product Image Asset Governance

**Task**

Created a canonical product-image asset registry and evidence gate so file existence, visual match,
source, ownership, usage rights and search eligibility are reviewed separately. Existing public
images remain available through an explicit migration state while exact-product replacements are
collected.

**Files Changed**

- `data/assets/product-image-assets.csv` and `lib/data/product-image-assets.ts` - added the canonical
  46-row image evidence registry and generated runtime data.
- `scripts/product-image-asset-utils.ts`, `scripts/manage-product-image-assets.ts` and
  `scripts/report-product-image-assets.ts` - added initialization, append-only sync, generation,
  validation, file inspection, duplicate detection and readiness reporting.
- `lib/content/schemas.ts` and `lib/content/product-images.ts` - added typed asset governance and
  registry-driven display/search selectors.
- `components/content/ProductGallery.tsx`, `ProductVisual.tsx`, `ProductCard.tsx` and
  `ProductOverview.tsx` - routed product-card and detail-gallery images and alt text through the
  governed asset layer.
- `data/import/products.csv`, `lib/data/products.ts` and
  `public/images/products/tig-collet-body-reference.jpg` - replaced the unsupported cross-category
  TIG collet-body image assignment with a visibly TIG accessory-group reference while retaining an
  explicit exact-variant confirmation boundary.
- `package.json`, `.github/workflows/quality.yml` and
  `scripts/report-acquisition-readiness.ts` - added image asset commands, CI drift checks and
  acquisition-readiness counts.
- `AGENTS.md`, `README.md`, `docs/CONTENT_RULES.md`, `docs/QA_CHECKLIST.md`,
  `docs/product-image-source-audit.md`, `docs/product-image-asset-report.md` and
  `knowledge-base/assets/product-image-governance.md` - documented the evidence states, replacement
  workflow, QA gate and current work queue.

**Components Changed**

- Product cards and product galleries now display only registered non-blocked assets.
- Search metadata, Product/WebPage JSON-LD and image sitemap paths continue using the existing search
  selector, now backed by the asset registry.
- No component or public route was removed.

**Data Changed**

- Registered 46 paths across 43 products: 43 migration-period public references and 3 blocked draft
  assets.
- Recorded 14 company-catalog crops, 23 local supplier-archive references and 9 assets with unknown
  original source.
- No image was labeled company-owned, exact-product, rights-approved or newly search-eligible.
- Retained two same-family duplicate-image groups for contact-tip and ceramic-cup variants; the
  unsupported cross-category MIG diffuser/TIG collet-body duplicate was removed.
- No SKU, route, technical value, compatibility claim, OEM number, certification or price changed.

**Visual Changes**

- The TIG Collet Body page now uses a TIG accessory-group reference containing visible collet-body
  components instead of the prior MIG diffuser image.
- Existing layout, CTA hierarchy, responsive grids and reference-image caption remain unchanged.

**SEO Impact**

- Product URLs, canonicals, metadata copy, structured-data shape, sitemap routes and internal links
  are unchanged.
- Existing migrated image URLs remain in search metadata to avoid an uncontrolled removal. New image
  search eligibility now requires approved rights, exact-product match, known source/owner, source
  file, reviewer and date.

**Validation**

- Product CSV validation passed for 43 products; image file checks retained the three expected
  non-blocking `needs_photo` warnings.
- Image asset validation passed for 46 assets with no errors; it reported 43 usage-rights migration
  warnings and two same-family duplicate-content groups.
- Product-series, compatibility, field-level technical evidence, product-series relationship and
  product-search checks passed.
- ESLint, TypeScript and the Next.js production build passed; 91 pages were generated.
- SEO, built internal-link, snippet-hygiene, performance-budget and repository secret checks passed.
- Playwright verified Product Center, TIG Collet Body and MIG Diffuser at 360, 390, 768, 1024, 1280
  and 1440 pixels: all 18 combinations returned 200, had one H1, no horizontal overflow and no broken
  images after forced lazy-load completion. TIG and MIG pages resolved distinct governed assets.

**Known Issues**

- No registered image has approved usage rights or exact-SKU company-owned evidence yet.
- Nine image records still have unknown original source; 35 assets are below 1000 pixels on at least
  one side and one is below 600 pixels on at least one side.
- Three draft products remain blocked pending dedicated product photos.
- Existing contact-tip and ceramic-cup variants still share same-family reference content.
- No deployment or controlled production-mailbox RFQ test was performed in this phase.

**Next Recommended Step**

- Collect the 15AK company-owned image intake first, record source owner and usage approval, and
  promote only exact-product assets that pass the registry gate.

## 2026-08-21 - V2 Phase 6 Field-Level Technical Evidence And Factory Intake

**Task**

Created a field-level technical evidence layer for the four governed 15AK products and a structured
factory confirmation and company-owned image intake pack. Product specification rows now resolve
from evidence records when a governed fact exists instead of relying only on undifferentiated flat
product fields.

**Files Changed**

- `lib/content/schemas.ts`, `lib/data/product-technical-facts.ts` and
  `lib/content/product-technical-facts.ts` - added the technical-fact schema, 15 catalog-reference
  records and evidence-safe public projection.
- `content/products.ts` - uses governed technical rows for the four 15AK products while preserving
  legacy product fields as fallback for all other records.
- `data/intake/15ak-technical-confirmation.csv` and `data/intake/15ak-product-image-intake.csv` - added
  factory-return fields and 20 product photography requests without pre-filling unconfirmed results.
- `scripts/product-technical-evidence-utils.ts`, `scripts/test-product-technical-facts.ts` and
  `scripts/report-product-technical-evidence.ts` - added validation and readiness reporting.
- `package.json`, `.github/workflows/quality.yml`, `scripts/report-product-series-readiness.ts` and
  `scripts/report-acquisition-readiness.ts` - integrated the technical evidence gate into CI and
  operational reports.
- `scripts/check-secret-patterns.ts` - extended pre-commit scanning to tracked and untracked
  non-ignored repository files.
- `AGENTS.md`, `README.md`, `docs/CONTENT_RULES.md`, `docs/QA_CHECKLIST.md`,
  `knowledge-base/technical/15ak-technical-evidence-workflow.md` and
  `docs/product-technical-evidence-report.md` - documented the workflow, evidence boundary and
  current readiness.

**Components Changed**

- No component was removed or structurally redesigned. Existing Specification Table and Product
  Overview components receive more precise evidence-governed rows through the product adapter.

**Data Changed**

- Added 15 field-level references for M6 0.8 mm and 1.0 mm contact tips, the 15AK tip holder and the
  three catalog nozzle profiles.
- All 15 facts remain `NEEDS_FACTORY_CONFIRMATION`; none was promoted to a confirmed ArcFort Weld
  specification.
- Added 20 company-owned photography requests covering main, functional detail, dimensional and
  packaging evidence. All remain `requested`.
- No SKU, product route, compatibility status, OEM number, price, certification or company fact was
  changed.

**Visual Changes**

- The four 15AK product pages show discrete material, wire-size, length, connection and nozzle-variant
  reference rows with explicit confirmation notes.
- Product layouts, images, CTA hierarchy and responsive structure remain unchanged.

**SEO Impact**

- Product URLs, canonical metadata, structured data, sitemap and internal links are unchanged.
- Buyer-visible technical terminology is more precise while unconfirmed values remain qualified.

**Validation**

- Technical evidence validation passed for 15 facts, 15 factory intake rows and 20 image requests
  with no errors or warnings.
- Product validation passed for 43 records; series evidence, public series relationships,
  compatibility relationships and product search tests passed.
- The product image check retained three non-blocking existing `needs_photo` warnings.
- ESLint, TypeScript and the Next.js production build passed; 91 pages were generated.
- SEO, built internal-link, snippet-hygiene and performance-budget checks passed.
- The expanded secret scan checked 287 tracked and untracked text files with no high-confidence
  finding.
- Playwright verified the four governed product pages at 360, 390, 768, 1024, 1280 and 1440 pixels:
  one H1, no horizontal overflow, all expected technical labels, visible catalog-reference notes,
  valid product WebPage schema, no unsupported Product rich-result data and no broken images.
- Manual mobile and desktop screenshot review found no overlap, clipping or CTA conflict.

**Known Issues**

- No 15AK field-level fact has exact-SKU factory, drawing, approved-sample or measurement evidence.
- No company-owned image request is approved yet; existing reviewed supplier images remain in use.
- The complete 15AK insulator, spring, swan-neck and liner matrix remains undocumented.
- No production deployment or controlled live-mailbox RFQ test was performed in this phase.

**Next Recommended Step**

- Return the two 15AK intake CSV files with factory values, evidence references and company-owned
  source images, then upgrade only the records that pass the evidence gate.

## 2026-08-21 - V2 Phase 5 Compatibility Relationship Registry

**Task**

Created the canonical compatibility relationship layer and migrated the four public 15AK
product-to-series relationships out of the series record. Public series tables and product reverse
links now derive from one evidence-governed registry.

**Files Changed**

- `lib/content/schemas.ts` - added reusable relationship, entity and evidence-basis types for future
  Product, Series, Torch, Machine and OEM Reference connections.
- `lib/data/compatibility-relationships.ts` - added the four source-backed 15AK relationship records,
  confirmation requirements and internal evidence notes.
- `lib/content/compatibility.ts`, `lib/data/product-series.ts` and
  `lib/content/product-series.ts` - added evidence-safe selectors and changed public/reverse series
  relationships to use the registry.
- `scripts/test-compatibility-registry.ts`, `scripts/report-compatibility-readiness.ts`, `package.json`
  and `.github/workflows/quality.yml` - added confirmation gates, generated reporting and CI checks.
- `scripts/report-product-series-readiness.ts`, `scripts/report-acquisition-readiness.ts`,
  `docs/product-series-readiness-report.md`, `docs/compatibility-readiness-report.md` and
  `docs/acquisition-readiness-report.md` - integrated compatibility state into operational reports.
- `AGENTS.md`, `README.md`, `docs/CONTENT_RULES.md`, `docs/QA_CHECKLIST.md` and
  `knowledge-base/compatibility/compatibility-registry.md` - documented the canonical source,
  confirmation gate and maintenance workflow.

**Components Changed**

- No public component was added, removed or visually redesigned.
- Existing Product Series and Product Detail components receive the same public relationship shape
  from the new registry.

**Data Changed**

- Added four product-to-series compatibility records for the two 15AK contact tips, tip holder and
  gas nozzle.
- All four remain `reference_only`, `NEEDS_FACTORY_CONFIRMATION` and buyer-confirmation required.
- No confirmed compatibility, OEM number, dimension, rating, price, certification or product
  specification was added.

**Visual Changes**

- No intentional visual change. The 15AK series table still shows four catalog-reference rows and
  the four related product pages retain one 15AK reverse link.
- Internal relationship notes are never rendered in public HTML.

**SEO Impact**

- Preserved every URL, canonical, metadata record, structured-data type, sitemap entry and internal
  link destination.
- The unpublished 24KD series route still returns 404 and remains outside the sitemap.

**Validation**

- Compatibility registry validation passed for four relationships: zero confirmed, four
  reference-only and four requiring confirmation.
- Product-series validation passed for one series and four generated public relationships.
- ESLint, TypeScript and the Next.js production build passed; 91 pages were generated.
- Playwright verified the series relationship table at 360, 768 and 1440 pixels, all four product
  reverse links, exclusion of the unrelated M6 1.2 mm tip, hidden internal notes and the unpublished
  24KD 404 response.

**Known Issues**

- No relationship has enough evidence to become `confirmed`.
- 15AK still needs the exact torch arrangement, complete component stack, connection evidence and
  company-approved image set.
- The registry does not yet contain Product-to-Torch, Product-to-Machine or OEM Reference entities;
  these must be added only from real evidence.
- No production deployment or controlled live-mailbox RFQ test was performed in this phase.

**Next Recommended Step**

- Create the 15AK factory confirmation and image intake pack, then update the registry only from the
  returned drawing, sample, measurement and photo evidence.

## 2026-08-21 - V2 Phase 4 MIG/MAG Series Evidence Registry

**Task**

Converted the MIG/MAG catalog-family references from grouped page copy into a governed evidence
registry. The category page and RFQ builder now distinguish 10 exact company-catalog series while
only the evidence-ready 15AK record generates a public series page.

**Files Changed**

- `lib/data/product-series-evidence.ts` - added the canonical evidence, source-page, publication,
  image and missing-data records for 15AK, 24KD, 25AK, 36KD, 40KD, 501D, 602 and ORK
  200A/350A/500A.
- `lib/content/schemas.ts` and `lib/data/product-series.ts` - linked category and public series data
  to stable evidence IDs and made the 15AK source boundary inherit from the registry.
- `content/categories.ts` and `components/content/CategoryPageTemplate.tsx` - replaced grouped manual
  series data with 10 exact evidence-driven reference families and corrected the catalog source line.
- `scripts/test-product-series-evidence.ts`, `scripts/report-product-series-readiness.ts`,
  `scripts/test-mig-rfq-builder.ts` and `package.json` - added publication-gate validation, reporting
  and exact RFQ option tests.
- `.github/workflows/quality.yml` - added series validation, relationship testing and generated-report
  drift checks to CI.
- `scripts/report-acquisition-readiness.ts`, `docs/acquisition-readiness-report.md` and
  `docs/product-series-readiness-report.md` - added catalog-series coverage and the expansion work
  queue.
- `AGENTS.md`, `README.md`, `docs/CONTENT_RULES.md`, `docs/QA_CHECKLIST.md` and
  `docs/catalog-product-data-audit.md` - documented the source registry and publication gate.
- `knowledge-base/products/mig-mag-series-evidence-registry.md` and
  `knowledge-base/compatibility/mig-mag-series-publication-gate.md` - retained the reusable catalog
  evidence and compatibility decisions.

**Components Changed**

- No new public component was required; the existing category reference table and MIG/MAG RFQ
  builder now consume the governed family data.
- No component, route or buyer function was removed.

**Data Changed**

- Added 10 company-catalog series evidence records with exact PDF/catalog page references.
- Split grouped RFQ values such as 24KD/25AK and 36KD/40KD into exact series choices.
- Kept one record `published` and nine records in `evidence_review`.
- No product specification, SKU, OEM number, price, certification or confirmed compatibility value
  was added or changed.

**Visual Changes**

- The MIG/MAG category now presents one readable catalog-matrix row per exact series.
- The RFQ builder shows the selected series and its catalog-documented component scope without
  implying fit.
- Mobile and desktop layouts retain the existing industrial table and form system; no extra badges,
  card family or decorative UI was introduced.

**SEO Impact**

- Preserved every public URL, canonical, sitemap entry and structured-data type.
- Added no thin series pages: 24KD, 25AK, 36KD, 40KD, 501D, 602 and ORK records remain non-indexable
  until publication evidence passes.
- Strengthened the existing MIG/MAG category content and RFQ vocabulary with exact catalog series
  names.

**Validation**

- Series evidence validation passed for 10 records: one published and nine in evidence review.
- Product-series relationship and MIG/MAG RFQ builder tests passed.
- ESLint, TypeScript and SEO audit passed.
- Next.js production build passed and generated 91 pages.
- Playwright verified the category matrix and RFQ builder at 360, 390, 768 and 1440 pixels with no
  horizontal overflow, 10 exact family records, hidden links for unpublished series and preserved
  24KD RFQ context.

**Known Issues**

- Nine series still need canonical products, reviewed exact-product images and governed
  product-to-series relationships before public pages can be created.
- 15AK still lacks a complete insulator, spring, swan-neck and liner SKU matrix.
- Catalog evidence confirms the documented family scope, not universal compatibility.
- No production deployment or live mailbox RFQ delivery test was performed in this phase.

**Next Recommended Step**

- Complete the 15AK component matrix and image set first; then use the readiness report to build 24KD
  as the next governed public series.

## 2026-08-21 - V2 Phase 3 15AK Product Series System

**Task**

Created the first governed product-series buying path for the 15AK MIG/MAG catalog-reference group.
The page connects related products, source-backed selection cues, compatibility checks, technical
resources and a series-specific RFQ path without presenting catalog grouping as confirmed fitment.

**Files Changed**

- `lib/content/schemas.ts`, `lib/data/product-series.ts` and `lib/content/product-series.ts` - added
  reusable series, relationship, evidence and verification types plus the first governed record.
- `components/content/ProductSeriesPageTemplate.tsx`, `SeriesReferenceTable.tsx` and
  `ProductSeriesLinkBand.tsx` - added the series buying page, responsive reference table and product
  detail reverse-link component.
- `app/products/[category]/series/[series]/page.tsx` - added the static series route, metadata,
  canonical URL and supported JSON-LD.
- `components/content/CategoryPageTemplate.tsx`, `components/content/ProductDetailTemplate.tsx`,
  `app/products/[category]/[slug]/page.tsx`, `content/categories.ts` and
  `lib/content/site-navigation.ts` - connected category, product and navigation paths to the series.
- `app/sitemap.ts`, `scripts/audit-seo.ts`, `scripts/check-performance-budget.ts`,
  `scripts/report-acquisition-readiness.ts`, `scripts/test-product-series.ts` and `package.json` -
  added series discovery, reporting, performance budgets and automated governance checks.
- `README.md`, `knowledge-base/products/15ak-mig-mag-series.md` and
  `knowledge-base/compatibility/15ak-reference-mapping.md` - documented the data source, evidence
  boundary, compatibility workflow and publishing checks.
- `docs/acquisition-readiness-report.md` - regenerated the acquisition report with governed series
  coverage.

**Components Changed**

- Created `ProductSeriesPageTemplate`, `SeriesReferenceTable` and `ProductSeriesLinkBand`.
- Extended the Category and Product Detail templates with evidence-backed series links.
- No public route, product page, RFQ function or existing component was removed.

**Data Changed**

- Added one 15AK series record and four governed product relationships.
- All four relationships remain `reference_only`; the overall record remains
  `NEEDS_FACTORY_CONFIRMATION`.
- No canonical product specification, company fact, price, OEM number or confirmed compatibility
  value changed.
- The general M6 1.2 mm contact tip was deliberately excluded because its current record does not
  document the same 15AK catalog grouping.

**Visual Changes**

- Added a product-led series first screen with one primary RFQ action, reviewed imagery and a compact
  evidence-status row.
- Added a responsive product system, catalog-reference table, selection checklist, applications,
  technical resources, FAQ and final RFQ section.
- Mobile ordering now places product imagery immediately after the primary actions; desktop keeps a
  balanced text-and-image catalog composition.

**SEO Impact**

- Added one canonical, statically generated series route to the sitemap and internal navigation.
- Added BreadcrumbList, CollectionPage and FAQPage structured data supported by visible content.
- Added reverse links from all four product pages and the MIG/MAG category page.
- Product schema intentionally remains on product detail pages; no unsupported ProductGroup,
  Offer, Review or AggregateRating markup was added.

**Validation**

- Product-series governance test passed for one series and four relationships.
- Product validation passed for 43 records; the image check retained three non-blocking warnings.
- SEO, internal-link and snippet-hygiene audits passed.
- ESLint, TypeScript and the Next.js production build passed; 91 pages were generated.
- The Product Series JavaScript budget passed at 126.3 KiB against a 150 KiB limit.
- Playwright verified 360, 390, 768, 1024, 1280 and 1440 pixel layouts, reviewed images, canonical
  URL, supported JSON-LD, RFQ series context, product/category links and sitemap inclusion.

**Known Issues**

- The complete 15AK insulator, spring, swan-neck and liner SKU mapping is not yet documented.
- Exact torch arrangement and final product-to-torch compatibility still require factory, sample,
  drawing, label or verified reference-number evidence.
- More company-owned detail, dimensional, packaging and bulk-series images are needed.
- AF-PLA-RC-0011, AF-ACC-WM-0015 and AF-TIG-TS-0036 still require reviewed product images.
- No production deployment or controlled live-mailbox RFQ test was performed in this phase.

**Next Recommended Step**

- Confirm the complete 15AK component matrix and obtain reviewed images, then extend the same governed
  model before starting another series.

## 2026-08-21 - V2 Phase 2 Product Presentation System

**Task**

Implemented the Phase 2 product presentation batch across Product Card, Product Grid and the
product-detail first screen. The change makes reviewed imagery, product identity, useful technical
cues and RFQ actions easier to scan while preserving product routes, source data, verification
statuses, SEO and RFQ behavior.

**Files Changed**

- `lib/content/product-presentation.ts` - added a presentation adapter that derives stable family
  labels and filters low-signal or duplicated specification fields.
- `components/content/ProductGrid.tsx`, `components/content/ProductGallery.tsx` and
  `components/content/ProductOverview.tsx` - added reusable product-grid, reviewed-gallery and
  product-first overview components.
- `components/content/ProductCard.tsx`, `components/content/ProductVisual.tsx`,
  `components/content/SpecificationTable.tsx` and `components/content/CompatibilityTable.tsx` -
  simplified product imagery, card content and technical-table presentation.
- `components/content/ProductDetailTemplate.tsx` - rebuilt the detail-page first screen, simplified
  section navigation and reused the shared related-product grid.
- `components/rfq/AddToRfqButton.tsx` - added a compact card action while preserving RFQ-list state.
- `components/content/CategoryPageTemplate.tsx`, `app/page.tsx`, `app/products/page.tsx`,
  `app/applications/[slug]/page.tsx` and `app/guides/[slug]/page.tsx` - adopted the shared Product Grid.
- `knowledge-base/decisions/2026-08-21-product-presentation-phase-2.md` - recorded product
  presentation, evidence and follow-up decisions.

**Components Changed**

- Created `ProductGrid`, `ProductGallery` and `ProductOverview`.
- Updated `ProductCard`, `ProductVisual`, `SpecificationTable`, `CompatibilityTable`,
  `ProductDetailTemplate` and `AddToRfqButton`.
- No existing component or public feature was removed.

**Data Changed**

- No canonical product, company, compatibility or commercial data changed.
- Product Name, SKU, Category and low-signal placeholders are filtered only from prominent
  presentation rows; source records remain intact.
- The product readiness report was regenerated from the existing 43 product records.

**Visual Changes**

- Product cards now use a larger square product image, a concise product-system context, SKU, up to
  two useful technical cues and one compact RFQ action.
- Product-detail first screens now show reviewed imagery beside the H1, summary, series, SKU, supply
  context and all three commercial actions before the key specification list.
- Missing technical values are grouped into one buyer-oriented disclosure instead of repeated across
  prominent page areas.
- Specification and compatibility tables use quieter divider rows with less nested framing.

**SEO Impact**

- Preserved all product and category routes, canonical URLs, metadata, structured data, sitemap and
  robots behavior.
- Preserved indexable product content and internal links while reducing repetitive UI text in
  Product Cards.
- SEO, internal-link and snippet-hygiene audits pass for 40 active products, 6 categories, 6
  applications and 17 guides.

**Validation**

- Product CSV validation passed for 43 products.
- Product image check completed with three non-blocking `needs_photo` warnings.
- Product readiness and product search checks passed.
- ESLint and TypeScript checks passed.
- Next.js production build passed and generated 90 pages.
- RFQ constraints, email rendering and provider-timeout tests passed.
- Performance budgets and tracked-secret scan passed.
- Playwright verified representative MIG/MAG, TIG, plasma and welding-equipment products at 390 and
  1440 pixels with no horizontal overflow, loaded reviewed images and available conversion actions.
  Product Card RFQ state and the mobile featured-product grid also passed.

**Known Issues**

- AF-PLA-RC-0011 Plasma Retaining Cap, AF-ACC-WM-0015 Welding Magnet and AF-TIG-TS-0036 TIG Torch
  Switch still need reviewed product images.
- Additional company-owned detail, dimension, packaging and bulk-product photography is needed for
  stronger product evidence.
- Reference-only and unverified compatibility records still require factory, sample, drawing or
  reference-number confirmation.
- No production deployment or controlled live-mailbox RFQ test was performed in this phase.

**Next Recommended Step**

- Build one complete 15AK MIG/MAG series buying system after the model matrix, drawings,
  compatibility evidence and reviewed image set are available.

## 2026-08-21 - V2 Phase 1 Global Brand System And Homepage

**Task**

Implemented Phase 1 of the ArcFort Weld V2 upgrade: the global visual foundation, single-layer
Header, scalable Product Mega Menu, brand-led Homepage and simplified Footer. Existing routes,
product records, SEO infrastructure, structured data, sitemap, robots and RFQ behavior were
preserved.

**Files Changed**

- `tailwind.config.ts` and `app/globals.css` - consolidated industrial-blue tokens, accessible
  engineering-orange actions, typography, spacing, containers, buttons and reduced-motion behavior.
- `app/layout.tsx` - adopted the new global shell and removed the commercial trust strip from every
  page while retaining the mobile contact bar and structured data.
- `app/page.tsx` and `content/homepage.ts` - replaced the dense supplier-template homepage with a
  product-system, industry, cooperation, resource and RFQ hierarchy.
- `components/Header.tsx`, `components/navigation/NavigationMenu.tsx`,
  `components/navigation/ProductMegaMenu.tsx` and `lib/content/site-navigation.ts` - added the new
  desktop/mobile information architecture and data-driven product navigation.
- `components/Footer.tsx`, `components/BrandLockup.tsx`, `components/StickyContactBar.tsx` and
  `components/rfq/RfqListLink.tsx` - unified branding, contact access and CTA presentation.
- `components/home/ProductSystemCard.tsx` - added an image-led product-system card.
- `components/ui/ButtonLink.tsx`, `components/ui/Container.tsx`, `components/ui/Section.tsx` and
  `components/ui/SectionHeading.tsx` - added reusable Phase 1 layout primitives.
- `scripts/audit-snippet-hygiene.ts` - aligned snippet checks with the new global regions.
- `lib/content/site.ts` - recorded the significant homepage content update date.
- `README.md` and `docs/DESIGN_SYSTEM.md` - linked the governance documents and aligned action colors.

**Components Changed**

- Created `BrandLockup`, `NavigationMenu`, `ProductMegaMenu`, `ProductSystemCard`, `ButtonLink`,
  `Container`, `Section` and `SectionHeading`.
- Rebuilt `Header` and `Footer`.
- Updated `StickyContactBar` and `RfqListLink` typography and contrast.
- Removed `BuyerTrustStrip` from the global render path; its source file remains available and no
  user data or functionality was deleted.

**Data Changed**

- Added centralized navigation and homepage presentation data.
- No company identity, product technical specification, SKU, compatibility or commercial policy was
  changed.

**Visual Changes**

- Replaced the multi-layer utility navigation with a single restrained sticky header.
- Added a six-system product mega menu and compact mobile navigation.
- Rebuilt the homepage around product imagery, whitespace, quiet neutral bands and one restrained
  action accent.
- Simplified the footer and removed port, MOQ, payment and lead-time clutter from global navigation.
- Kept representative industrial images visibly labeled so they are not presented as company
  factory evidence.

**SEO Impact**

- Preserved published URLs, canonical metadata, Organization/WebSite/WebPage structured data,
  sitemap, robots and active product generation.
- Reorganized homepage internal links around product categories, applications, guides, company and
  RFQ paths without changing route identifiers.
- Updated snippet-hygiene rules for the new header/footer structure; the audit passes.

**Validation**

- ESLint passed with zero warnings.
- TypeScript `tsc --noEmit` passed.
- Company-profile and RFQ constraint, email-template and provider-timeout tests passed.
- Next.js production build passed and generated 90 pages.
- SEO audit passed for 40 active products, 6 categories, 6 applications and 17 guides.
- Built internal-link audit, snippet-hygiene audit, performance budget and tracked-secret scan passed.
- Playwright verified 360, 390, 1024 and 1440 pixel viewports with no horizontal overflow; H1 and
  Header bounds passed, and mobile navigation plus desktop Mega Menu opened correctly.
- Manual screenshot review confirmed hero framing, responsive line wrapping, CTA access and the
  lazy-loaded representative quality image.

**Known Issues**

- Existing `ProductCard` content density and action treatment remain for the planned Phase 2 product
  component batch.
- Representative site images are not company-factory evidence and must keep their visible labels
  until approved real company photography is supplied.
- China and international market architecture is prepared in content only; `/zh/` and `/en/` routes
  are not implemented.
- No deployment or controlled live-mailbox RFQ test was performed in this phase.

**Next Recommended Step**

- After explicit approval, begin Phase 2 with the Product Card, Product Grid and product-detail
  above-the-fold component family while preserving existing product URLs and evidence controls.

## 2026-08-21 - Permanent Repository Governance System

**Task**

Established permanent execution, design, content and QA rules for ArcFort Weld. The governance model
adds the China nationwide-brand direction while preserving international B2B acquisition, factual
evidence, product governance, RFQ, SEO, accessibility, performance and security requirements.

**Files Changed**

- `AGENTS.md` - repository mission, rule priority, workflow and non-negotiable safeguards.
- `docs/DESIGN_SYSTEM.md` - industrial brand tokens, typography, spacing, components and page patterns.
- `docs/CONTENT_RULES.md` - evidence, terminology, product/page content, market and SEO standards.
- `docs/QA_CHECKLIST.md` - visual, technical, data, SEO, mobile, RFQ and release gates.
- `docs/CHANGELOG_AI.md` - append-only major-task decision history and entry template.

**Components Changed**

- None. This task defines future component standards without changing runtime components.

**Data Changed**

- No product or company data changed.
- Added a five-state technical verification model and four-level source hierarchy as governance only.

**Visual Changes**

- None in the runtime website. The target industrial-blue palette, engineering-orange CTA accent,
  typography roles, spacing scale and component behavior are now documented.

**SEO Impact**

- No URL, metadata, structured data, sitemap or robots change.
- Future redesigns must preserve all existing SEO assets and index controls.

**Validation**

- Governance coverage and cross-reference check passed for all five required files.
- Prettier check passed for all five governance files.
- Changed-file secret pattern check and repository secret scan passed.
- ESLint passed with zero warnings.
- TypeScript `tsc --noEmit` passed.
- Next.js production build passed and generated 90 pages.
- Runtime visual screenshots were not required because this task changed documentation only.

**Known Issues**

- Existing UI has not yet been audited component-by-component against the new design system.
- `/zh/` and `/en/` are architectural targets, not implemented routes.
- Product fields require migration planning before the full evidence model can be stored canonically.

**Next Recommended Step**

- Audit global design tokens, Header/Mega Menu and shared layout components against the new system,
  then implement that single global batch with desktop/mobile visual verification.

## 2026-08-21 - V2 Phase 8 24KD Series Component Evidence

**Task**

Converted the reviewed 24KD company-catalog spread into a governed field-level evidence, factory
confirmation and exact-image intake workflow. The phase deliberately created no public 24KD SKU or
series route because exact product evidence is incomplete and three complete-torch data fields
conflict with the official OEM reference.

**Files Changed**

- `data/evidence/product-series-component-facts.csv` - 68 sourced 24KD series, component and variant
  facts with three explicit source conflicts.
- `data/intake/24kd-series-confirmation.csv` - 23 candidate factory/SKU confirmation records.
- `data/intake/24kd-image-intake.csv` - 34 exact-product, technical, dimension and packaging image
  requests.
- `lib/data/product-series-component-facts.ts` - generated runtime evidence projection.
- `scripts/product-series-component-utils.ts` - CSV parsing, cross-record validation and generation.
- `scripts/manage-product-series-components.ts` - generate and generated-file drift command.
- `scripts/report-product-series-components.ts` - internal component readiness report generator.
- `scripts/report-product-series-readiness.ts` and `scripts/report-acquisition-readiness.ts` - 24KD
  component, conflict and intake counts in existing operational reports.
- `docs/product-series-component-evidence-report.md` - generated component matrix and work queue.
- `knowledge-base/products/24kd-series-evidence.md` - durable source and publication boundary.
- `AGENTS.md`, `README.md`, `docs/CONTENT_RULES.md`, `docs/QA_CHECKLIST.md` and
  `docs/catalog-product-data-audit.md` - workflow, governance and audit documentation.
- `package.json` and `.github/workflows/quality.yml` - component evidence commands and CI drift gate.
- `lib/content/schemas.ts` - typed series-component fact model.
- `components/content/ProductSeriesPageTemplate.tsx` - removed the hard-coded 15AK label from the
  reusable series template.

**Components Changed**

- Updated `ProductSeriesPageTemplate` to derive the reference-group label from the current series.
- No new public 24KD component or page was created.

**Data Changed**

- Recorded 68 company-catalog field facts across 23 24KD component/variant candidates.
- Preserved company-catalog and official ABICOR BINZEL comparison values for rating, duty cycle and
  wire range as three `DATA_CONFLICT` records with `blocked` lifecycle.
- Recorded zero confirmed 24KD facts, zero canonical SKU mappings and zero approved images.

**Visual Changes**

- No visible layout or image change. The existing 15AK series text renders the same while the
  component is now safe for future series reuse.

**SEO Impact**

- No URL, metadata, structured data, sitemap or robots change.
- The 24KD series remains `evidence_review`; build output still contains one public series page and
  no 24KD route.

**Validation**

- Product-series component generation, drift validation and report passed: 68 facts, 23 candidates,
  34 image requests, zero structural errors.
- Product CSV validation passed for 43 records; image check retained three known draft-image
  warnings.
- Product image registry passed with 46 assets, 43 rights-review warnings and two duplicate-content
  groups retained as known migration work.
- Product-series, public-series, compatibility and 15AK technical-evidence tests passed.
- ESLint and TypeScript passed with zero errors.
- Next.js production build passed and generated 91 pages.
- SEO audit passed for 40 active products, 6 categories, 1 public series, 6 applications and 17
  guides; built internal links, snippet hygiene, performance budget and repository secret scan also
  passed.
- `git diff --check` passed. Temporary PDF review images and the accidental local pnpm cache were
  removed.

**Known Issues**

- The exact supplied 24KD complete-torch rating, duty cycle and wire range require Level A factory or
  controlled-test evidence.
- All 23 24KD candidates still need exact identity/technical confirmation; all 34 image requests are
  still `requested`.
- No 24KD compatibility relationship, canonical SKU or public series page is ready.
- Existing site-wide image risks remain: 43 migration-period references need rights confirmation,
  two families reuse identical images and three draft products need exact photos.
- Externally exposed Resend credential rotation and real sales/buyer mailbox placement remain outside
  repository verification.

**Next Recommended Step**

- Obtain the first factory evidence pack for the 24KD complete torch, three nozzle profiles and seven
  contact-tip variants, including exact white-background images, measurements/drawings and the
  supplied-torch specification needed to resolve the three conflicts.

## 2026-08-21 - V2 Phase 9 25AK Series Component Evidence

**Task**

Converted the reviewed 25AK company-catalog spread into the governed multi-series component
evidence workflow. The workflow now discovers matching confirmation and image-intake files by
series, while keeping all unconfirmed 25AK candidates and six cross-series source conflicts outside
public product data.

**Files Changed**

- `data/evidence/product-series-component-facts.csv` - added 64 sourced 25AK series, component and
  variant facts with three explicit complete-torch source conflicts.
- `data/intake/25ak-series-confirmation.csv` - added 21 exact-product factory/SKU confirmation
  candidates.
- `data/intake/25ak-image-intake.csv` - added 31 exact-product, technical, dimension, packaging and
  bulk-image requests.
- `lib/data/product-series-component-facts.ts` - regenerated the runtime evidence projection with
  24KD and 25AK facts.
- `scripts/product-series-component-utils.ts` and `scripts/manage-product-series-components.ts` -
  generalized intake discovery, pairing, series identity and path validation.
- `scripts/report-product-series-components.ts`, `scripts/report-product-series-readiness.ts` and
  `scripts/report-acquisition-readiness.ts` - replaced 24KD-only reporting with detailed-series
  summaries and work queues.
- `docs/product-series-component-evidence-report.md`, `docs/product-series-readiness-report.md` and
  `docs/acquisition-readiness-report.md` - regenerated operational status reports.
- `knowledge-base/products/25ak-series-evidence.md`, `README.md` and
  `docs/catalog-product-data-audit.md` - documented source values, conflicts and publication gates.

**Components Changed**

- None. This phase changed internal product evidence and reporting only.

**Data Changed**

- Recorded 64 field-level facts across 21 25AK component/variant candidates and 31 image requests.
- Preserved company-catalog and official ABICOR BINZEL comparison values for rating, duty cycle and
  wire range as three `DATA_CONFLICT` records with `blocked` lifecycle.
- The detailed workflow now totals 132 facts, 44 candidates, 65 image requests and six conflicts.
- Recorded zero confirmed 25AK facts, zero SKU mappings, zero compatibility relationships and zero
  approved 25AK images.

**Visual Changes**

- None. No 25AK public page, product card or product image was added.

**SEO Impact**

- No URL, metadata, structured data, sitemap or robots change. The 25AK evidence record remains
  `evidence_review` and does not generate an indexable route.

**Validation**

- Multi-series component generation and drift validation passed for two paired confirmation/image
  intake files with 132 facts, 44 candidates and 65 image requests.
- Component, series and acquisition reports regenerated without structural errors.
- Full product, image, compatibility, technical, SEO, lint, type, build, performance and security
  checks are recorded after the phase QA run.

**Known Issues**

- The exact supplied 25AK complete-torch rating, duty cycle and wire range require Level A factory or
  controlled-test evidence.
- All 21 candidates still need identity and technical confirmation; all 31 image requests remain
  `requested`.
- No canonical 25AK SKU, compatibility relationship or public series page is ready.

**Next Recommended Step**

- Obtain the first 25AK factory evidence pack for the complete torch, three nozzle profiles, seven
  contact-tip variants and tip holder, including exact product images and controlled technical data.

## 2026-08-21 - V2 Phase 10 36KD Series Component Evidence

**Task**

Converted the reviewed 36KD company-catalog spread into the governed multi-series component
workflow. The phase preserved one official-reference rating conflict and one contradiction within
the company catalog instead of selecting a plausible value.

**Files Changed**

- `data/evidence/product-series-component-facts.csv` - added 69 sourced 36KD facts with two explicit
  source conflicts.
- `data/intake/36kd-series-confirmation.csv` - added 24 exact-product factory/SKU candidates.
- `data/intake/36kd-image-intake.csv` - added 35 exact-product and evidence image requests.
- `lib/content/schemas.ts` and `scripts/product-series-component-utils.ts` - added governed
  `company_catalog` comparison-source support for contradictions within one company document.
- `lib/data/product-series-component-facts.ts` - regenerated the runtime projection for three
  detailed series.
- `scripts/report-product-series-components.ts`, `scripts/report-product-series-readiness.ts` and
  `scripts/report-acquisition-readiness.ts` - generalized conflict wording and included 36KD work.
- `docs/product-series-component-evidence-report.md`, `docs/product-series-readiness-report.md` and
  `docs/acquisition-readiness-report.md` - regenerated the multi-series operational reports.
- `knowledge-base/products/36kd-series-evidence.md`, `README.md`, `docs/CONTENT_RULES.md` and
  `docs/catalog-product-data-audit.md` - documented sources, internal conflict handling and the
  publication boundary.

**Components Changed**

- None. This phase changed internal evidence, validation and reporting only.

**Data Changed**

- Recorded 69 field facts across 24 36KD candidates and 35 image requests.
- Preserved 340 A CO2 / 320 A mixed gases from the company catalog and 320 A CO2 / 290 A mixed gases
  from the official OEM reference as a blocked rating conflict.
- Preserved the company's conflicting 19 mm and 20 mm cylindrical-nozzle entries as a second blocked
  conflict.
- The detailed workflow now totals 201 facts, 68 candidates, 100 image requests and eight conflicts.
- Recorded zero confirmed 36KD facts, zero SKU mappings, zero compatibility relationships and zero
  approved 36KD images.

**Visual Changes**

- None. No 36KD public page, product card or product image was added.

**SEO Impact**

- No URL, metadata, structured data, sitemap or robots change. The 36KD evidence record remains
  `evidence_review` and does not generate an indexable route.

**Validation**

- Multi-series generation and structural validation passed for 201 facts, 68 candidates, 100 image
  requests and three paired intake sets.
- Full product, image, compatibility, technical, SEO, lint, type, build, RFQ, performance and
  security results are recorded after the phase QA run.

**Known Issues**

- The exact supplied 36KD complete-torch rating and cylindrical-nozzle opening require Level A
  factory, drawing, measurement or controlled-test evidence.
- All 24 candidates need exact identity and technical confirmation; all 35 image requests remain
  `requested`.
- No canonical 36KD SKU, compatibility relationship or public series page is ready.

**Next Recommended Step**

- Obtain exact 36KD evidence for the complete torch and cylindrical nozzle first, then confirm the
  remaining nozzle, contact-tip, holder and diffuser variants independently.

## 2026-08-21 - V2 Phase 11 40KD Series Component Evidence

**Task**

Converted the reviewed 40KD company-catalog spread into the governed multi-series component
workflow, retaining the complete-torch rating and duty-cycle differences from the official OEM
manual as blocked conflicts.

**Files Changed**

- `data/evidence/product-series-component-facts.csv` - added 69 sourced 40KD facts with two explicit
  complete-torch conflicts.
- `data/intake/40kd-series-confirmation.csv` - added 24 exact-product factory/SKU candidates.
- `data/intake/40kd-image-intake.csv` - added 35 exact-product and evidence image requests.
- `lib/data/product-series-component-facts.ts` - regenerated the runtime projection for four
  detailed series.
- `scripts/report-acquisition-readiness.ts` and generated readiness reports - added 40KD to the
  governed work queue and aggregate counts.
- `knowledge-base/products/40kd-series-evidence.md`, `README.md` and
  `docs/catalog-product-data-audit.md` - documented sources, conflicts and publication gates.

**Components Changed**

- None. This phase changed internal product evidence and reporting only.

**Data Changed**

- Recorded 69 field facts across 24 40KD candidates and 35 image requests.
- Preserved company-catalog 380 A CO2 / 360 A mixed gases against official-reference 350 A CO2 /
  320 A mixed gases as a blocked conflict.
- Preserved company-catalog 60% duty cycle against official-reference 35% as a second blocked
  conflict.
- The detailed workflow now totals 270 facts, 92 candidates, 135 image requests and ten conflicts.
- Recorded zero confirmed 40KD facts, zero SKU mappings, zero compatibility relationships and zero
  approved 40KD images.

**Visual Changes**

- None. No 40KD public page, product card or product image was added.

**SEO Impact**

- No URL, metadata, structured data, sitemap or robots change. The 40KD evidence record remains
  `evidence_review` and does not generate an indexable route.

**Validation**

- Multi-series generation and structural validation passed for 270 facts, 92 candidates, 135 image
  requests and four paired intake sets.
- Full product, image, compatibility, technical, SEO, lint, type, build, RFQ, performance and
  security results are recorded after the phase QA run.

**Known Issues**

- Exact supplied-torch rating and duty cycle require Level A factory or controlled-test evidence.
- All 24 candidates need exact identity and technical confirmation; all 35 image requests remain
  `requested`.
- No canonical 40KD SKU, compatibility relationship or public series page is ready.

**Next Recommended Step**

- Obtain exact 40KD complete-torch evidence first, then confirm the eight contact-tip variants and
  associated liner range before creating SKUs.

## 2026-08-21 - V2 Phase 12 501D Water-Cooled Series Evidence

**Task**

Converted the reviewed 501D company-catalog spread into the governed component workflow and added a
water-cooled connection boundary that prevents hose color or visual similarity from becoming a media
function or compatibility claim.

**Files Changed**

- `data/evidence/product-series-component-facts.csv` - added 89 sourced 501D facts with three
  complete-torch conflicts and explicit visible-interface records.
- `data/intake/501d-series-confirmation.csv` - added 29 exact-product factory/SKU candidates.
- `data/intake/501d-image-intake.csv` - added 46 exact-product, measurement and media-connection image
  requests.
- `lib/content/schemas.ts` and `scripts/product-series-component-utils.ts` - added a governed
  `wall_thickness` field for nozzle evidence.
- `lib/data/product-series-component-facts.ts` - regenerated the runtime projection for five detailed
  series.
- `scripts/report-acquisition-readiness.ts` and generated readiness reports - added 501D to the
  aggregate work queue.
- `knowledge-base/products/501d-series-evidence.md`, `README.md`, `docs/CONTENT_RULES.md`,
  `docs/QA_CHECKLIST.md` and `docs/catalog-product-data-audit.md` - documented water-cooled interface
  evidence and publication gates.

**Components Changed**

- None. This phase changed internal evidence, validation and reporting only.

**Data Changed**

- Recorded 89 field facts across 29 501D candidates and 46 image requests.
- Preserved company-catalog and official OEM values for rating, duty cycle and wire range as three
  blocked conflicts.
- Added a rear-media connection-set candidate without assigning functions to visible colored hoses.
- The detailed workflow now totals 359 facts, 121 candidates, 181 image requests and thirteen
  conflicts.
- Recorded zero confirmed 501D facts, zero SKU mappings, zero compatibility relationships and zero
  approved 501D images.

**Visual Changes**

- None. No 501D public page, product card or product image was added.

**SEO Impact**

- No URL, metadata, structured data, sitemap or robots change. The 501D evidence record remains
  `evidence_review` and does not generate an indexable route.

**Validation**

- Multi-series generation and structural validation passed for 359 facts, 121 candidates, 181 image
  requests and five paired intake sets.
- Full product, image, compatibility, technical, SEO, lint, type, build, RFQ, performance and
  security results are recorded after the phase QA run.

**Known Issues**

- Exact supplied-torch rating, duty cycle and wire range require Level A evidence.
- Coolant, gas, power and control connections need a labeled factory connection drawing.
- All 29 candidates need exact identity and technical confirmation; all 46 image requests remain
  `requested`.
- No canonical 501D SKU, compatibility relationship or public series page is ready.

**Next Recommended Step**

- Obtain the 501D torch specification and connection drawing first, then confirm nozzle wall
  variants, tip holders and the rear-media assembly before creating SKUs.

## 2026-08-21 - V2 Phase 1 Brand Presentation System

**Task**

Stabilized the global design system, Header, Product Mega Menu, mobile navigation, homepage and
Footer as the first controlled phase of the ArcFort Weld V2 national industrial brand upgrade.
Existing routes, product data, structured data, sitemap, robots rules and RFQ behavior were
preserved.

**Files Changed**

- `app/globals.css` and `tailwind.config.ts` - added aligned semantic typography, spacing, media,
  header, radius and shadow tokens plus a stable mobile Hero constraint.
- `app/page.tsx` - retained the `content/homepage.ts` data-driven structure, updated the home search
  title and consolidated the industries/applications language.
- `components/Header.tsx`, `components/navigation/ProductMegaMenu.tsx` and
  `components/navigation/MobileNavigation.tsx` - separated and stabilized desktop and mobile
  navigation behavior.
- `components/home/HomeHero.tsx` and `components/home/HomeInquiryCta.tsx` - created reusable home
  brand and qualified-inquiry sections.
- `components/Footer.tsx` - removed the repeated Footer CTA directly after the homepage final CTA
  and retained the product, cooperation, resource and contact hierarchy.
- `next.config.ts` - declared the existing `75` and `88` responsive-image quality values.
- `scripts/audit-snippet-hygiene.ts` - changed the search-snippet contract from the removed Footer
  CTA to the single homepage inquiry region.
- `README.md` and `docs/DESIGN_SYSTEM.md` - documented the V2 Phase 1 implementation boundaries and
  component map.

**Components Changed**

- Created `HomeHero`, `HomeInquiryCta` and `MobileNavigation`.
- Updated `Header`, `ProductMegaMenu` and `Footer`.
- Removed no reusable component; only the duplicate Footer CTA region was removed.

**Data Changed**

- No product, company, compatibility, technical, commercial or RFQ data changed.
- Homepage metadata title changed to `Industrial Welding & Cutting Solutions`.
- The visible section label changed from `Industry Solutions` to `Industries & Applications`.

**Visual Changes**

- Added a consistent display, section, technical-data and caption system.
- Kept one full-bleed industrial Hero image, one headline and two actions.
- Preserved image-led Product Systems and active-product-driven Featured Products.
- Removed adjacent duplicate inquiry bands between the homepage and Footer.
- Made the mobile Hero expose a clean hint of the next section without placing its title behind the
  fixed inquiry bar.

**SEO Impact**

- Preserved every URL, canonical, structured-data helper, sitemap entry and robots rule.
- Updated only the homepage search title while preserving the broad welding and cutting scope.
- Kept repetitive final-inquiry, navigation, product-card action and Footer regions protected from
  search snippets.

**Validation**

- ESLint and TypeScript passed with no errors.
- Next.js production build passed and generated 91 pages, including 40 product pages, six category
  pages, one governed series page, six applications and seventeen guides.
- SEO, 81-page built internal-link, snippet-hygiene, performance-budget and repository secret audits
  passed.
- RFQ constraints, email templates, provider timeout and all buyer-specific RFQ builders passed.
- Product, image, series, compatibility and field-level technical evidence checks passed.
- Playwright production checks passed at 360, 390, 430, 768, 1024, 1280 and 1440 CSS pixels with no
  horizontal overflow, one H1, contained navigation panels and working Escape/focus return.

**Known Issues**

- Three draft products still need exact reviewed images before publication.
- Forty-three legacy product-image references still need explicit usage-rights confirmation, and two
  duplicate-content image groups need variant-specific replacements.
- The homepage industrial and packing visuals remain clearly labeled representative visuals; real
  company-owned factory, inspection, warehouse, packing and shipment photography is still needed.
- Production deployment and a controlled live RFQ mailbox-delivery test were not performed in this
  phase.

**Next Recommended Step**

- Start V2 Phase 2 with the Product Center and Product Card family, then move through category and
  product-detail presentation without changing current URLs or evidence boundaries.

## 2026-08-21 - V2 Phase 2 Product Catalog System

**Task**

Upgraded the Product Center, product cards, six category pages and forty product-detail pages as the
second controlled V2 presentation phase. Preserved product records, evidence statuses, URLs,
structured data, sitemap, RFQ behavior and all buyer-specific RFQ builders.

**Files Changed**

- `app/products/page.tsx` - replaced repeated shortcut, policy and service-card sections with a
  product finder, image-led systems, catalog, RFQ preparation and FAQ sequence.
- `components/content/CategoryPageTemplate.tsx` - reduced the section navigation to five buyer
  paths, grouped catalog-family evidence in an expandable reference section and retained product,
  selection, RFQ-builder, application, FAQ and internal-link content.
- `components/content/ProductDetailTemplate.tsx` - removed duplicate confirmation and commercial
  policy cards while retaining evidence-safe specifications, compatibility, selection, delivery,
  applications, FAQ, related products and RFQ paths.
- `components/content/ProductCard.tsx` - made cards image-led and limited body data to SKU plus one
  useful selection cue.
- `components/content/ProductGallery.tsx` and `ProductGalleryViewer.tsx` - added governed server
  image selection and thumbnail switching for multiple eligible assets.
- `components/content/TechnicalTable.tsx`, `SpecificationTable.tsx` and
  `CompatibilityTable.tsx` - introduced one responsive technical key/value system.
- `components/content/RfqCta.tsx` - reduced the CTA to one quotation action plus email and
  WhatsApp fallbacks.
- `components/products/ProductFinderForm.tsx` - aligned the finder with shared button and surface
  styles.
- `next.config.ts` - allowed the product-gallery quality value used by Next Image.
- `README.md`, `docs/DESIGN_SYSTEM.md` and this changelog - documented the Phase 2 boundaries and
  reusable patterns.

**Components Changed**

- Created `ProductGalleryViewer` and `TechnicalTable`.
- Updated `ProductGallery`, `ProductCard`, `RfqCta`, `SpecificationTable`,
  `CompatibilityTable`, `ProductFinderForm`, `CategoryPageTemplate` and
  `ProductDetailTemplate`.
- Removed no product, RFQ, SEO or data component.

**Data Changed**

- No product, company, compatibility, certification, commercial or technical fact changed.
- No draft product became public and no evidence status changed.

**Visual Changes**

- Product Center now presents real categories and published products before secondary sourcing
  guidance.
- Product cards reserve most of their area for product imagery and remove repeated data rows.
- Category pages use continuous information bands and technical rows instead of repeated card
  groups; long reference-family matrices are available on demand.
- Product details use a stable image field, compact page navigation, reusable technical tables and a
  shorter overview-to-RFQ path.
- RFQ sections use one clear primary action without repeated trade-policy boxes.

**SEO Impact**

- Preserved all canonical paths, route parameters, metadata generation, JSON-LD, sitemap and robots
  behavior.
- Preserved all category SEO content, FAQ schema support, company-catalog source links and priority
  internal links.
- Retained `data-nosnippet` boundaries for navigation, product visuals, card actions, related
  category codes and RFQ regions.

**Validation**

- ESLint, TypeScript and Next.js production build passed; 91 pages generated.
- Product CSV, image, readiness, search, series, component evidence, compatibility and technical
  fact checks passed.
- RFQ constraints, email/provider handling and MIG/MAG, TIG, plasma, welding-machine and OEM RFQ
  builder tests passed.
- SEO, 81-page built internal links, snippet hygiene, performance budget and secret scan passed.
- Playwright checked Product Center, MIG/MAG category and product-detail pages at 390, 768 and 1440
  pixels: all returned 200, used one H1, had no document overflow or broken images.

**Known Issues**

- Plasma Retaining Cap, Welding Magnet and TIG Torch Switch remain draft because exact reviewed
  images are missing.
- Forty-three legacy product-image references still need explicit usage-rights confirmation, and
  two duplicate-content image groups need variant-specific replacements.
- Most published product records currently have one display-eligible image; thread, dimension,
  packaging and bulk gallery images still require approved product-specific photography.
- Production deployment and a controlled live RFQ mailbox-delivery test were not performed.

**Next Recommended Step**

- Continue with V2 Phase 3 for Applications and Industry Solutions, then replace legacy reference
  images with company-owned product and process photography in governed batches.

## 2026-08-21 - V2 Phase 3A Applications And Industry Solutions

**Task**

Upgraded the Applications center and all six industry solution pages into one evidence-safe buyer
journey. The work connects operating context, relevant product systems, selection evidence and an
application-specific RFQ without implying unverified customer projects or technical fit.

**Files Changed**

- `app/applications/page.tsx` - replaced signal and sourcing card groups with a representative
  industrial hero, image-led industry paths, a three-step RFQ preparation sequence and one CTA.
- `app/applications/[slug]/page.tsx` - rebuilt the shared detail template around operating context,
  product systems, selection evidence, RFQ fields, related products and FAQ.
- `components/content/IndustrySolutionCard.tsx` - added a reusable industry card using governed
  related-product imagery and a non-breaking fallback.
- `content/applications.ts` - added application-specific operating contexts, selection
  considerations and RFQ information requirements for six industries.
- `lib/content/schemas.ts` - extended `ApplicationPage` with the new structured fields.
- `docs/DESIGN_SYSTEM.md` and this changelog - documented the reusable application-page system and
  evidence boundary.

**Components Changed**

- Created `IndustrySolutionCard`.
- Reused `Container`, `Section`, `SectionHeading`, `ButtonLink`, `ProductGrid`, `FaqSection`,
  `BuyerResourceLinks` and `RfqCta`.
- Removed no route, product, RFQ or structured-data component.

**Data Changed**

- Added buyer guidance for shipbuilding, automotive, pipeline, metal fabrication, construction and
  repair-workshop sourcing.
- No technical specification, compatibility, certification, customer case or commercial claim was
  added or changed.

**Visual Changes**

- Applications now opens with one visual message and exposes the six industries as image-led paths.
- Industry cards prefer distinct governed product images while retaining a safe fallback.
- Detail pages use a related product reference above the fold, continuous technical rows and one
  application RFQ checklist instead of repeated card groups.
- Mobile uses deliberate stacking, horizontally scrollable section navigation and the existing
  bottom contact bar without page overflow.

**SEO Impact**

- Preserved all application URLs, canonical metadata, static generation, sitemap inclusion,
  BreadcrumbList, FAQ and application WebPage structured data.
- Strengthened visible buyer content and internal links to relevant categories, products and RFQ.
- Kept representative-image labels, navigation and repeated CTA content outside search snippets.

**Validation**

- ESLint, TypeScript and Next.js production build passed; 91 pages generated.
- SEO audit, built 81-page internal-link audit, snippet hygiene, performance budget and secret scan
  passed.
- Playwright checked Applications and Shipbuilding pages at 390, 768 and 1440 pixels: all returned
  200, used one H1, had no horizontal overflow, loaded all images after lazy-load traversal and kept
  the section navigation aligned below the 77-pixel Header.
- Verified the application RFQ action carries process, equipment, product reference, quantity,
  packaging and destination prompts into `/rfq`.

**Known Issues**

- The Applications hero remains a clearly labeled representative visual, not company-facility or
  customer-project evidence.
- Industry cards rely on existing governed product imagery; company-owned industry-context,
  inspection, packaging and shipment photography is still needed.
- Most related products still have only one display-eligible image, so detail, dimension, packaging
  and bulk views remain incomplete.
- Production deployment and a controlled live RFQ mailbox-delivery test were not performed.

**Next Recommended Step**

- Continue V2 Phase 3B with the OEM/ODM, Quality Control, Distributor and Shipping/Payment solution
  pages, using the same evidence-led hierarchy and one clear RFQ path.

## 2026-08-21 - V2 Phase 3B Commercial Solutions And Trust Pages

**Task**

Unified OEM/ODM, Distributor Supply, Quality Control and Shipping/Payment into one evidence-led
commercial solution system. Preserved existing business data, downloads, interactive RFQ tools,
email delivery behavior, routes, metadata and structured data while removing repeated card groups
and competing actions.

**Files Changed**

- `app/oem-service/page.tsx` - reorganized OEM scope, product families, approval process, Builder,
  project brief, support links and FAQ around one approved product reference.
- `app/distributor-supply/page.tsx` - clarified the roles of the sourcing Builder and embedded RFQ
  form; consolidated product range, program support, commercial basis, process and resources.
- `app/quality-control/page.tsx` - organized inspection workflow, mismatch-risk matrix, buyer and
  supplier controls, evidence options and certification boundaries into continuous technical rows.
- `app/shipping-payment/page.tsx` - separated confirmed company policy from order-specific trade
  terms and connected lead times, order workflow, quotation inputs and buyer paths.
- `components/content/PageSectionNav.tsx` - added one reusable sticky page-navigation pattern.
- `components/content/ProcessSteps.tsx` - added reusable responsive process rows for light and dark
  sections.
- `components/content/BuyerPathList.tsx` - added reusable internal and download resource rows.
- `docs/DESIGN_SYSTEM.md` and this changelog - documented the shared commercial-page system.

**Components Changed**

- Created `PageSectionNav`, `ProcessSteps` and `BuyerPathList`.
- Reused `OemRfqBuilder`, `DistributorRfqBuilder`, `RfqForm`, `FaqSection`, `RfqCta`, `Container`,
  `Section`, `SectionHeading` and `ButtonLink`.
- Removed no form, download, RFQ, route or structured-data component.

**Data Changed**

- No company identity, technical specification, compatibility, certification, pricing, capacity,
  customer, commercial-policy or product fact changed.
- Public copy was tightened to preserve the distinction between buyer input and supplier-confirmed
  order details.

**Visual Changes**

- Long solution pages now use one five-item sticky section navigation aligned below the Header.
- Repeated cards became continuous process, evidence, commercial and resource rows.
- OEM and Distributor pages use clearly labeled representative imagery with two hero actions.
- Quality matrices stack into readable labeled records on mobile instead of clipped tables.
- Shipping terms use a restrained dark commercial summary rather than promotional trade cards.

**SEO Impact**

- Preserved all four canonical routes, titles, descriptions, WebPage, BreadcrumbList and FAQ
  structured data, sitemap behavior and important internal links.
- Preserved route-specific Distributor Open Graph and Twitter images.
- Kept evidence labels, repeated navigation and representative-image notes outside search snippets
  where appropriate.

**Validation**

- ESLint, TypeScript and Next.js production build passed; 91 pages generated.
- SEO audit, 81-page built internal-link audit, snippet hygiene, performance budget and secret scan
  passed.
- RFQ constraints, email template, provider-timeout, OEM Builder, Distributor Builder/workbook,
  Quality Control and Export Order Terms tests passed.
- Playwright checked all four pages at 390, 768 and 1440 pixels: every page returned 200, used one
  H1, had no horizontal overflow or broken image, and kept the section navigation aligned below the
  77-pixel Header.
- Browser interaction confirmed the OEM Builder updates its readiness state and the Distributor
  page retains both the sourcing Builder and direct RFQ form.

**Known Issues**

- OEM, Distributor and Quality heroes still use clearly labeled representative visuals rather than
  company-owned production, inspection, packing or shipment photography.
- No verified factory, production-line, warehouse, inspection-equipment or shipment image set is
  available for publication.
- Production deployment and a controlled live RFQ mailbox-delivery test were not performed.

**Next Recommended Step**

- Continue V2 Phase 3C with About, Resources, Downloads, Contact and RFQ, then audit the remaining
  guide-detail presentation as a separate page family.

## 2026-08-21 - V2 Phase 3C Company, Resources And Inquiry Pages

**Task**

Reorganized About, Guides, Downloads, Contact and RFQ into one evidence-led buyer journey. Reduced
repeated trade-policy cards, preserved confirmed company information and made the production RFQ
form the dominant conversion task without changing its API or delivery contract.

**Files Changed**

- `app/about/page.tsx` - rebuilt legal identity, product systems, buyer programs, order process,
  evidence boundaries, company resources, FAQ and RFQ hierarchy.
- `app/guides/page.tsx` - grouped 17 buyer guides by identification, product selection and
  RFQ/OEM intent in a continuous editorial library.
- `app/downloads/page.tsx` - separated public catalogs from RFQ workbooks, retained all nine
  downloads and added product-specific document request paths.
- `app/contact/page.tsx` - consolidated verified direct contact information around one embedded
  RFQ form, response process and supporting buyer resources.
- `app/rfq/page.tsx` - made the form primary on desktop and mobile while retaining search-parameter
  prefill, selected products, attachments, validation, delivery status and fallback channels.
- `app/oem-service/page.tsx` - added a contextual company-profile link for supplier verification.
- `components/content/DownloadCard.tsx` - added a reusable catalog/workbook download row.
- `docs/DESIGN_SYSTEM.md` and this changelog - documented company, resource and inquiry patterns.

**Components Changed**

- Created `DownloadCard`.
- Reused `PageSectionNav`, `ProcessSteps`, `BuyerPathList`, `SectionHeading`, `FaqSection`,
  `RfqCta`, `RfqForm`, `Container`, `Section` and `ButtonLink`.
- Removed no route, form, file-download, API, schema or buyer tool.

**Data Changed**

- No company identity, product specification, compatibility, certification, pricing, capacity,
  customer, commercial-policy or RFQ-delivery data changed.
- All 17 guide records and all nine public download files remain available at their existing URLs.

**Visual Changes**

- About now reads as a supplier-verification page rather than a sequence of promotional cards.
- Guides use buyer-intent groups and compact editorial rows without decorative keyword badges.
- Downloads use restrained file rows with prominent file type and one action.
- Contact and RFQ place the form ahead of repeated policy content and use dedicated commercial pages
  for supporting decisions.
- Mobile pages use deliberate stacking, full-width actions and no RFQ/contact sticky-bar overlap.

**SEO Impact**

- Preserved all five canonical routes, titles, descriptions, BreadcrumbList, WebPage/CollectionPage
  and FAQ structured data, sitemap behavior and public download URLs.
- Retained all 17 guide links and strengthened contextual internal links among company, quality,
  shipping, downloads, products and RFQ pages.
- Kept visible H1s aligned with metadata and maintained one indexable content hierarchy per page.

**Validation**

- ESLint, TypeScript and Next.js production build passed; 91 pages generated.
- SEO audit, 81-page built internal-link audit, snippet hygiene, RFQ constraints/email/provider-
  timeout tests, performance budget and secret scan passed.
- Playwright checked About, Guides, Downloads, Contact and RFQ at 360, 390, 768 and 1440 pixels:
  every page returned 200, used one H1, had no horizontal overflow or broken image and retained the
  expected form/download counts.
- Scrolled browser checks confirmed each section navigation aligns directly below the 77-pixel
  Header. RFQ query parameters correctly prefilled product and quantity fields.

**Known Issues**

- The About hero uses a clearly labeled representative product-range image; verified company-owned
  premises, team, warehouse, inspection, packing and shipment photography is still unavailable.
- Product-specific data sheets remain request-based until the exact product evidence is approved.
- Production deployment and one controlled real-browser RFQ delivery to the configured mailbox were
  not performed in this phase.

**Next Recommended Step**

- Upgrade the 17 guide-detail pages as one controlled page family, preserving their technical
  content, article schema, buyer tools and product/category links.

## 2026-08-21 - V2 Phase 3D Technical Buyer Guide Details

**Task**

Rebuilt the 17 guide-detail pages as one evidence-led technical publication family. Preserved every
guide URL, structured-data contract, worksheet, specialist RFQ tool and product relationship while
improving long-form hierarchy and mobile readability.

**Files Changed**

- `app/guides/[slug]/page.tsx` - rebuilt the shared guide-detail hierarchy, navigation, article,
  checklist, buyer-tool, related-content, FAQ and RFQ presentation.
- `components/content/GuideContents.tsx` - added responsive desktop and mobile guide contents.
- `components/content/ComponentReferenceTable.tsx` - added responsive technical component and
  sourcing-decision reference rows.
- `components/content/DownloadCard.tsx` - added buyer-tool-specific action labels while retaining
  the shared download pattern.
- `docs/DESIGN_SYSTEM.md` and this changelog - documented the guide-detail system and validation.

**Components Changed**

- Created `GuideContents` and `ComponentReferenceTable`.
- Extended `DownloadCard` with an optional action label.
- Reused `PageSectionNav`, `ProductGrid`, `BuyerPathList`, `WeldingMachineRfqBuilder`,
  `FaqSection`, `RfqCta`, `Container`, `Section` and `ButtonLink`.
- Removed no guide route, worksheet, interactive builder, schema or content record.

**Data Changed**

- No guide, company, product, compatibility, technical, certification or commercial data changed.
- All 17 guide records, four component references, specialist RFQ tools and related relationships
  continue to use their existing content sources.

**Visual Changes**

- Guides now use a technical-reference table, continuous numbered article and restrained sticky
  contents instead of repeating the same card treatment for every section.
- Buyer evidence checklists and downloadable RFQ tools have a clear decision sequence.
- Related categories, products and guides are visually distinct and ordered by buyer usefulness.
- Mobile reference rows, article contents, forms and actions use deliberate stacking without
  compressed desktop tables.

**SEO Impact**

- Preserved all guide URLs, canonical metadata, Article, BreadcrumbList and FAQ structured data.
- Kept visible H1s and guide metadata aligned and retained required RFQ snippet regions.
- Strengthened contextual navigation to categories, products, related guides and RFQ without
  adding duplicate or thin pages.

**Validation**

- ESLint, TypeScript and Next.js production build passed; 91 pages generated.
- SEO audit, 81-page built internal-link audit, snippet hygiene, robot guide, welding-machine RFQ
  builder, RFQ constraints, performance budget and secret scan passed.
- Playwright checked representative compatibility, RFQ and equipment guides at 360, 768 and 1440
  pixels. All nine states returned 200, used one H1, had no horizontal overflow or broken images,
  retained the expected technical sections and tools, and aligned the sticky navigation below the
  Header.

**Known Issues**

- Some related products still rely on reviewed catalog crops rather than a complete company-owned
  multi-angle image set.
- Technical guide content deliberately leaves exact product fit, dimensions, ratings and compliance
  evidence to quotation or approved documentation.
- Production deployment and one controlled live RFQ mailbox-delivery test were not performed.

**Next Recommended Step**

- Audit the remaining product evidence and image-governance backlog, then improve the strongest
  search-impression product/category opportunities without publishing unverified technical claims.

## 2026-08-21 - V2 Phase 4A Product Image Evidence Queue

**Task**

Closed the gap between the three missing-photo draft products and the wider image-governance
backlog. Rebuilt the generated task list around all registered assets and made product-gallery
captions reflect exact-product versus family-reference evidence.

**Files Changed**

- `scripts/generate-product-image-tasks.ts` - generates a prioritized provenance, rights,
  exact-match, resolution and replacement queue from the governed image registry.
- `scripts/product-image-asset-utils.ts` - detects PNG/JPEG by file signature and warns when the
  extension and real file format differ.
- `scripts/report-product-image-assets.ts` - reports file-format corrections and signature-based
  dimensions alongside rights, source, resolution and duplicate-image gaps.
- `docs/product-image-tasks.csv` - refreshed from three missing-photo tasks to the complete 46-asset
  evidence queue.
- `docs/product-image-asset-report.md` - refreshed dimensions and file-format correction section.
- `components/content/ProductGallery.tsx` and `ProductGalleryViewer.tsx` - pass and disclose the
  governed content-match and publication status.
- `.github/workflows/quality.yml` - regenerates and diff-checks the image evidence task queue.
- `README.md`, `docs/DESIGN_SYSTEM.md` and this changelog - documented workflow and disclosure rules.

**Components Changed**

- Extended `ProductGalleryViewer` with evidence-aware captions.
- Removed no product image, route, product, gallery action or asset-registry row.

**Data Changed**

- No image was marked exact, rights-approved or search-eligible.
- No product, specification, compatibility, price, certification, SKU or publication status changed.
- The generated queue now contains 46 actionable assets: four P0, 23 P1 and 19 P2 tasks.
- Three contact-tip files were identified as PNG content stored under `.jpg` paths; they remain
  published legacy references and are queued for reviewed re-export or rename.

**Visual Changes**

- Product detail galleries now say “product-family reference image” for current family-level legacy
  assets. Future exact, reviewed assets will say “reviewed product image”.
- Card imagery and gallery geometry are unchanged.

**SEO Impact**

- Product URLs, canonical metadata, structured data, sitemap and image paths are unchanged.
- Evidence-aware captions reduce the chance that a family-level visual is interpreted as proof of
  exact SKU geometry.

**Validation**

- Image-asset validation and image-task generation passed with no blocking errors.
- Signature detection reported the three known extension/content mismatches as warnings.
- ESLint, TypeScript and Next.js production build passed; 91 pages generated.
- SEO audit, 81-page built internal-link audit, snippet hygiene, performance budget and repository
  secret scan passed.
- Playwright checked the contact-tip and MB15 gas-nozzle product galleries at 360 and 1440 pixels.
  All four states returned 200, used one H1, had no horizontal overflow or broken images, retained
  the expected gallery counts and showed the evidence-aware family-reference caption.

**Known Issues**

- All 46 governed assets still require explicit usage-rights review; none is yet search eligible as
  an exact-product asset.
- Nine assets still have unknown source provenance, including four active main-image P0 tasks.
- Three files still need reviewed re-export or rename so their extensions match the actual image
  format. No automatic binary conversion was performed because product geometry must be preserved.

**Next Recommended Step**

- Complete the four P0 source/provenance decisions, then capture company-owned exact-product views
  for the 15AK contact tips, holder and nozzle while confirming the 15 governed technical facts.

## 2026-08-21 - V2 Phase 4B 15AK Factory Evidence Workbook

**Task**

Created a low-friction internal workbook that turns the highest-priority 15AK technical, image and
provenance gaps into structured factory/reviewer inputs without enabling automatic publication.

**Files Changed**

- `docs/operations/15ak-factory-evidence-handoff.md` - documented the workbook, accepted evidence,
  controlled CSV/registry update and required validation sequence.
- `README.md` - linked the 15AK evidence handoff from repository operations documentation.
- `docs/CHANGELOG_AI.md` - recorded the operational artifact and evidence boundary.
- Generated operational artifact: `arcfort-15ak-factory-evidence-intake.xlsx` in the task output
  directory; the existing CSVs remain canonical.

**Components Changed**

- None. This phase adds an internal evidence-collection artifact, not a public website component.

**Data Changed**

- No technical value, product record, image status, compatibility relationship or publication
  state changed.
- The workbook projects four unresolved P0 provenance decisions, 15 technical-fact review rows and
  20 exact-product image requests from existing governed sources.

**Visual Changes**

- None on the public website.
- The internal workbook uses ArcFort industrial-blue hierarchy, pale-orange input cells, frozen
  headers, filters, status dropdowns and formula-driven readiness counts.

**SEO Impact**

- None. No URL, metadata, schema, sitemap, image path or indexation state changed.

**Validation**

- Workbook summary formulas returned four unresolved P0 decisions, zero confirmed technical facts
  and zero approved image requests, matching the governed repository state.
- Formula-error scan found no `#REF!`, `#DIV/0!`, `#VALUE!`, `#NAME?` or `#N/A` cells.
- All four worksheets were rendered and visually reviewed for hierarchy, clipping, wrapping,
  editable-input distinction and table readability.

**Known Issues**

- The workbook still requires real factory/product-owner input; it intentionally contains no new
  confirmed technical or image evidence.
- Completed workbook rows require manual evidence review and controlled transfer to canonical CSVs.

**Next Recommended Step**

- Have the product owner resolve the four P0 provenance rows first, then complete the 15 technical
  confirmations and capture the requested exact-product image sets.

## 2026-08-25 - V2 Release Candidate Consolidation And QA

**Task**

Audited the complete uncommitted V2 website and data-governance worktree, regenerated the governed
reports, closed two buyer-path/mobile issues and verified the result as one reviewable release
candidate without promoting unconfirmed product evidence.

**Files Changed**

- `app/rfq/page.tsx` - links RFQ buyers directly to the quality inspection workflow.
- `components/navigation/MobileNavigation.tsx` - reserves space for the fixed mobile inquiry bar so
  the open menu and its final actions remain reachable.
- `docs/site-wide-upgrade-roadmap.md` - records the verified 91-page build and governed 15AK series
  page.
- Governed product, image, series, compatibility, technical and acquisition reports were
  regenerated from their canonical sources.
- `docs/CHANGELOG_AI.md` - records the release-candidate audit and remaining evidence constraints.

**Components Changed**

- Refined `MobileNavigation`; no component, route, form or buyer tool was removed.

**Data Changed**

- No product value, compatibility relationship, image-rights state, technical confirmation,
  company fact or publication status changed.
- The verified governed state remains 43 product records, 40 active products, three image-blocked
  drafts, 46 image assets, one published series, four reference-only relationships and 15 technical
  facts awaiting confirmation.

**Visual Changes**

- The 360px mobile menu now ends above the fixed inquiry controls and can scroll its `Contact Sales`
  action fully into view.
- No desktop page composition or product geometry changed.

**SEO Impact**

- Preserved all public URLs, canonicals, metadata, schema, sitemap records and redirects.
- Strengthened the RFQ-to-quality internal link by targeting the visible inspection workflow.
- The production build continues to expose 40 product pages, six categories, one series page, six
  applications and 17 guides.

**Validation**

- Product CSV, image presence, image registry, product-series evidence, 359 component facts, 121
  component candidates, 181 image requests, compatibility registry and 15 technical facts passed
  their domain validators.
- ESLint, TypeScript and Next.js 15 production build passed; 91 pages generated.
- RFQ constraints, email templates, provider timeout, product search, category/OEM/distributor RFQ
  builders, company profile, quality control, shipping terms, robotic torch and sender-domain tests
  passed.
- SEO, 81-page built internal-link, snippet hygiene, performance budget and 328-file secret scans
  passed.
- Playwright checked 11 representative routes at 360, 768 and 1440 pixels plus the open mobile menu:
  all 34 states returned the expected content, one H1, no horizontal overflow, no broken images and
  no browser console errors. The mobile menu/sticky-control overlap and final-action reachability
  checks passed after refinement.

**Known Issues**

- All 46 product image assets still require explicit usage-rights review; nine have unknown source
  provenance and four active main images remain P0 decisions.
- Three products remain drafts until reviewed exact-product images are supplied.
- The 15 governed 15AK technical facts and all compatibility relationships still require qualifying
  evidence before confirmation.
- Sales and buyer inbox placement, exposed Resend-key rotation, Search Console submission and
  analytics confirmation remain external operational checks.
- Production deployment was not performed in this consolidation phase.

**Next Recommended Step**

- Resolve the four P0 image provenance decisions and complete the 15AK factory technical/image
  intake before publishing another series or expanding the active SKU count.

## 2026-08-25 - 15AK Airtable Evidence Intake

**Task**

Created a private, reviewer-friendly Airtable intake for 15AK technical and product-image evidence,
then documented the boundary that keeps repository data authoritative.

**Files Changed**

- `docs/operations/airtable-15ak-evidence-intake.md` - cloud intake purpose, authority boundary,
  canonical mapping, transfer procedure and proposed companion file-request configuration.
- `knowledge-base/decisions/2026-08-25-airtable-evidence-intake-boundary.md` - durable decision against
  automatic publication or a second source of product truth.
- `README.md` - linked the Airtable intake workflow from the 15AK evidence and useful-document sections.
- `docs/CHANGELOG_AI.md` - recorded this operational integration.

**Components Changed**

- None.

**Data Changed**

- Created the private Airtable base `ArcFort Weld - 15AK Evidence Intake` with five workflow records,
  four P0 image-decision records, 15 technical-review records and 20 image-request records.
- No public or canonical product data changed. All technical rows remain
  `NEEDS_FACTORY_CONFIRMATION`; all image requests remain `requested`; all P0 decisions remain
  `Needs review`.

**Visual Changes**

- None.

**SEO Impact**

- None. Public URLs, metadata, schema, sitemap and indexability states are unchanged.

**Validation**

- Verified Airtable table counts and status distributions after seeding.
- Confirmed that the base contains no confirmed technical value, approved image or search-eligible
  publication state.
- Ran the repository technical-fact, product-image asset and secret-pattern checks after documenting
  the workflow.

**Known Issues**

- The four P0 image provenance decisions, 15 technical facts and 20 requested image views still need
  real reviewer evidence.
- A Dropbox companion file request was not created because its exact folder, title, deadline and
  open/closed state require explicit owner confirmation.
- Airtable remains private external account state and has no automatic repository synchronization.

**Next Recommended Step**

- Approve the proposed Dropbox intake configuration, then collect original 15AK product photos and
  exact-SKU evidence for review and controlled repository transfer.

## 2026-08-25 - Contact Tip Image Encoding Correction

**Task**

Corrected three contact-tip image files whose `.jpg` extension did not match their PNG-encoded
content, without changing public paths or upgrading their evidence status.

**Files Changed**

- `public/images/products/mig-contact-tip-m6-0-8mm.jpg` - re-exported as real JPEG at 750 x 750.
- `public/images/products/mig-contact-tip-m6-1-0mm.jpg` - re-exported as real JPEG at 750 x 750.
- `public/images/products/mig-contact-tip-m6-1-2mm.jpg` - re-exported as real JPEG at 750 x 750.
- `docs/product-image-tasks.csv` - regenerated the governed image action queue.
- `docs/product-image-asset-report.md` - regenerated the image asset readiness report.
- `docs/product-image-source-audit.md` - recorded the correction and unchanged evidence boundary.
- `docs/CHANGELOG_AI.md` - recorded this controlled asset correction.

**Components Changed**

- None.

**Data Changed**

- No product field, image path, publication state, source, ownership or usage-rights state changed.
- File-format correction count decreased from three to zero.

**Visual Changes**

- None intended. Dimensions, crop and composition remain unchanged.

**SEO Impact**

- Existing image URLs and product URLs are preserved. Correct MIME-compatible encoding reduces the
  risk of image processing or caching inconsistencies.

**Validation**

- Product image asset validation passed for 46 assets with zero file-format corrections.
- Product image task and asset reports regenerated without upgrading any evidence state.
- Product, SEO, lint, TypeScript and production-build checks were run before publication.

**Known Issues**

- The three files still reuse the same family-level visual and remain unresolved P0 provenance
  decisions.
- Forty-three legacy public reference assets still require explicit usage-rights confirmation.
- Two duplicate-content groups still need variant-specific replacements.

**Next Recommended Step**

- Collect rights-approved, exact-SKU front, connection/detail and packaging views for the 15AK
  contact-tip variants through the governed evidence intake.

## 2026-08-25 - Unassigned Product Image Triage System

**Task**

Converted the 73 unassigned files in `public/images/products/` from an unstructured folder backlog
into a governed candidate-review system without assigning any file to an exact SKU.

**Files Changed**

- `data/evidence/local-product-image-triage.csv` - canonical candidate, visual-family, rights,
  exact-match, review and priority records for every unassigned product-image file.
- `scripts/validate-local-image-triage.ts` - validates schema, allowed states, file coverage,
  uniqueness, canonical-registry separation and approval evidence gates.
- `package.json` - added `npm run images:triage:validate`.
- `.github/workflows/quality.yml` - added local-image triage validation to the product-image CI gate.
- `AGENTS.md` - added permanent unassigned-image governance and migration rules.
- `docs/QA_CHECKLIST.md` - added the triage validator to product/image checks.
- `docs/operations/airtable-15ak-evidence-intake.md` - documented the fifth Airtable table and its
  canonical repository mapping.
- `knowledge-base/decisions/2026-08-25-airtable-evidence-intake-boundary.md` - recorded the expanded
  cloud-review scope and repository authority.
- `README.md` - documented the candidate CSV and validation command.
- `docs/CHANGELOG_AI.md` - recorded this image-evidence workflow.

**Components Changed**

- None.

**Data Changed**

- Added 73 local candidate records: 9 P0, 44 P1 and 20 P2.
- Visual-family sorting contains 21 MIG/MAG, 22 TIG, 10 plasma, three welding consumable, eight
  welding accessory, two welding equipment and seven unknown records.
- Added a matching private Airtable `Local Asset Triage` table with 73 records plus evidence,
  reviewer and ISO-date fields.
- All candidates remain `needs_confirmation`, `unverified` and `needs_review`. No canonical product
  assignment or public image state changed.

**Visual Changes**

- None.

**SEO Impact**

- No route, metadata, schema, sitemap or indexability change. The new gate reduces the risk of an
  unreviewed local file entering product image SEO.

**Validation**

- Confirmed one triage row for each of the 73 unassigned product-image files.
- Confirmed zero approved usage-rights records and zero confirmed exact-product matches.
- Confirmed the three image-blocked drafts still have no safe local replacement candidate.
- Ran image triage, image registry, product, SEO, lint, TypeScript and production-build checks before
  publication.

**Known Issues**

- The local filenames and visual-family labels do not establish source ownership or exact-product
  identity.
- No Welding Magnet or dedicated TIG Torch Switch photo was found. Several plasma consumable images
  cannot be identified as a retaining cap without model, drawing or source evidence.
- The nine P0 local family candidates still need source-owner, rights and labeled-sample or drawing
  review before any canonical assignment.

**Next Recommended Step**

- Have the product owner review the nine P0 local candidates and collect exact 15AK product photos;
  then transfer only approved files into `data/assets/product-image-assets.csv`.

## 2026-08-25 - P0 Repository Image Lineage

**Task**

Traced the four unresolved P0 public main images to byte-identical repository copies so future source
review starts from reproducible file evidence rather than visual guesswork.

**Files Changed**

- `data/assets/product-image-assets.csv` - recorded repository-lineage evidence for three contact-tip
  assets and one gas-nozzle asset without changing their governance states.
- `data/evidence/local-product-image-triage.csv` - linked the matching contact-tip and gas-nozzle
  candidates to their Git blob evidence.
- `lib/data/product-image-assets.ts` - regenerated runtime image evidence data.
- `knowledge-base/assets/p0-repository-image-lineage.md` - documented method, hashes, findings,
  evidence boundaries and required resolution.
- `knowledge-base/assets/product-image-governance.md` - added unassigned candidate governance and the
  current baseline.
- `docs/product-image-source-audit.md` - added the P0 lineage conclusion.
- `docs/product-image-tasks.csv` - regenerated from the updated evidence registry; the asset report
  was also regenerated and produced no tracked diff.
- `README.md` - linked the lineage evidence record.
- `docs/CHANGELOG_AI.md` - recorded this evidence improvement.

**Components Changed**

- None.

**Data Changed**

- The three pre-format-correction contact-tip assets share Git blob
  `1876a63cce63de1ba2626d865950a9e13e2bceb1` with `mig-contact-tip.jpg`.
- The current AF-MIG-GN-0008 main asset shares Git blob
  `756d8bd608a3fed0cd83d0cf51f71bcecfebe674` with `mig-gas-nozzle.jpg`.
- No source owner, rights, exact-product, compatibility or publication status was upgraded.

**Visual Changes**

- None.

**SEO Impact**

- None. Product and image URLs, metadata, schema and indexability are unchanged.

**Validation**

- Verified exact Git blob identity for the four asset-to-candidate relationships.
- Regenerated and validated the canonical image asset runtime data, evidence queue and report.
- Revalidated local candidate coverage and approval gates.
- Ran product, SEO, lint, TypeScript and production-build checks before publication.

**Known Issues**

- Repository lineage does not identify the original owner or prove website-use rights.
- Shared contact-tip imagery cannot distinguish the three wire-bore variants.
- Exact product identity for AF-MIG-GN-0008 remains unverified.

**Next Recommended Step**

- Ask the image owner or supplier to confirm the two upstream files, then compare dedicated physical
  variants against labeled samples or controlled drawings before replacing the P0 assets.

## 2026-08-25 - 15AK Component Evidence System

**Task**

Converted the two 15AK company-catalog assembly forms into the same governed component, factory
confirmation and image-intake system used by the later MIG/MAG series.

**Files Changed**

- `data/evidence/product-series-component-facts.csv` - added separate air-valve and standard 15AK
  component facts with source, verification and lifecycle states.
- `data/intake/15ak-series-confirmation.csv` - added exact-candidate factory and SKU confirmation
  rows.
- `data/intake/15ak-image-intake.csv` - added exact candidate main, connection, marking and
  dimensional image requests.
- `data/intake/15ak-product-image-intake.csv` - renamed the existing four-SKU image queue so its
  scope cannot be confused with the new component queue.
- `lib/data/product-series-component-facts.ts` - regenerated the internal runtime registry.
- `scripts/product-technical-evidence-utils.ts` and
  `scripts/report-product-technical-evidence.ts` - updated the product-level image queue path.
- `scripts/report-product-series-components.ts` - added candidate-group identifiers and clearer
  publication-boundary reporting.
- `docs/product-series-component-evidence-report.md`, `docs/product-series-readiness-report.md`,
  `docs/product-technical-evidence-report.md` and `docs/acquisition-readiness-report.md` - refreshed
  internal readiness outputs.
- `knowledge-base/products/15ak-component-evidence.md` - documented source scope, candidate counts,
  dual-assembly separation and confirmation gates.
- `knowledge-base/products/15ak-mig-mag-series.md`,
  `knowledge-base/technical/15ak-technical-evidence-workflow.md`, operational handoff documents,
  `AGENTS.md`, `docs/QA_CHECKLIST.md` and `README.md` - documented the separate product and component
  workflows.

**Components Changed**

- None. The component-evidence registry remains internal and is not projected into public pages.

**Data Changed**

- Added 46 15AK catalog candidates: 23 for the air-valve arrangement and 23 for the standard
  complete-torch arrangement.
- Added 158 field-level catalog facts and 58 governed image requests.
- All new facts and candidates remain `NEEDS_FACTORY_CONFIRMATION`; every image remains `requested`.
- No new SKU, confirmed compatibility relationship, approved image or public technical claim was
  created.

**Visual Changes**

- None.

**SEO Impact**

- None. Public routes, product metadata, structured data, sitemap and indexability are unchanged.

**Known Issues**

- None of the 46 candidates has exact-product factory confirmation, an approved SKU mapping or an
  approved image.
- Similar component names across the two catalog arrangements must remain separate until controlled
  evidence proves they are the same supplied part.
- The private Airtable base still covers the four governed public products only; the broader
  component matrix has not been externally synchronized.

**Next Recommended Step**

- Have the product owner confirm the two complete 15AK assemblies first, then work through the
  nozzle, contact-tip, holder and liner candidates using labeled samples, controlled drawings and
  company-owned images.

## 2026-08-25 - 15AK Buyer Assembly Identification

**Task**

Converted the governed 15AK air-valve and standard complete-torch catalog evidence into a public,
responsive buyer-identification interface without publishing unconfirmed specifications or
compatibility claims.

**Files Changed**

- `lib/content/schemas.ts` - added the reusable product-series assembly-reference contract.
- `lib/data/product-series.ts` - added the two documented 15AK arrangements, buyer checks, SEO copy
  and arrangement-identification FAQ.
- `components/content/SeriesAssemblyComparison.tsx` - added the responsive arrangement comparison
  and evidence-led RFQ prefill action.
- `components/content/ProductSeriesPageTemplate.tsx` - integrated the comparison into the shared
  series page while retaining a fallback for series without arrangement evidence.
- `scripts/test-product-series.ts` - added assembly-reference identity, completeness and 15AK
  separation checks.
- `lib/content/site.ts` - updated the public content modification date.
- `knowledge-base/products/15ak-mig-mag-series.md` - recorded the public projection and evidence
  boundary.
- `docs/CHANGELOG_AI.md` - recorded this phase.

**Components Changed**

- Created `SeriesAssemblyComparison` and added an Arrangements destination to the shared series
  navigation.
- No component or buyer function was removed.

**Data Changed**

- Added two public assembly-reference summaries linked to company catalog pages 7-8 and 9-10.
- No SKU, exact technical value, OEM number, confirmed compatibility, image evidence or commercial
  term changed.

**Visual Changes**

- The 15AK page now separates air-valve and standard complete-torch paths in a two-column desktop
  comparison and a divided vertical mobile layout.
- Component groups, buyer checks and a dedicated RFQ preparation action improve scanability without
  adding marketplace-style badges or nested cards.

**SEO Impact**

- Improved the existing 15AK page title support, meta description, FAQ and visible long-form buyer
  guidance while preserving its URL, canonical, breadcrumb, schema and sitemap entry.
- Added no new indexable route.

**Validation**

- Product-series, series-evidence, component-evidence, compatibility, technical-fact, product,
  image-asset, image-triage, RFQ, search, SEO, snippet, internal-link, secret and performance checks
  passed.
- ESLint, TypeScript and the Next.js production build passed; 91 pages were generated.
- Playwright verified 360, 390, 768, 1024, 1280 and 1440 pixel widths: both arrangements and the
  section navigation rendered, responsive dividers switched correctly, the RFQ prefill retained the
  selected arrangement and evidence boundary, and every state had one H1, no horizontal overflow,
  no broken image and no browser console error.

**Known Issues**

- Both arrangements remain catalog reference only; none of the 46 component candidates has a
  confirmed SKU mapping or approved exact-product image.
- Production deployment and a controlled live RFQ mailbox test are outside this phase.

**Next Recommended Step**

- Collect company-owned complete-torch and connection views for both arrangements, then confirm the
  complete assemblies before reviewing individual replacement components.

## 2026-08-25 - Combined 15AK Factory Evidence Workbook

**Task**

Created one internal Excel handoff that combines the governed 15AK assembly, component-image,
product-technical and product-image queues without changing any canonical or public status.

**Files Changed**

- `docs/operations/15ak-factory-evidence-handoff.md` - updated the sheet model, evidence gates and
  controlled reconciliation procedure for the combined workbook.
- `docs/operations/airtable-15ak-evidence-intake.md` - documented the non-authoritative boundary
  between the workbook, Airtable and canonical repository data.
- `knowledge-base/products/15ak-component-evidence.md` - recorded the reusable reviewer projection.
- `README.md` - linked the combined factory handoff from the 15AK evidence workflow.
- `docs/CHANGELOG_AI.md` - recorded this phase.

**Components Changed**

- None. The workbook is an internal evidence-collection artifact and does not add a public website
  component or route.

**Data Changed**

- Projected 46 assembly candidates, 58 component-image requests, 15 product-technical rows and 20
  product-image requests into five Excel sheets.
- No field moved to `CONFIRMED`; no image moved to `approved`; no SKU, compatibility relationship,
  technical value, image path or publication state changed.
- Every `notes_internal` field was omitted from the workbook.

**Visual Changes**

- Added a restrained industrial-blue Start Here sheet, formula-driven queue summary, frozen data
  headers, pale-orange reviewer-input columns, validation dropdowns and status formatting.
- No public website visual changed.

**SEO Impact**

- None. The workbook remains in the ignored local `outputs/` directory and is not available under a
  public or indexable URL.

**Validation**

- Reopened the exported XLSX and verified five sheets with 30, 51, 63, 20 and 25 used rows.
- Verified source queue counts of 46, 58, 15 and 20, preserved cross-sheet formulas, zero spreadsheet
  formula errors and zero `notes_internal` exposure.
- Rendered and visually reviewed all five worksheets for hierarchy, wrapping, input fields and status
  controls.

**Known Issues**

- The workbook remains empty of confirmed factory responses and approved exact-product images.
- Returned workbooks still require field-by-field repository reconciliation; no direct import is
  allowed.
- Broader Airtable synchronization and Dropbox file collection still require explicit owner
  approval.

**Next Recommended Step**

- Send the workbook and separate photo-shot instructions to the factory reviewer, beginning with the
  two complete 15AK torch arrangements and their machine-side connections.

## 2026-08-27 - Local Product Image Triage Review Board

**Task**

Converted the governed 73-file local product-image backlog into a private visual review surface so
source, usage rights and exact-product identity can be reviewed more efficiently without weakening
the canonical publication gate.

**Files Changed**

- `scripts/local-image-triage-utils.ts` - added the shared CSV model, allowed states and file listing.
- `scripts/validate-local-image-triage.ts` - reused the shared model while preserving validation.
- `scripts/generate-local-image-triage-board.ts` - generated the private, filterable HTML review board.
- `package.json` - added `images:triage:board`.
- `README.md` - documented the local reviewer workflow.
- `knowledge-base/assets/product-image-governance.md` - recorded the authority and transfer boundary.
- `docs/CHANGELOG_AI.md` - recorded this phase.

**Components Changed**

- Added an internal review board with summary counts, priority/family/status filters, original-file
  links and browser-read image dimensions. No public website component or route changed.

**Data Changed**

- Projected all 73 existing triage rows into the generated board.
- No candidate, source, usage right, exact match, review status, product assignment or publication
  state changed.
- `notes_internal` remains excluded from the review artifact.

**Visual Changes**

- Added a restrained industrial-blue local tool with responsive image grids and an evidence-first
  review workflow. No public website visual changed.

**SEO Impact**

- None. The generated board is ignored under `output/`, carries `noindex,nofollow` and is not a
  public route.

**Validation**

- Validated all 73 triage rows and 73 unassigned files with the existing governance gate: 9 P0, 44
  P1 and 20 P2; no candidate was rights-approved or exact-match confirmed.
- Generated the review board and verified 73 rendered candidates, no `notes_internal` exposure and
  correct nine-record P0 filtering.
- Ran browser checks at 360, 768 and 1440 CSS pixels: one H1, zero broken images, zero horizontal
  overflow and zero console errors.
- Visually reviewed the desktop overview plus the mobile filters and first P0 product card.

**Known Issues**

- All 73 candidates still require real source, usage-rights and exact-product decisions.
- The board is intentionally read-only; approved decisions must be reconciled through the canonical
  CSV and asset-registry workflow.

**Next Recommended Step**

- Review the nine P0 candidates first, record real evidence, and move only approved exact-product
  assets into the canonical registry.

## 2026-08-27 - MIG/MAG Series Factory Evidence Workbook

**Task**

Combined the governed 24KD, 25AK, 36KD, 40KD and 501D evidence queues into one internal factory
workbook so candidate identity, exact-item imagery and source conflicts can be reviewed without
creating premature products or public series pages.

**Files Changed**

- `docs/operations/mig-mag-series-evidence-handoff.md` - documented workbook scope, evidence gates,
  conflict resolution and controlled reconciliation.
- `knowledge-base/products/mig-mag-series-evidence-registry.md` - recorded the reusable factory-review
  projection and authority boundary.
- `README.md` - linked the combined MIG/MAG series evidence handoff.
- `docs/CHANGELOG_AI.md` - recorded this phase.

**Components Changed**

- None. The workbook is an internal evidence-collection artifact and adds no public website component
  or route.

**Data Changed**

- Projected 121 component candidates, 181 candidate-specific image requests and 13 controlled source
  conflicts into five Excel sheets.
- No SKU, technical value, compatibility relationship, image path, review state, series publication
  state or public content changed.
- Every `notes_internal` field was omitted from the workbook.

**Visual Changes**

- Added a restrained industrial-blue Start Here sheet, formula-driven series summary, frozen data
  headers, pale-orange reviewer-input columns, validation dropdowns and red conflict controls.
- No public website visual changed.

**SEO Impact**

- None. The workbook remains under the ignored `outputs/` directory and does not create an indexable
  route, metadata or sitemap entry.

**Validation**

- Reopened the exported XLSX and verified five sheets with 30, 10, 126, 186 and 18 used rows.
- Reconciled source counts of 121 candidates, 181 image requests and 13 conflicts, including per-series
  counts of 23/21/24/24/29 candidates and 34/31/35/35/46 image requests.
- Verified preserved cross-sheet formulas, zero spreadsheet formula errors and zero
  `notes_internal` exposure.
- Rendered and visually reviewed every worksheet for hierarchy, wrapping, frozen identifiers, input
  areas and conflict visibility.

**Known Issues**

- All five series remain in `evidence_review`; no candidate has a confirmed SKU mapping or approved
  exact-product image.
- The 13 source conflicts remain blocked until exact-variant Level A evidence is returned.
- Returned workbooks require field-by-field reconciliation; no direct import is allowed.

**Next Recommended Step**

- Send the workbook to the factory reviewer and resolve the 13 conflict rows before creating the
  first 24KD canonical products.

## 2026-08-27 - Product Category Mobile Hierarchy

**Task**

Reduced the first-screen content load across all six product-category pages so buyers reach the
published product range and selection paths sooner, while preserving the complete indexable category
copy and RFQ preparation guidance.

**Files Changed**

- `components/content/CategoryPageTemplate.tsx` - simplified the category hero and moved the full
  sourcing overview and inquiry checklist below the product grid.
- `docs/CHANGELOG_AI.md` - recorded this controlled category-page batch.

**Components Changed**

- Changed the shared `CategoryPageTemplate`; no component was created or removed.

**Data Changed**

- None. Product, category, technical, compatibility, image, company and commercial data remain
  unchanged.

**Visual Changes**

- Category heroes now contain one category message, one concise description and two buyer actions.
- Long SEO copy and the three-part inquiry checklist now form a restrained sourcing overview after
  the product grid instead of delaying products in the first viewport.
- At 360px, the six product sections now begin between 625px and 663px from the page top.

**SEO Impact**

- Preserved all category URLs, metadata, canonicals, structured data, internal links and visible SEO
  copy.
- Moved rather than removed the category introduction, keeping it in server-rendered HTML after the
  primary product range.

**Validation**

- Passed ESLint, TypeScript and the Next.js production build with 91 generated pages.
- Passed SEO, internal-link, snippet-hygiene, performance-budget and secret scans.
- Browser-tested all six categories at 360, 390, 768, 1024, 1280 and 1440 CSS pixels: every route
  returned 200 with one H1, no horizontal overflow, no broken images and no console errors.
- Visually reviewed the MIG/MAG category hero and relocated sourcing overview at mobile, tablet and
  desktop widths.

**Known Issues**

- Product imagery remains the main publication bottleneck: many records still use governed
  family-level references while exact-product rights and identity evidence are pending.

**Next Recommended Step**

- Resolve the P0 product-image evidence queue and promote only approved exact-product assets into the
  canonical registry.

## 2026-08-28 - 15AK Series Publication Gate Correction

**Task**

Corrected the mismatch between the 15AK series publication state and its real image evidence, then
added an automated gate so an indexable series page cannot be created from family-level legacy
images with unresolved usage rights.

**Files Changed**

- `lib/content/product-series-publication.ts` - added the canonical product, image and relationship
  publication evaluator.
- `lib/data/product-series-evidence.ts` and `lib/data/product-series.ts` - retained the 15AK
  candidate while moving it back to evidence review and filtering public series through the gate.
- `lib/content/product-redirects.ts`, `lib/content/site-navigation.ts` and `next.config.ts` - removed
  the premature navigation entry and added a recoverable temporary redirect.
- `scripts/test-product-series-evidence.ts` and `scripts/audit-seo.ts` - enforce image evidence and
  held-series redirect rules.
- `README.md`, `docs/catalog-product-data-audit.md`, `docs/site-wide-upgrade-roadmap.md`, three
  generated readiness reports and the 15AK/MIG-MAG knowledge-base records - synchronized the current
  publication boundary and restoration requirements.
- `knowledge-base/decisions/2026-08-28-15ak-publication-gate-correction.md` - recorded the reusable
  evidence decision.

**Components Changed**

- No UI component was created or removed. The desktop product navigation data no longer exposes the
  held 15AK route.

**Data Changed**

- Changed 15AK from `published` to `evidence_review` and from `reviewed_product_images` to
  `needs_photos`.
- Public product-series count changed from one to zero; the full 15AK candidate, 10 catalog evidence
  records, four reference-only relationships and 15 technical facts remain intact.

**Visual Changes**

- Removed the direct 15AK item from the desktop Products mega menu.
- The MIG/MAG category still presents 15AK as a bounded catalog-reference RFQ choice without a
  misleading public-series link.

**SEO Impact**

- Removed the unready 15AK series URL from the Sitemap and public internal links.
- Added a temporary 307 redirect from the stable series URL to the MIG/MAG category so the held page
  does not return 404 and can be restored at the same URL after evidence approval.
- Production output changed from 91 to 90 generated pages; product, category and guide URLs remain
  unchanged.

**Validation**

- Passed ESLint, TypeScript and the Next.js production build with 90 generated pages.
- Passed product-series evidence, public-series, compatibility, series-component, technical,
  product CSV and image-asset validation.
- Regenerated product-series, component and acquisition readiness reports.
- Passed SEO, built internal-link, snippet-hygiene, performance-budget and secret scans.
- Verified the held URL returns 307 to the MIG/MAG category, Sitemap excludes the series URL, and
  360px/1440px category checks have one H1, no held link, no overflow, no broken image and no console
  error.

**Known Issues**

- The four linked 15AK products still lack rights-approved, exact-product main images.
- All four 15AK relationships remain reference-only and all 15 governed technical facts still need
  exact-SKU confirmation.
- The wider asset registry still contains 43 legacy public references requiring rights review.

**Next Recommended Step**

- Collect and approve exact 15AK main, connection-detail and packaging images for the four canonical
  products, then rerun the gate before restoring the series URL.

## 2026-08-28 - 602 Catalog Identity Conflict And Evidence Queue

**Task**

Reviewed company-catalog PDF page 14 against the official OEM reference, preserved its 602 component
content as governed internal evidence, and blocked the series because the same company page uses a
501D header and 602 complete-torch/technical tables.

**Files Changed**

- `data/evidence/product-series-component-facts.csv` - added 72 sourced 602 facts, including one
  explicit company-catalog identity conflict and four separately labeled OEM reference facts.
- `data/intake/602-series-confirmation.csv` and `data/intake/602-image-intake.csv` - added 22 stable
  component candidates and 37 exact-image requests for factory review.
- `lib/data/product-series-component-facts.ts` - regenerated the runtime evidence projection.
- `lib/data/product-series-evidence.ts` - marked 602 `DATA_CONFLICT` / `blocked`, recorded the missing
  resolution evidence and excluded blocked records from public category/RFQ projection.
- `scripts/test-product-series-evidence.ts`, `scripts/test-mig-rfq-builder.ts` and
  `scripts/audit-seo.ts` - added blocked-series privacy and projection gates.
- `scripts/report-product-series-readiness.ts` and `scripts/report-acquisition-readiness.ts` - added
  blocked-series counts and 602 resolution guidance.
- `knowledge-base/products/602-series-evidence.md` and
  `knowledge-base/decisions/2026-08-28-602-catalog-identity-conflict.md` - documented sources,
  conflict boundary, candidates and reversal conditions.
- `README.md`, `docs/catalog-product-data-audit.md`, `docs/site-wide-upgrade-roadmap.md`,
  `docs/operations/mig-mag-series-evidence-handoff.md`, the MIG/MAG registry and generated readiness
  reports - synchronized totals and the public/private boundary.

**Components Changed**

- No UI component was created or removed. The MIG/MAG category and RFQ builder now receive nine
  non-blocked catalog-reference families instead of all ten evidence records.

**Data Changed**

- Added 72 field facts, 22 candidates and 37 image requests for the 602 review queue.
- Detailed-series totals are now 589 facts, 189 candidates and 276 image requests across seven
  series; 14 facts remain blocked as `DATA_CONFLICT`.
- Changed 602 from `evidence_review` / `NEEDS_FACTORY_CONFIRMATION` to `blocked` /
  `DATA_CONFLICT` and removed it from buyer-facing family choices.
- Added no SKU, compatibility relationship, approved image or confirmed ArcFort Weld technical
  value.

**Visual Changes**

- The ambiguous 602 family is no longer visible in the MIG/MAG catalog-reference list or RFQ
  selector. No layout or styling changed.

**SEO Impact**

- No URL, metadata, schema, sitemap or robots change. No 602 series page existed or was generated.
- The ambiguous family name and source wording are absent from the built MIG/MAG public page while
  the evidence remains available internally.

**Validation**

- Passed ESLint, TypeScript and the Next.js production build with 90 generated pages.
- Passed product-series evidence, public-series, series-component, MIG/MAG RFQ, compatibility,
  technical, product CSV and image-asset validation.
- Regenerated component, series, acquisition, compatibility, technical, product and image readiness
  reports.
- Passed SEO, built internal-link, snippet-hygiene, performance-budget and secret scans.
- Confirmed the built MIG/MAG category contains no 602 catalog-reference, conflicting page-header or
  602 complete-torch wording.

**Known Issues**

- Factory evidence has not resolved whether the company-catalog page header, table, imagery or more
  than one element is incorrect.
- No exact-product 602 image, controlled water/media connection drawing, canonical SKU or governed
  compatibility relationship is approved.
- The ignored five-series factory workbook predates this queue; the canonical 602 CSVs must be
  reviewed directly until the workbook is deliberately regenerated.

**Next Recommended Step**

- Obtain a factory-signed page identity decision and controlled 602 water/media connection drawing,
  then reconcile candidates and images by stable IDs before considering any public projection.

## 2026-08-29 - Public Product Image Evidence Projection

**Task**

Separated retained product-family reference images from rights-approved exact-product images across
buyer-facing cards, galleries and search-image projection.

**Files Changed**

- `lib/content/product-image-evidence.ts` - added the shared exact-image evidence gate and public
  disclosure states.
- `lib/content/product-images.ts` - limited search-image projection to fully evidenced
  `search_eligible` assets while retaining governed legacy references for labeled display.
- `components/content/ProductVisual.tsx`, `ProductGallery.tsx` and `ProductGalleryViewer.tsx` - added
  compact card disclosure and centralized gallery disclosure without exposing internal evidence.
- `scripts/test-product-image-presentation.ts`, `package.json` and `.github/workflows/quality.yml` -
  added a focused regression test and CI gate.
- `scripts/audit-built-product-image-evidence.ts` - added a post-build audit across public product
  HTML, social metadata, structured data and the image sitemap.
- `README.md` and `docs/QA_CHECKLIST.md` - documented the public-display and search-index boundary.

**Components Changed**

- Changed `ProductVisual` cards to show a restrained image-evidence caption.
- Changed `ProductGalleryViewer` to receive only a public evidence state instead of registry status
  fields.
- Created no new public page or route and removed no component.

**Data Changed**

- No product facts, image files, asset assignments or registry statuses changed.
- Existing `legacy_reference` assets remain buyer-facing migration references but no longer enter
  product metadata, structured data or image sitemap projection.

**Visual Changes**

- Product cards now distinguish family reference imagery from future reviewed exact-product imagery
  with a small caption below the image.
- Existing detail-gallery captions retain the same buyer meaning through one shared evidence helper.

**SEO Impact**

- Product URLs, canonicals, titles, descriptions and page content remain unchanged.
- Only fully evidenced `search_eligible` images may now enter Open Graph metadata, Product/WebPage
  JSON-LD or image sitemap entries. Current legacy references are intentionally excluded.

**Validation**

- Passed the focused public image-presentation test, shared image-readiness test, canonical image
  registry validation and product image-file check. The expected three draft-product image warnings
  remain non-blocking.
- Passed ESLint, TypeScript, product CSV validation, source SEO audit, built internal-link audit,
  snippet hygiene, performance budget and tracked/untracked secret scanning.
- Passed the Next.js production build with 90 generated pages.
- Passed the post-build image-evidence audit across 43 public assets: every legacy reference is
  disclosed, none enters social metadata, structured data or the image sitemap, and zero assets are
  currently projected as rights-approved exact search images.
- Inspected homepage/category product cards and a representative product detail page at 360, 390,
  768, 1024, 1280 and 1440 CSS pixels in the local production server. No horizontal overflow,
  caption clipping, action overflow or browser-console error was found. Temporary review screenshots
  were inspected in the browser and were not retained as repository artifacts.

**Known Issues**

- No current product image has completed the approved-rights, exact-product and source-owner evidence
  gate, so product-specific search-image projection remains empty until reviewed assets are supplied.
- Retained legacy images still require source, usage-rights and exact-SKU review or replacement.

**Next Recommended Step**

- Resolve the four P0 unknown-provenance main images, beginning with the three M6 contact-tip variants,
  using original source files or newly captured exact-product photography.

## Entry Template

```markdown
## YYYY-MM-DD - Task Name

**Task**

Short objective and reason for the change.

**Files Changed**

- `path/to/file` - purpose

**Components Changed**

- Created, changed or removed components; write `None` when not applicable.

**Data Changed**

- Product, company, SEO, analytics or operational data affected; write `None` when not applicable.

**Visual Changes**

- Buyer-visible design impact; write `None` when not applicable.

**SEO Impact**

- URLs, metadata, schema, sitemap or internal-link impact; write `None` when not applicable.

**Validation**

- Commands and manual checks completed.

**Known Issues**

- Missing evidence, blocked checks, drafts and operational risks.

**Next Recommended Step**

- One highest-impact follow-up.
```

## 2026-09-03 - Console M2 Implementation And Staging Access Boundary

**Task**

Implement the owner's approved M2-A/B/C/D/E scope as a disabled-by-default, read-only local Console.
M2 exit and real owner onboarding are not complete.

**Files Changed**

Public route files moved to `app/(public)/`; `app/layout.tsx`, not-found recovery, `next.config.ts`,
`app/robots.ts`, `middleware.ts`, new `app/(console)/console/`, `components/console/`, `lib/console/`,
two Console tests, source-path tests/audits, performance manifest paths, CI, package/lock/environment
example, local Auth templates/config, README, Goal/design docs, M2 plan/runbook and the dated access
decision. Earlier uncommitted M1 completion evidence was retained. See the M2 runbook for file groups.

**Data Changed**

No product, technical, compatibility, image or public content facts changed. Hosted Auth in staging
`fdsvzuqixppsakukkrsf` changed only signup closure, site URL and two exact loopback callbacks, with
complete unrelated-field readback parity. No user, role, invitation, SMTP or billing change occurred.

**SEO Impact**

Existing public URLs/content/canonicals/sitemap retained; Console excluded from indexing/tracking.
Social-image endpoints kept outside the public group to avoid a Next 15 group-derived URL suffix.

**Known Issues**

First owner mailbox missing. Free-plan default email provider rejected custom invite/recovery
templates with HTTP 400, so hosted templates remain unchanged and onboarding needs a separately
approved delivery solution. Isolated CI and authenticated browser handoff are still being validated.
Existing dependency chains report seven advisories; no force framework upgrade, merge or deployment.

**Reusable Knowledge Added**

`knowledge-base/decisions/2026-09-03-console-m2-access-boundary.md` records layout, session/RLS,
readiness pagination and the actual provider restriction. Local templates do not prove hosted email.

**Next Recommended Action**

Finish candidate-specific CI, then resolve the named owner mailbox and approved Auth mail delivery
before any real invitation, owner role or M2 activation. Do not start M3/product publishing.

## 2026-09-04 - Console M2 Candidate Verification And Response Isolation

**Task**

Resolve the two first-run CI failures, prove the isolated Console access model and close a root 404
payload leak found by the new HTTP gate. Real-owner onboarding remains outside this completed batch.

**Files Changed**

Corrected the local Auth email-provider setting and isolated pagination fixture, bound the existing
distributor social preview URLs explicitly, added a neutral root fallback plus public catch-all,
added `scripts/console/test-console-http.ts`, and updated the M2 operating records.

**Data Changed**

No product, compatibility, technical, image or company facts changed. No hosted user, role,
invitation, SMTP setting, product row or publication record changed.

**SEO Impact**

Public URLs, canonicals, structured data and buyer-facing 404 shell remain intact. Distributor Open
Graph/Twitter metadata again resolves to the stable 1200x630 routes. Console responses now exclude
the public shell's schema/navigation payload and remain noindex, nofollow and noarchive.

**Validation**

Final GitHub Actions run `33815534865` passed quality and isolated database jobs at commit `44f1ee9`,
including Auth/RLS, session refresh, role revocation and 1,103-row pagination. The latest local build, snippet audit,
HTTP privacy/public-shell checks and 360/390/768/1440 browser review passed. Authenticated browser and
real inbox checks remain deliberately unclaimed.

**Known Issues**

The first administrator mailbox has not been named. Hosted custom invitation/recovery templates are
blocked by the Free-plan default mail provider unless a separately approved SMTP/delivery solution is
configured. Existing dependency audit advisories remain for pre-existing dependency chains.

**Reusable Knowledge Added**

The M2 access-boundary decision now records why the root fallback must stay neutral even when an
apparently unused public 404 is only serialized into a private React Server Component response.

**Next Recommended Action**

Choose the first administrator mailbox and approve a distinct Supabase Auth mail-delivery solution;
then invite exactly one owner, verify real inbox receipt/login and complete authenticated browser QA.

## 2026-09-06 - Staging Auth SMTP Handoff And Local Mail Isolation

**Task**

Close the approved staging SMTP configuration/handoff batch and prevent the shared local/CI stack
from using a real mail transport. Record the named first-owner invitation without claiming completed
M2 activation. This entry includes the 2026-09-05 provider actions and their 2026-09-06 follow-up.

**Files Changed**

- `supabase/config.toml`: local/disposable scope warning; external SMTP removed before commit.
- `supabase/config.staging.toml`: new non-loaded, secret-free hosted policy reference.
- `.env.example`: operator-only SMTP environment name, explicitly excluded from app/CI runtime.
- `scripts/console/test-console-boundaries.ts`: collector-only mail guard and negative controls.
- `package.json`, `.github/workflows/quality.yml`: run the guard before local/CI database startup.
- `docs/operations/console-staging-auth-smtp.md`: provider evidence, drift correction and owner handoff.
- `knowledge-base/decisions/2026-09-06-console-staging-auth-mail.md`: distinct local, staging and
  production mail authority; supersedes the prior missing-mailbox/SMTP gate only.
- `README.md`, `docs/CODEX_GOAL.md`, both M2 plan/implementation records and this log: current phase
  state and remaining activation gates. Old dated log/decision history is retained.

**Data Changed**

Staging Auth SMTP and invite/recovery templates configured with explicit owner approval. Exactly one
invitation sent to the owner-selected `info@arcfortweld.com`; Resend reported Delivered. The account
remained unconfirmed on the 2026-09-06 read-only check; the owner later reported no received invitation.
No role grant, product/source/technical/media
change, production RFQ update, billing change or publication occurred. One-time encrypted key handoff
material and retired helper scripts were removed from the ignored temporary directory.

**Components And Visual Changes**

None. Existing read-only Console and public page components are unchanged.

**SEO Impact**

None. Public URLs, canonical metadata, schema, sitemap, robots and RFQ code remain unchanged.
Console remains excluded from search and unavailable on Vercel/production.

**Validation**

Local lint, typecheck, build (92 pages), Console boundary/config checks, migration/shadow validation,
RFQ unit tests, secret scanning, SEO/internal-link checks and unchanged performance budgets passed.
The actual loopback server's HTTP privacy/CSRF/public-shell checks passed, and the login form rendered
in the browser. No authenticated owner session was exercised. Candidate-specific Linux database/Auth
CI is required on PR #130; its exact run/commit result is recorded in the PR, not inferred from local
checks or earlier green runs. No merge or production deployment is included.

**Known Issues**

CLI `config push` immediately applied omitted defaults during the SMTP change. TOTP, mail frequency
and OTP length drift was explicitly restored; a storage update was rejected by the provider without
a plan upgrade. Later CLI reconciliation reported all projected services up to date, not complete
Management API field parity. The runbook retains this distinction. Owner receipt/password/login,
verified-role assignment and authenticated responsive QA remain open. Prior dependency advisories and
the separately exposed production credential require their own scoped remediation; neither was
silently changed here.

**Reusable Knowledge Added**

The dated mail decision and runbook separate safe local mail capture, approved hosted Auth, production
RFQ credentials, CLI projection evidence and actual inbox/identity verification.

**Next Recommended Action**

Verify the PR's isolated CI result, then complete the real-owner invitation/password handoff at the
running loopback Console. Grant only the intended existing owner role after identity verification.
Do not start M3 editing or product publishing from a provider-delivered invitation alone.

## 2026-09-06 - Approved Owner Mailbox Replacement And CI Readback

**Task**

Resolve the reported invitation-address mismatch within the approved staging onboarding scope.
After explicit owner confirmation, send one invitation to the replacement Outlook login address.
Retain the prior unconfirmed account without granting a role or changing public business contacts.

**Files Changed**

`README.md`, `docs/CODEX_GOAL.md`, the M2 plan and implementation records, the staging Auth mail
runbook, this log, and new `knowledge-base/decisions/2026-09-06-console-owner-mailbox.md`.
Only non-public operating records changed; no application component was created, changed or removed.

**Data Changed**

One new staging Auth invitation/account for the explicitly approved replacement mailbox. Fresh
project identity/health and zero-matching-account checks passed before sending. Resend reported
Delivered for the expected recipient/subject. No role grant, auto-confirmation, password assignment,
old-account deletion, public company email, production RFQ, DNS, product or technical data change.
Current recipient authority is centralized in the runbook rather than repeated across page configs.

**SEO And Visual Impact**

None. Production and public data sources remain untouched; Console remains loopback-only/noindex.

**Validation**

Read back run `33998964482` as successful for exact commit
`f906f3c8d5afd4be2d52a1b8ebd3a091f42d927a`: quality and isolated database/Auth jobs both passed,
including mail isolation before startup, reset, SQL/RLS gates, types and double shadow import.
The prior observation block was an approval-quota error, not a CI failure. Loopback HTTP privacy,
unauthenticated access and public-shell checks passed again; the real browser login form rendered.
This follow-up changes documentation only and does not prove actual owner inbox/login completion.

**Known Issues**

Owner password setup, real login, verified role grant and authenticated responsive QA remain open.
The earlier domain-address invitation was not received in the owner's everyday mailbox; forwarding
has not been proved or modified. Existing production credential/dependency warnings remain scoped
separately. No merge, production deployment or product publication occurred.

**Reusable Knowledge Added**

The dated replacement decision preserves mailbox authority and forbids treating provider delivery
as identity proof or applying a later role grant to the superseded account.

**Next Recommended Action**

Let the owner open the new invitation on the computer running Console, set their own password, then
verify that exact identity before assigning the single intended owner role and completing M2 QA.

## 2026-09-06 - Protected Mobile Entrance Preparation And Password-State Check

**Task**

Prepare the owner-approved protected HTTPS staging entrance, then pause external activation after
the owner reported setting a password. Verify the actual approved identity instead of assuming the
invitation handoff succeeded. This records a local implementation checkpoint, not M2 completion.

**Files Changed**

- `.env.example`, `package.json`, `package-lock.json`, `.github/workflows/quality.yml`
- `lib/console/config.ts`, `lib/console/client.ts`, `lib/console/server.ts`, new `lib/console/entrance.ts`
- `middleware.ts`, `app/(console)/console/auth/session/route.ts`, `app/(console)/console/auth/callback/route.ts`
- `scripts/console/test-console-boundaries.ts`, `scripts/console/test-console-http.ts`, new `scripts/console/test-console-entrance.ts`
- `README.md`, `docs/CODEX_GOAL.md`, `docs/operations/console-staging-auth-smtp.md`
- New `docs/operations/console-mobile-staging.md`, new `knowledge-base/decisions/2026-09-06-console-mobile-entrance.md`, this log

Two ignored, credential-free local helpers were also adjusted: the owner preflight now reports
confirmation/sign-in/roles for the exact expected identity, and the startup helper explicitly retains
loopback mode and removes Access configuration. Neither helper is a deployment artifact.

**Components And Data Changed**

No UI components created/removed and no product/company/compatibility/media records changed.
Add a default-off exact-host Access entrance with signed JWT verification, one-mailbox binding,
HTTPS cookies and separate public-route/RFQ denial. Preserve Supabase identity/current-role/RLS
checks and Vercel rejection. Promote the already installed lightweight `jose` version to a direct
dependency; import only verification modules in the Edge runtime.

Read-only hosted preflight matched the approved project/name/organization/region/health and exactly
one expected replacement account. Its email was still unconfirmed, sign-in timestamp absent and
roles empty after the owner's password report. No password, Auth setting, invitation, role, DNS,
Cloudflare resource, production secret or production deployment was changed.

**SEO And Visual Impact**

Public URLs, metadata, schema, sitemap, robots and RFQ behavior remain unchanged. The candidate
staging host denies public routes, disallows indexing and preserves private/no-store/no-referrer
responses. No visual redesign. The existing loopback login form renders; real-owner views and a
live mobile HTTPS session remain unverified.

**Validation**

Local entrance signed-token/configuration/expiry/identity/CSRF/cookie/route tests, existing boundary
tests, lint, typecheck, RFQ tests, build (92 static pages), SEO audit, built internal links and
performance budgets passed. HTTP smoke tests verified exact staging Host denial and public-shell
retention. The initial Host probe used Node fetch, which rewrote the header; use `node:http` for
virtual-host tests, not a weakened application check. Synthetic fixture labels were clarified after
the secret scanner flagged literal test assignments; the scanner itself was not weakened.

A local generated build manifest was inadvertently printed while checking matchers. Only ephemeral
Next build metadata keys were present, not Supabase, SMTP, account or production credentials. The
local Server Action key and build metadata were regenerated before restoring the service; future
manifest inspections must project matcher fields only, never print the environment section.

**Known Issues**

Live activation is **BLOCKED**: Cloudflare connector authentication failed and its browser is logged
out; exact account/plan/DNS/Access provisioning is unverified. The candidate URL is not live. Owner
password-page/account clarification is required before granting any role. No live Access result,
owner login or inbox result is implied by offline QA. No PR merge or production deployment.

**Reusable Knowledge Added**

The new decision and runbook separate temporary protected mobile access from permanent hosting,
document exact origin/issuer/audience gates, forbid public Quick Tunnel/password bypass, and preserve
the evidence distinction between a password report, Auth confirmation and actual owner login.

**Next Recommended Action**

Clarify which account/page received the password and complete the approved identity handoff. If
mobile access is still needed, restore Cloudflare authentication, verify the exact dedicated
hostname/policy and activate only after the runbook's live protection gates pass.

## 2026-09-07 - Mobile Entrance Host Review And PR Preparation

**Task**

Finish review of the default-off mobile entrance candidate for the already authorized PR #130.
Do not enable the entrance, send invitations or grant a role while the password-page discrepancy
remains unresolved. The previous checkpoint lists the complete 20-file implementation batch.

**Files Changed**

Within that batch, refine `lib/console/entrance.ts`, `middleware.ts` and the three Console entrance,
boundary and HTTP test scripts. Update `README.md`, `docs/CODEX_GOAL.md`, the mobile staging and
Auth mail runbooks, and this log with current provider evidence. No new UI component or product data.

**Data Changed**

None. A fresh read verified the same approved staging account remains unconfirmed with no sign-in
timestamp or role. Cloudflare zone/Access reads now succeed for the existing account and active
ArcFort zone. No candidate app, named tunnel or DNS record exists. Billing/subscription reads alone
are unauthorized; Free-plan availability is not yet proven. No external settings or account writes.

**SEO Impact**

Retain all public SEO and RFQ behavior. Staging host classification now handles explicit ports,
uppercase and trailing-dot variants for denial, while authentication still requires the exact
canonical origin. Escape literal dots in Next's host matcher. No additional public page or indexable
product was created.

**Validation**

Reviewed Next's actual host-matcher implementation and Cloudflare's documented identity/service
token claims. Offline tests include global-session rejection and future not-before timestamps.
Build generated 92 static pages; lint, typecheck, entrance/boundary tests, repository secret scanning
and built HTTP checks passed, including Host variants and retained public shell. The public staging
activation gate remains **BLOCKED**, distinct from local implementation checks. CI must be read back
for the exact pushed commit; prior green CI is not inherited.

**Known Issues**

The owner must clarify which password page/account was used. Actual invitation confirmation/login,
one intended owner-role assignment and authenticated M2 acceptance remain incomplete. Protected
HTTPS activation additionally requires verified plan/cost and the exact hostname/policy approval.
No merge, production deployment, M3 work or product publication is authorized by this checkpoint.

**Reusable Knowledge Added**

The runbook now distinguishes partial connector permissions from a total authentication failure.
Host matching and authorization use deliberately different strictness: normalize variants only to
deny access, never to grant it. Real-wire `node:http` probes preserve the tested Host header.

**Next Recommended Action**

Read back exact-candidate isolated CI, then resolve the owner's password-page/account handoff before
granting any role or activating the new network entrance.

## 2026-09-07 - Coordinated Desktop Owner Reinvitation

**Task**

The owner requested email verification again and confirmed access to the local computer. Reopen the
existing loopback login and send one invitation to the already approved, unconfirmed staging owner.

**Files Changed**

`docs/operations/console-staging-auth-smtp.md`, `docs/CHANGELOG_AI.md`; the ignored operator helper
`.tmp/invite-staging-owner.ps1` gained an exact-existing-account resend mode and a local attempt
receipt. No application component was created, removed or modified.

**Data Changed**

One invitation resend was accepted by staging Auth at `2026-09-06T22:57:13Z`, for the same existing
replacement identity. Preflight verified the exact project, unconfirmed account, absent sign-in and
zero roles. Response identity matched and remained unconfirmed. No product/company data, password,
role, hosted configuration, production service or DNS change occurred.

**SEO Impact And Visual Changes**

None. The existing loopback login was opened for the owner. The mobile HTTPS candidate remains off.

**Validation**

PowerShell syntax and guarded project/account checks passed. The login rendered in the browser;
login/confirmation HTTP checks passed, with private noindex confirmation headers. The first preflight
stopped before sending on a PowerShell empty-array wrapper, then direct JSON parsing fixed the helper
and the single resend succeeded. Its intent receipt prevents automatic duplicate attempts. Only
documentation/operator changes occurred; no new application build is claimed. Exact earlier runtime
commit `842a8715116a3ca424cfc6e59f994ef89668f3d3` passed both jobs in CI run `34065001601`;
that result was recorded on PR #130, not inherited as real owner onboarding evidence.

**Known Issues**

Email API acceptance is not inbox delivery or verification. The owner must open the newest invitation
on this computer and complete confirmation/password setup. No owner permission was granted and no
authenticated M2 acceptance or deployment is claimed. No automatic resend is scheduled.

**Reusable Knowledge Added**

The Auth runbook now records the coordinated desktop handoff and separates existing-account resend,
mail acceptance and actual identity confirmation. Loopback onboarding does not require activating
the separately gated mobile entrance. No private token, password or full invitation URL is retained.

**Next Recommended Action**

Wait for the owner's desktop confirmation/password handoff, then verify the exact identity's email
confirmation and actual login before the previously approved one-user owner-role operation.

## 2026-09-07 - Fix Native Console Form Origin Rejection

**Task**

Resolve the owner's desktop `Console request unavailable.` error during the M2 onboarding handoff.

**Files Changed**

- `lib/console/security.ts`
- `scripts/console/test-console-boundaries.ts`
- `scripts/console/test-console-entrance.ts`
- `scripts/console/test-console-http.ts`
- `scripts/console/serve-origin-browser-fixture.ts` (new isolated manual regression fixture)
- `knowledge-base/decisions/2026-09-07-console-native-form-origin.md` (new)
- `docs/operations/console-staging-auth-smtp.md`
- `docs/CHANGELOG_AI.md`

**Components, Data And Visual Changes**

No UI component, product/company record, image or account changed. The only runtime change is the
shared Console request-origin guard. Preserve all work from the preceding desktop reinvitation task.
No additional invitation, password, role, Auth configuration, DNS or production mutation occurred.

**Root Cause And Security Boundary**

Native form POSTs under the existing no-referrer policy use literal `Origin: null`. The prior guard
rejected them before Auth. Retain exact Host and explicit-origin validation; accept the native case
only with all three exact browser-owned same-origin/navigation/document Fetch Metadata values.
Missing/foreign origins, cross-site/same-site requests and incomplete metadata remain rejected.
Keep no-referrer, no-store, noindex, Access JWT validation, session/role checks and RLS unchanged.

**Validation**

A credential-free real browser fixture emitted the documented native headers and no Referer. Its
actual guard result changed from rejected to accepted after the fix. Boundary and signed-entrance
unit suites passed, including native positive and unsafe/missing-header negative controls. Lint,
typecheck and build passed with 92 static pages; only the existing Webpack cache size warnings remain.
The new built HTTP cases passed: native same-origin requests reached invalid-form validation (400),
while unsafe origins remained 403 without session cookies. No probe submitted a real credential or
invitation. Existing HTTP privacy/public shell/sitemap/robots/social-image checks, RFQ tests and
repository secret scanning passed. The temporary diagnostic server was stopped after QA.

**SEO Impact And Deployment**

No public SEO or RFQ change. The old local server was verified unreachable; the freshly built
loopback-only Console was started with only the approved staging public key and importer disabled.
No hosted deployment, public HTTPS activation or production release is implied.

**Known Issues**

The owner must reopen the newest invitation and complete confirmation/password entry themselves.
Actual email confirmation/login and authenticated M2 acceptance remain unverified. Do not infer
invitation validity from this fix or resend automatically if it has expired. No owner role granted.

**Reusable Knowledge Added**

The dated origin decision records the browser-standard behavior, narrow verification exception,
manual fixture and source references. Synthetic explicit-origin HTTP tests alone did not cover native
form behavior; both are now required when reviewing future Console submission changes.

**Next Recommended Action**

Have the owner retry the newest desktop invitation, then verify actual confirmation/login. Keep any
PR validation separate from that owner handoff and from the full Product Intelligence V1 goal.

## 2026-09-07 - Restore Desktop Console And Preserve Invitation Approval Boundary

**Task**

Resume desktop owner onboarding after the local service stopped and tool access became available.

**Files Changed**

`docs/operations/console-staging-auth-smtp.md`, `docs/CHANGELOG_AI.md`; the ignored operator helper
`.tmp/invite-staging-owner.ps1` gained one fixed, separately recorded desktop-resume attempt option.
The existing attempt receipt is unchanged. No application component was created, changed or removed.

**Data Changed**

None. A fresh target-verified read found the same approved owner identity unconfirmed, without a
sign-in timestamp or roles. Approval review rejected the planned additional invitation before command
execution. No invitation, account, password, role, product record or provider setting was modified.

**Visual Changes And SEO Impact**

The existing local login is visible again. No visual redesign, public content or SEO change occurred.
The mobile entrance remains unprovisioned and no production deployment was performed.

**Validation**

Restarted the existing reviewed build on loopback only, using the staging public key with importer
disabled. The built HTTP privacy, native-form origin, unsafe-origin, staging-host isolation and public
shell checks passed. Browser inspection confirmed the login form renders. The operator helper's
PowerShell syntax passed. This operational/documentation-only change does not claim a new build,
lint or typecheck run, email delivery or authenticated owner acceptance.

**Known Issues**

The earlier invitation approval does not cover another resend according to approval review. Await
explicit approval for one additional invitation to the same staging owner mailbox. Do not retry
through another execution path. Real owner confirmation/password login and M2 acceptance remain open.

**Reusable Knowledge Added**

The Auth runbook separates local service restoration from invitation authorization and records the
rejected send as no external mutation, retaining the earlier attempt evidence and retry safeguards.

**Next Recommended Action**

Obtain explicit approval for the single additional desktop invitation, then hand email confirmation
and password entry to the owner before considering the previously approved one-user role assignment.

## 2026-09-07 - Send Explicitly Approved Additional Desktop Invitation

**Task**

Execute the owner's new explicit approval for one additional staging invitation after the preceding
authorization rejection. Preserve prior attempt records and do not retry automatically.

**Files Changed**

`docs/operations/console-staging-auth-smtp.md`, `docs/CHANGELOG_AI.md`. The ignored operator receipt
`.tmp/staging-owner-reinvite-2026-09-07-desktop-resume.json` was created by the guarded send. No
application component or helper code changed in this task.

**Data Changed**

Exactly one invitation resend was accepted at `2026-09-07T10:51:01Z` for the same approved existing
staging owner. No duplicate account, password, role, product/company record or configuration changed.

**Validation And SEO Impact**

Fresh target/name/organization/region/health, exact identity and no-role checks passed. Local login
and private noindex confirmation preflight checks passed. The API response matched the expected
unconfirmed account. No public visual, route, SEO or production deployment change occurred. No new
build, lint or typecheck is required for this operational/documentation-only task.

**Known Issues**

Provider acceptance is not delivery or actual owner verification/login. The owner must open the
newest invitation on the same computer and complete confirmation/password entry. M2 authenticated
acceptance remains pending; no permission was assigned and no further resend was scheduled.

**Reusable Knowledge Added**

The Auth runbook records the new scoped approval and accepted attempt separately from the earlier
rejection, retaining the distinction between send, delivery, identity confirmation and permission.

**Next Recommended Action**

Complete the owner's desktop invitation handoff, then verify the exact identity's confirmation and
actual password login before the already approved one-user owner-role operation.

## 2026-09-07 - Verify Owner Email Confirmation And Check Browser Session

**Task:** Check the owner's reported login before assigning any Console permission.

**Files Changed:** `docs/operations/console-staging-auth-smtp.md`, `docs/CHANGELOG_AI.md`.
No component or executable file changed.

**Data Changed:** No agent-side account mutation. A fresh read confirmed the approved staging owner
now has email confirmation and a sign-in timestamp, with no Console role. Preserve this new evidence.

**SEO Impact And Visual Changes:** None. The existing local login form remains the handoff surface;
no public website, production deployment or product data changed.

**Validation:** Exact project and account checks passed. The current browser's dashboard request
redirected to `state=unauthenticated`, establishing no active session in that tab. This is distinct
from failed email verification. No runtime change or new build/lint/typecheck run is claimed.

**Known Issues:** The owner's current password-login session is not yet demonstrated in the observed
browser. No role was granted, password inspected/changed or invitation resent. An invitation-related
sign-in timestamp alone is insufficient evidence of a current password-login session.

**Reusable Knowledge Added:** The Auth runbook now closes the mailbox-confirmation gate while keeping
the browser-session and role-bootstrap gates separate; another browser's session remains uninspected.

**Next Recommended Action:** The owner submits their password in the prepared local login form;
verify authenticated no-role state before the approved single-user owner bootstrap.

## 2026-09-07 - Verify Password Login And Prepare Single-Owner Bootstrap

**Task:** Resolve the owner-reported no-role handoff and prepare the staging role assignment.

**Files Changed:** `docs/operations/console-staging-auth-smtp.md`, `docs/CHANGELOG_AI.md`; new ignored
operator SQL `.tmp/bootstrap-staging-console-owner.sql`. No application component changed.

**Data Changed:** No role or account mutation. Targeted authentication-method evidence confirmed a
password login at `2026-09-07T10:56:48Z`. The final preview confirmed the exact verified owner,
recent password authentication and zero existing role rows. No session secret or password was read.

**SEO Impact And Visual Changes:** None. No product/company data, public page, RFQ, hosted Auth
configuration or production deployment changed.

**Validation:** Exact staging target/identity checks and read-only role preflight passed. The SQL
write is prepared with a transaction, repeated guards, table lock and audit assertion, but approval
review rejected it before execution. No successful SQL write or new build/lint/typecheck is claimed.

**Known Issues:** Explicit authorization for the persistent owner role is now required by approval
review. Do not retry via another path. The user reported a no-role page, while the observed in-app
tab remained unauthenticated; retained password-method evidence resolves the login handoff without
misrepresenting browser acceptance. No permission was granted.

**Reusable Knowledge Added:** The Auth runbook records the targeted password-method check, the
distinction from a legacy audit table with no matching rows, and the pending permission boundary.

**Next Recommended Action:** Obtain explicit approval to grant only this account the staging owner
role, recheck the target, execute the guarded bootstrap once and verify its audit before UI acceptance.

## 2026-09-08 - Complete And Verify Explicitly Approved Staging Owner Bootstrap

**Task:** Complete the exact role operation approved by the owner, then verify the resulting state
and restore the local Console for authenticated acceptance. The grant committed on 2026-09-07;
readback and this completion record followed on 2026-09-08.

**Files Changed:** `docs/operations/console-staging-auth-smtp.md`, `docs/CODEX_GOAL.md`,
`docs/CHANGELOG_AI.md`. The previously prepared ignored bootstrap SQL was executed once, not edited.
No application component was created, modified or removed.

**Data Changed:** One active owner role for the exact approved staging identity, committed at
`2026-09-07T11:34:50.965333Z`. Readback found one total role row, one expected active owner and zero
roles for the superseded account. Audit event `3682` records the INSERT as a database-operator action.
No product, company, password, invitation, provider configuration or production data changed.

**Validation:** Target identity, verified email, recent password-login and empty-role preflight
passed. Transactional account/role guards and audit assertion passed. Independent post-write role
and audit reads matched the intended change. After restarting the existing loopback-only reviewed
runtime, `console:http:test` passed privacy, native-form origin, unsafe-origin rejection, staging-host
isolation and public shell/social-image checks. No new build/lint/typecheck run is claimed for this
operational/documentation-only change.

**SEO Impact And Visual Changes:** None. The local login entrance was reopened; no public website,
hosted deployment, mobile entrance or new publishing capability was enabled.

**Known Issues:** The newly opened in-app browser tab has no authenticated session. Owner UI,
responsive and logout acceptance remains pending in the owner's actual browser. Completed mailbox,
password-login and owner-grant gates must not be repeated or misrepresented as full M2/V1 completion.

**Reusable Knowledge Added:** The runbook records exact authorization, grant and audit evidence,
marks the first-owner script consumed, and separates account permissions from browser session state.
The Goal document now points future tasks to authenticated acceptance instead of another bootstrap.

**Next Recommended Action:** Refresh the Console in the owner's authenticated browser and verify
dashboard, products, readiness and responsive/logout behavior without changing data or publishing.

## 2026-09-08 - Complete Real-Owner Read-Only Console Acceptance

**Task:** Finish authenticated M2 acceptance after the owner confirmed seeing the Overview.

**Files Changed:** `docs/operations/product-intelligence-console-milestone-2.md`,
`docs/operations/product-intelligence-console-milestone-2-plan.md`,
`docs/operations/console-staging-auth-smtp.md`, `docs/CODEX_GOAL.md`, `docs/CHANGELOG_AI.md`.
No component or runtime file was created, changed or removed.

**Data Changed:** None in product/company/evidence/role registries. Browser QA used real owner reads
against the approved staging project and ended the current session with Sign Out. No credentials
were inspected, invitations sent, roles changed or public products published.

**Visual Changes And SEO Impact:** No design or public SEO change. Actual responsive layouts were
inspected; Console private/noindex behavior and retained public shell/social images passed HTTP QA.

**Validation:** Real browser Overview, 25+18 pagination without duplicates, SKU/name/category/
lifecycle/empty/clear filters, product detail/reference image, ten series, blocked 602 detail,
14-conflict filter, 43-image/four-compatibility readiness filters, mobile/tablet/desktop overflow,
44px mobile form controls, keyboard focus/table scrolling and logout/back/reload/direct-route denial
passed. Fresh `console:http:test` and `console:boundaries:test` passed. Existing exact-candidate CI
run `34083109446` at `5021ae265b4c471957650435d011b61508c0274f` was read back successful for quality
and isolated database jobs; it is not a new build/lint/typecheck run. Documentation formatting,
`git diff --check` and the repository secret scan passed.

**Known Issues:** PASS_WITH_WARNINGS applies only to local staging-backed read-only M2. All 43 SKU
main-image eligibility gaps, 14 technical conflicts, 586 values needing factory confirmation and
four unconfirmed compatibility relationships remain unchanged. Narrow-screen evidence tables are
long. The previously recorded dependency advisories require a fresh production review. External
HTTPS/mobile access, merge, production activation, editing and publishing are not completed here.

**Reusable Knowledge Added:** The M2 acceptance matrix and Auth runbook now distinguish completed
owner/session acceptance from product publication readiness and external deployment. Goal pointers
no longer direct future tasks to repeat email verification, password setup or owner bootstrap.

**Next Recommended Action:** Review a bounded M3 draft-editing/evidence-intake plan, especially the
shadow-import authority and immutable source/audit boundaries; do not begin publication automatically.

## 2026-09-08 - Prepare Evidence-Based M3 Editing Plan And M2 Handoff

**Task:** Inspect the accepted V1 objective and current database/importer/verification contracts,
then define the next product editing workflow without enabling unapproved writes.

**Files Changed:** New `docs/operations/product-intelligence-console-milestone-3-plan.md`;
`README.md`, `docs/CODEX_GOAL.md`, `docs/CHANGELOG_AI.md`. The existing five-file M2 acceptance delta
is retained for the same authorized PR #130 handoff.

**Components And Data Changed:** None. No runtime, migration, permission, product/evidence record,
provider setting or public data source changed. The proposed M3 authority transition is not active.

**Visual Changes And SEO Impact:** None. Corrected README/Goal statements that still described no
Console or pending owner setup; public pages, URLs, metadata and RFQ are unchanged.

**Reusable Knowledge Added:** The M3 plan records the current import-overwrite risk, missing copy/
revision contract, timestamp-only approval lookup and distinct holder/nozzle scopes. It defines
transactional import/adoption protection, immutable technical revisions, exact human review,
concurrency/idempotency, proposed files, tests, recovery and explicit M3-A through M3-E approvals.

**Validation:** Plan cross-references and claims checked against current migrations, importer,
Console access/read models, canonical 15AK intake and the approved architecture. Documentation
format/diff/secret checks passed; PR/CI results are reported separately.

**Known Issues:** M3 remains a proposal. Missing owner scope/authority approval and real Level A
product evidence cannot be replaced by synthetic tests. No hosted adoption/migration, merge,
production deployment or editing/publishing activation is authorized by this plan.

**Next Recommended Action:** Approve M3-A through M3-E for local implementation and disposable CI;
review a separate exact migration/adoption preview before any hosted staging write.

## 2026-09-09 - M3 Authority Barrier And Atomic Product Draft Checkpoint

**Task:** Record M3-A through M3-E approval for local/isolated work, prevent legacy imports from
overwriting future working data, and implement private owner/editor draft creation and saving.
The owner asked to continue during implementation. This is not completion of M3 or Console V1.

**Files Changed:** Add migrations `202609090006_product_intelligence_working_authority.sql` and
`202609090007_product_intelligence_draft_commands.sql`; corresponding authority/draft pgTAP files;
`lib/domain/catalog/drafts.ts`; `scripts/console/test-product-drafts.ts`;
`scripts/console/sql-runtime/{package.json,package-lock.json,bootstrap.sql,test-authority.mjs,check-public-types.mjs}`;
`scripts/console/test-database-test-report.ts`, `scripts/console/validate-product-intelligence-migrations.ts`,
`package.json`, `.github/workflows/quality.yml`, `README.md`, `docs/CODEX_GOAL.md`, the M3 plan/new
implementation record, the new dated M3 decision and this log. The root dependency lock is unchanged.

**Components Changed:** No UI component, route or stylesheet change. New private SQL command/control
and revision/receipt families plus typed draft validation/safe error contracts. Existing M1/M2
database/client interfaces are preserved. The optional SQL/type-generator runtime is test-only.

**Data Changed:** No canonical or hosted product/company/media/compatibility/account data. Isolated
in-memory tests import the unchanged 43-product source twice, simulate authority adoption and test
synthetic drafts. Complete seventeen-table baselines, fifteen pilot references and source hashes are
retained; no real value is confirmed. New draft rows exist only inside disposable test instances.

**Visual Changes And SEO Impact:** None. Public snapshot, URL, metadata, sitemap, image eligibility
and RFQ behavior remain unchanged. No product editor UI or review control is enabled.

**Validation:** Seven migrations applied in an in-memory PostgreSQL WASM engine; 126/126 pgTAP
assertions passed (original 74, authority 20, draft commands 32). Passing/failing/count-mismatch
runner controls passed. Two real-source imports each reconcile all seventeen tables field by field.
Missing/mutated manifest, unfinished import, incorrect role/revocation and service impersonation
attempts are rejected without partial adoption. Frozen service upserts/direct changes, baseline
deletion and authority reset are rejected. Draft duplicate/stale saves, duplicate create and
duplicate-slug failure after product insertion prove receipt behavior and statement rollback.
Official Supabase generator introspection matches the complete committed `Database.public` type
member; CLI-wide/GraphQL generation remains a separate full-stack check. Build generated 92 pages;
draft/domain/boundary/config/entrance/REST/report, migration/shadow, RFQ, SEO and performance checks
passed. Formatting/diff and secret scans passed. See the M3 implementation record for scope.

**Known Issues:** M3 remains BLOCKED for release: technical proposal/review commands, application
write endpoints, editor/history UI and actual multi-connection/Supabase browser acceptance are not
complete. Windows has no usable Docker runtime; synthetic Auth/storage fixtures are not provider
acceptance. No CI run, commit/push, hosted migration/adoption, merge or deployment was performed.
Real Level A technical evidence and rights-approved exact images remain missing.

**Reusable Knowledge Added:** `knowledge-base/decisions/2026-09-09-console-m3-working-authority.md`
records approval, transactional import freeze, private capabilities, immutable copy history and
bounded embedded SQL/type-generator proof. The M3 runbook retains the remaining gates. Do not ask
for the same general M3 authorization again or repeat owner onboarding.

**Next Recommended Action:** Implement exact source-bound technical proposals and human
approve/edit/reject transactions, then connect the editor and history UI under the existing
local-only authorization. Complete full-stack race/browser tests before requesting any exact
hosted migration/adoption approval.

## 2026-09-09 - M3 Exact Technical Revision And Human Review Commands

**Task:** Continue the approved local M3 workflow by binding technical candidates and human decisions
to exact product, field, scope, value/unit and evidence revisions. This completes a local backend
batch, not M3 acceptance, Console V1 or the long-term operating-system goal.

**Files Changed:** Add `supabase/migrations/202609090008_product_intelligence_technical_review.sql`,
`supabase/tests/database/product_intelligence_technical_review.test.sql` and
`knowledge-base/decisions/2026-09-09-console-m3-technical-revisions.md`. Update
`scripts/console/sql-runtime/{test-authority.mjs,check-public-types.mjs}`,
`scripts/console/{test-database-test-report.ts,validate-product-intelligence-migrations.ts}`,
generated `lib/supabase/database.types.ts`, README, Goal/M3 plan/implementation record, the earlier
working-authority decision cross-reference and this append-only log.

**Components Changed:** Three forced-RLS working metadata tables; private source/proposal/submit/
approve-edit-reject commands; exact approval guard; effective technical/readiness/dashboard/lifecycle
projections. No application endpoint, UI component, stylesheet, public route or dependency added.

**Data Changed:** No real product/evidence/company/media/compatibility/account or hosted data.
Original catalog values, raw snapshots and source records survive. New candidates, decisions and
source bindings used in successful confirmation tests are synthetic and discarded with the isolated
database. All fifteen real-source 15AK scopes separately retain their original root and complete
unchanged row; their new test candidates remain NEEDS_FACTORY_CONFIRMATION with zero review events.

**Visual Changes And SEO Impact:** None. Public snapshot, 40 indexable products, URLs, sitemap,
metadata, image eligibility and RFQ are unchanged. Current staging application remains read-only.

**Validation:** Eight fresh embedded migrations; 216/216 pgTAP assertions (90 new technical-review
checks), three runner controls, two exact seventeen-table shadow imports, authority/replay negatives
and all fifteen real-source scope checks passed. Tests cover wrong SKU/field/side/profile/value/unit,
missing/secondary/unbound/stale sources, current versus historical selection, conflict carry-forward,
exact APPROVE versus EDIT, rejection, role revocation, stale receipts and atomic failed EDIT.
Official Supabase type generation from embedded introspection regenerated and rechecked the complete
public member, preserving GraphQL/helpers/constants. Typecheck, lint, build (92 pages), Console
domain/draft/boundary/config/entrance/REST/report tests, migration/shadow validation, RFQ tests, SEO
content/links/images/snippets and performance budgets passed. Formatting, diff and secret checks are
recorded in the current M3 runbook after final validation.

**Known Issues:** Full M3 release remains BLOCKED. Application write endpoints, create/edit/review
forms, comparison/history integration and responsive browser acceptance are unfinished. No usable
Docker/psql was found locally; real Supabase Auth/PostgREST, full CLI type generation and concurrent
connections are not proven by the WASM engine. Existing CI gates remain required and were not run
remotely in this batch. No commit/push, remote migration/adoption, provider change or deployment.
Missing actual Level A facts, exact-image rights and compatibility evidence still block the real pilot.

**Reusable Knowledge Added:** The dated technical revision decision records exact evidence binding,
immutable originals, separate current/review states, UTC-stable hashes, conflict retention, atomic
human decisions and the boundary of embedded type/SQL proof. No actual technical fact was confirmed.

**Next Recommended Action:** Connect authenticated local-only commands to product creation/editing,
technical comparison and paginated history, then verify browser workflows and multi-connection
transactions in disposable Supabase before requesting any hosted migration/adoption authorization.

## 2026-09-11 - M3 Local Command Endpoints And Editor UI Checkpoint

**Task:** Connect the approved draft and technical-review commands to local Console forms, source
comparison and history, then test failure recovery and responsive behavior. Work began on September
10 and was rechecked on September 11. This completes a local UI/command batch, not full M3 or V1.

**Files Changed:** Add migration `202609090009_product_intelligence_console_commands.sql` and its
database suite; regenerate `lib/supabase/database.types.ts`; add `lib/console/commands.ts`,
`working-config.ts`, `working.ts`, `lib/domain/catalog/commands.ts` and the private Console command
route. Add product new/edit/review/history pages and update existing Console layout/list/detail,
`lib/console/catalog.ts`, `components/console/CatalogViews.tsx` and Console CSS. Add
`ProductDraftForm.tsx`, `TechnicalWorkbench.tsx`, `ProductWorkingNav.tsx`, `CommandFeedback.tsx` and
`useConsoleCommand.ts`. Add command tests, browser runner and standalone `scripts/console/ui-fixture/`.
Update package/lock, environment example, quality workflow, scoped generated-file lint/ignore rules,
README, Goal, M3 plan/implementation record, the September 10 local-command decision and this log.
Earlier M3 migrations and unrelated work remain preserved; the five deployed migrations are unchanged.

**Components Changed:** Create/edit copy, exact-scope proposal/review/source forms, minimal history
and working navigation. Explicit APPROVE/EDIT/REJECT actions, retry identity, stale comparison,
unsaved-change protection and source-save interlocks are implemented. No component was removed.

**Data Changed:** Additive local database command/read contracts only. No canonical or hosted product
data changed. The source remains 43 products, 15 unconfirmed exact-SKU facts, 14 component conflicts,
zero confirmed compatibility and zero rights-approved exact search images. All successful technical
approvals in tests use synthetic evidence. No lifecycle/publication/rights state is advanced.

**Visual Changes:** Restrained Console forms, desktop three-column comparison, stacked mobile
comparison, source detail rows, readable history and standard Lucide action icons. Corrected stable
accessible labels and native checkbox selection visibility. The `lucide-react@1.43.0` dependency
supports recognizable controls; no public performance budget was increased.

**SEO Impact:** No public URL, canonical, metadata, sitemap, schema or RFQ source change. New Console
routes remain private/noindex; mutable database data still cannot publish to the website.

**Validation:** All 240 embedded pgTAP assertions, official public-schema type comparison, two exact
17-table source imports and preservation of all 15 pilot reference scopes passed. Eight command
contract groups passed. Ten synthetic browser scenarios and thirteen screenshots cover 360/390/768/
1024/1280/1440px, failures/retries, keyboard focus, unsaved navigation, reviewer decisions, evidence
save interlocks and viewer controls. Typecheck, lint, production build, Console domain/draft/boundary/
entrance/config/REST/report tests, migration/shadow validation, RFQ tests, SEO content/links/images/
snippets, performance budgets and secret scanning passed in this batch. Final rerun evidence and any
remaining verification limits are in the M3 implementation record; fixture output is under `.tmp/console-ui/`.

**Known Issues:** Full M3 release remains BLOCKED on real isolated Supabase Auth/PostgREST and
multi-connection/database-backed browser acceptance. Docker/psql were unavailable; mock/browser and
embedded SQL proof are deliberately separate. Per-SKU workbench reads fail closed above 200 scopes
or source bindings. Private uploads, media/compatibility editing, previews and publication remain
later milestones. Real Level A 15AK evidence and exact-image rights are still missing.

**Reusable Knowledge Added:** `knowledge-base/decisions/2026-09-10-console-m3-local-command-ui.md`
records caller-session commands, local-only activation, bounded responses, UI recovery and evidence
limits. The fixture guide documents repeatable isolated UI checks, not fake database acceptance.

**Deployment:** No commit/push, remote CI dispatch, hosted migration/adoption, role/provider change,
merge, deployment or publication. No repository rule override. Local mutation flag remains off.

**Next Recommended Action:** Prepare and run real isolated database-backed create/save/reload,
technical review/history and two-connection race tests before any hosted migration/adoption request.

## 2026-09-11 - M3 Real-Service Acceptance Runner Preparation

**Task:** Prepare strictly local real-session persistence and observed database-contention tests
under the existing M3 approval. This completes acceptance-tool preparation, not real M3 acceptance.

**Files Changed:** Add `scripts/console/local-acceptance.ts`, `test-local-acceptance.ts` and
`test-working-isolated.ts`; update package scripts and `.github/workflows/quality.yml`. Add
`docs/operations/console-m3-isolated-acceptance.md` and the September 11 isolated-acceptance decision;
update README, Goal, M3 plan/implementation record and this log. Existing M3 work is preserved.

**Components Changed:** Test-only local target transport, pristine baseline guard, real-session
command scenarios and PostgreSQL lock observation. No application component or migration changed.

**Data Changed:** None. No test account, role, adoption or product was written by the local attempt.
All canonical source facts, 43 product records, 15 unconfirmed pilot facts, 14 component conflicts,
compatibility and image-evidence states remain unchanged. Future isolated approvals are synthetic.

**Visual Changes:** None. **SEO Impact:** None; public routes, metadata, schema, RFQ and assets unchanged.

**Validation:** Seven target/baseline guard groups, eight command-contract groups, typecheck, focused
lint, formatting, diff whitespace checks and a 515-text-file secret scan pass. Existing 240
embedded SQL assertions, official public-type parity, two exact seventeen-table replays and fifteen
original pilot-scope preservation checks pass. The real runner exits nonzero at local preflight:
Docker/psql unavailable and local service ports absent. An elevated read-only WSL check found
`docker-desktop`, but its VM could not start (`HCS_E_SERVICE_NOT_AVAILABLE`); system settings were
not changed. No real-service success or CI execution is claimed. Full M3 remains BLOCKED pending real-service and persisted-browser
acceptance; see the dedicated runbook for bounded evidence and remaining checks.

**Known Issues:** The new real-service scenarios require their first successful run in disposable
Supabase; HTTP command/cookie and database-backed browser acceptance are separate unfinished work.
No existing gate is weakened. Real Level A facts and exact-product image evidence are still missing.

**Reusable Knowledge Added:** `knowledge-base/decisions/2026-09-11-console-m3-isolated-acceptance.md`
records independent M2/M3 fixture baselines, observed-lock evidence, local-only safety and the
distinction between prepared tests and proven behavior.

**Deployment:** No commit/push, remote CI dispatch, hosted migration/adoption, provider change,
merge, deployment or publication. No repository rule override and no production write.

**Next Recommended Action:** Execute this exact M3 candidate on available disposable local
Supabase, resolve any real-service failures, then complete persisted browser create/review/history
acceptance before any hosted authority transition.

## 2026-09-11 - M3 Browser Acceptance Harness And Real Server Smoke

**Task:** Add the missing real browser/form/HTTP acceptance path to the isolated M3 runner and verify
the real production server's refusal behavior without claiming successful database acceptance.

**Files Changed:** Add `scripts/console/browser-server.ts`, `test-browser-server.ts`,
`test-browser-server-smoke.ts`, `test-working-browser.ts` and independently locked
`scripts/console/browser-runtime/` (Playwright/core 1.62.1). Update `test-working-isolated.ts`, package
scripts, quality workflow, README, Goal, M3 plan/implementation/acceptance runbooks and this log. Add
`knowledge-base/decisions/2026-09-11-console-m3-browser-acceptance.md`.

**Components Changed:** Test-only production build/server lifecycle and browser harness. Ten full
scenarios cover real form login, HTTP refusal, create/retry/reload, stale tabs, copy history, source
intake, human EDIT/APPROVE/REJECT, technical history, viewer controls, responsive widths, revocation
and logout. Successful responses are not mocked. No application component or database schema changed.

**Data Changed:** None. No real-service account, role, adoption or product was created locally. The
complete runner reserves one more synthetic draft in disposable tests only. All canonical products,
technical references, conflicts, compatibility, image evidence and publication states are unchanged.

**Visual Changes:** None to the application. Twelve synthetic screenshots are configured for a
future successful full run, not presented as existing evidence. **SEO Impact:** None; public routes,
metadata, schema, RFQ and source data are unchanged.

**Validation:** Four server/privacy guard groups, seven local target guards, eight command-contract
groups, typecheck and focused lint pass. The current production build and real Edge unavailable-
provider smoke pass: no login/password control, no session cookies, HTTP 503 for same-origin commands,
HTTP 403 for cross-origin commands, private/noindex headers, no external requests and verified
owned-server shutdown/port release. All 240 embedded SQL assertions, official public-type parity,
two exact seventeen-table imports and fifteen original pilot-scope checks pass. The integrated
full runner still exits nonzero at local target preflight; no real-service/browser persistence pass
is claimed. Tests use explicit placeholders; secret scanning is not weakened. Clean locked browser
dependency installation, formatting, diff checks and the 523-text-file secret scan pass.

**Known Issues:** Local Docker/WSL remains unavailable (`HCS_E_SERVICE_NOT_AVAILABLE` observed in the
preceding batch). Full M3 release stays BLOCKED until the real-service and browser scenarios run
successfully and evidence is reviewed. Root typechecking now requires installing the small locked
browser test package; both CI jobs include that installation. No root browser runtime dependency
or CI timeout increase was introduced. Real Level A pilot facts and exact-image rights are missing.

**Reusable Knowledge Added:** The browser acceptance decision records ephemeral synthetic sessions,
real-response/persisted-data proof, test-server environment isolation, independent browser dependency
locking and the distinction between unavailable-provider smoke and completed acceptance.

**Deployment:** No commit/push, remote CI dispatch, hosted migration/adoption, provider change,
deployment or publication. No rule override. Only owned local test processes were started and stopped.

**Next Recommended Action:** Restore or provide an authorized disposable local Supabase environment,
execute the integrated M3 suite, investigate real failures and review persisted-browser evidence
before requesting a hosted authority transition.

## 2026-09-11 - M3 Environment Blocker Revalidated

**Task:** Perform read-only diagnosis of the remaining real-service acceptance blocker after the
local command, browser and regression-test preparation batches.

**Files Changed:** `docs/operations/console-m3-isolated-acceptance.md` and this log.
**Components Changed:** None. **Data Changed:** None. **Visual Changes:** None. **SEO Impact:** None.

**Validation:** Docker/psql remain unavailable. WSL again reports a missing required feature with
`HCS_E_SERVICE_NOT_AVAILABLE`. `WslService` is running; CIM reports no active hypervisor despite
enabled firmware virtualization and available VM/SLAT capabilities. Windows optional-feature
inspection requires administrator elevation unavailable to the current tool session. These are
environment observations, not a completed diagnosis of the exact Windows feature/boot settings.
Documentation formatting, whitespace and secret checks apply; application tests are not rerun for
this record-only change. No database/browser persistence or full M3 success is claimed.

**Known Issues:** The same unavailable local container environment has persisted across the M3
acceptance-tool, browser-tool and current diagnostic turns. Remaining real-service verification
cannot proceed without administrator action or a newly available authorized disposable environment.
Do not bypass it with hosted writes, another mock suite or premature M4 work.

**Reusable Knowledge Added:** Current operating evidence is retained in the acceptance runbook.
No new product/company fact or governance decision was added to the knowledge base.

**Deployment:** None. No system feature, boot setting, service configuration, installation, account,
provider setting or remote state changed. No repository rule override.

**Next Recommended Action:** Obtain administrator-assisted diagnosis/restoration of local
Docker/WSL, without an automatic restart, then run the integrated M3 real-service/browser suite.

## 2026-09-12 - Administrator Diagnosis Locates M3 Environment Blocker

**Task:** Follow the owner's explicit administrator-diagnosis/local-repair authorization and
determine the minimum next repair without installing software or restarting automatically.

**Files Changed:** `docs/operations/console-m3-isolated-acceptance.md` and this log; a read-only
diagnostic helper and bounded result are retained under ignored `.tmp/`.
**Components Changed:** None. **Data Changed:** None. **Visual Changes:** None. **SEO Impact:** None.

**Validation:** Administrator-token-verified PowerShell 7 diagnosis completed with exit code zero.
Virtual Machine Platform is disabled despite firmware virtualization being enabled. WSL 2.7.12.0
and per-user Docker Desktop 4.89.0 are installed; CLI 29.7.2 runs from its actual user-level path.
The selected Docker context is a local named pipe, but the engine pipe is absent. The current boot
entry does not explicitly list hypervisor launch type. Earlier default-path/PATH absence did not
prove Docker was uninstalled. Windows PowerShell 5 refused scripts; no execution policy was changed.
Both changed documents pass formatting checks; `git diff --check` passes with existing line-ending
notices, and the 523-text-file secret scan finds no high-confidence patterns.

**Known Issues:** Full real-service/browser M3 acceptance remains unproven. The next scoped action
requires confirmation to enable `VirtualMachinePlatform` without automatic restart; any needed
restart remains separately gated. No BIOS change, full Hyper-V activation, legacy WSL 1 activation
or Docker reinstall is justified by the current evidence. Application tests were not rerun for
this read-only diagnostic/documentation batch.

**Reusable Knowledge Added:** The acceptance runbook retains administrator findings, per-user Docker
discovery and Microsoft/Docker source links. No new product/company fact or governance decision was
added to the knowledge base.

**Deployment:** None. No system configuration, installation, restart, account, remote provider,
database or publication write occurred. Existing M3 changes were preserved; no rule override.

**Next Recommended Action:** Approve the minimum component activation, review its restart requirement,
then restore the existing local Docker engine and execute the isolated M3 persisted-workflow suite.

## 2026-09-12 - Authorized Virtual Machine Platform Activation

**Task:** Execute the owner's explicit approval to enable only `VirtualMachinePlatform` without an
automatic restart, preparing the local environment for real M3 acceptance.

**Files Changed:** `docs/operations/console-m3-isolated-acceptance.md` and this log; the activation
helper, result and local DISM log are retained under ignored `.tmp/`.
**Components Changed:** Local Windows Virtual Machine Platform only, now pending restart. No
application component changed. **Data Changed:** None. **Visual Changes:** None. **SEO Impact:** None.

**Validation:** The helper passes PowerShell syntax parsing, verifies its administrator token and
completes with exit code zero. The activation command uses `-NoRestart`, without `-All`. Independent
before/after optional-feature queries show exactly one changed feature, from `Disabled` to
`EnablePending`. Windows reports `RestartNeeded=true` and a servicing reboot-pending indicator.
The hypervisor is not active yet. This is successful component activation staging, not successful
Docker startup or database/browser acceptance. Application tests were not rerun for this local
system/documentation-only change.

**Known Issues:** An owner-controlled restart is needed before verifying the component and Docker
engine. Full M3 and the real 15AK workflow remain incomplete; no publication gate changed. Do not
rerun component activation while pending, expand to other Windows features or bypass isolated tests.

**Reusable Knowledge Added:** The acceptance runbook retains exact authorization, command, pending
state and restart handoff. No new product/company fact or governance decision was added to the
knowledge base.

**Deployment:** None. No restart, Docker reinstall, execution-policy change, boot-setting edit,
remote provider change, database write or publication occurred. No repository rule override.

**Next Recommended Action:** Save other work and restart Windows at the owner's chosen time, then
verify actual local feature/engine health and execute the isolated M3 real-service/browser suite.

## 2026-09-13 - Post-Restart M3 Acceptance And Guard Repairs

**Task:** Continue the approved local M3 acceptance after the owner-controlled restart; recover the
existing Docker/Supabase environment, investigate real failures and retain accurate evidence.

**Files Changed:** `supabase/migrations/202609090007_product_intelligence_draft_commands.sql`,
`supabase/migrations/202609090008_product_intelligence_technical_review.sql`,
`supabase/tests/database/product_intelligence_console_commands.test.sql`,
`scripts/console/local-acceptance.ts`, `scripts/console/test-working-isolated.ts`,
`scripts/console/test-database-test-report.ts`, generated `lib/supabase/database.types.ts`,
`scripts/report-goal-progress.ts`, generated `docs/goal-progress-report.md`,
`docs/operations/console-m3-isolated-acceptance.md`,
`docs/operations/product-intelligence-console-milestone-3.md`, `docs/CODEX_GOAL.md`,
`knowledge-base/technical/console-validation-reproducibility.md` and this log. Bounded diagnostics,
SQL reports and scoped local recovery helpers remain under ignored `.tmp/`.

**Components Changed:** Two private M3 command-entry guards now deny unauthorized roles before
adoption-state checks while retaining locked role revalidation. The real-service lock observer
follows indirect blocker chains; fixed failure checkpoints provide safer diagnostic precision.
No visual/UI component changed. The generated Goal report now separates current migration/test
inventory from execution evidence and links current phase gates instead of obsolete M1 instructions.

**Data Changed:** No canonical public product/company/technical/compatibility/media data changed.
Four M3 migrations were applied locally. A stale local SEO policy was aligned with existing
migration 005; its source was not edited. Two exact seventeen-table shadow replays passed before
adoption. The current failed local run retains five synthetic users, four roles, one synthetic
adoption and two draft products (45 total variants), with zero verification events/publications.
Original technical references remain unconfirmed. The first failed pre-adoption account-only
fixture was narrowly removed after inspection, retaining original row hashes and audit history.

**Visual Changes:** None. **SEO Impact:** None; public routes, metadata and authority remain unchanged.

**Validation:** Virtual Machine Platform/hypervisor and Docker 29.7.2 are operational. Stale IPC
directories were retained intact; no Docker data volume was deleted. The local stack restarted
without `--no-backup`, retained product/fact hashes and now reports invite-only email Auth matching
the existing config. Real pgTAP 1.3.3 passed all nine suites / 246 assertions in an ACL-preserving QA
database; all six new permission regressions failed before the fix. Embedded SQL, public-type
parity, two source replays and fifteen original pilot scopes pass. Complete CLI type parity,
typecheck, focused lint, seven target guard groups, four browser-server guard groups, eight command
groups, local boundaries, migration validation and SQL-report contracts pass. A real two-session
existing-SKU probe reproduces the old lock-observer failure and passes after the recursive fix.
These checks do not establish full integrated acceptance. Build, public SEO/RFQ and responsive
browser checks were not rerun for this SQL/test-tool repair.
Company-evidence validation and Goal-report generation pass with existing media-evidence warnings;
the canonical report still counts 43 products and zero strict verified SKUs. Formatting, diff
whitespace and the 523-text-file secret scan pass.

**Known Issues:** The complete Auth/PostgREST/concurrency/browser run still has not passed. The
adopted failed database must not be reset or receive old imports. Automatic safety review rejected
a proposed local-only database preservation/fresh-baseline switch; it has NOT executed and exact
owner approval is pending. The Docker IPC failure recurred, so permanent cause/fix is unproven;
compression was investigated but not established as its cause or changed. Real 15AK evidence and
exact-product image/publication gates remain outstanding.

**Reusable Knowledge Added:** The technical validation knowledge record now distinguishes retained
runtime drift, fixture baselines/platform ACLs, permission-first guard checks and actual blocker
chains. The acceptance runbook owns exact evidence, retained targets and the pending approval.

**Deployment:** None. No commit, push, merge, remote CI, hosted migration/adoption, hosted provider
change or publication. The previous owner restart was verified, not initiated by Codex. No
repository rule override or machine execution-policy change occurred.

**Next Recommended Action:** Obtain explicit approval for the documented data-preserving local
fresh-baseline operation, then repeat all integrated M3 persisted-workflow and browser gates.

## 2026-09-13 - M3 Pending Authorization And Recurring Engine Failure Revalidated

**Task:** Revalidate the pending local test boundary and attempt the independent original SQL-runner
gate without executing the rejected database switch.

**Files Changed:** `docs/CODEX_GOAL.md`, `docs/operations/console-m3-isolated-acceptance.md`,
`docs/operations/product-intelligence-console-milestone-3.md` and this log.
**Components Changed:** None. **Data Changed:** None. **Visual Changes:** None. **SEO Impact:** None.

**Validation:** The separate QA database was rechecked empty. Later the engine pipe was absent;
bounded Docker Desktop startup reproduced the recorded IPC rename/access failure, with a backend
crash logged at 11:15:46 UTC. The owned failed startup was stopped successfully. Original pg_prove
tests did not execute. No new passing database or browser acceptance is claimed. Documentation
formatting, configured Git whitespace checks and repository secret scanning apply to this record.

**Known Issues:** Exact owner approval for the data-preserving local database switch is still
absent across consecutive continuations. The switch remains unexecuted. Engine startup is also
unreliable; further automatic directory-quarantine retries were not attempted. Full M3, real 15AK
evidence and later publication gates remain incomplete.

**Reusable Knowledge Added:** Current operational state was appended to the acceptance runbook.
No new product/company fact or governance decision was added to the knowledge base.

**Deployment:** None. No directory move, database reset/switch, factory reset, installation, Windows
configuration change, hosted write or public-data change occurred. No repository rule override.

**Next Recommended Action:** Obtain explicit approval for the documented local preservation and
fresh-baseline operation, restore a stable local Docker engine, then execute the remaining gates.

## 2026-09-14 - Authorized Local Baseline Preservation And Browser Transport Repairs

**Task:** Complete the owner's September 13 exact local preservation approval, run real M3 gates,
and diagnose/fix actual browser acceptance transport failures without resetting adopted data.

**Files Changed:** `scripts/console/test-working-browser.ts`, `docs/CODEX_GOAL.md`,
`docs/operations/console-m3-isolated-acceptance.md`,
`docs/operations/product-intelligence-console-milestone-3.md`,
`knowledge-base/decisions/2026-09-13-console-m3-local-baseline-preservation.md`,
`knowledge-base/technical/console-validation-reproducibility.md` and this log. Bounded local helpers
and synthetic diagnostic reports remain ignored under `.tmp/`.

**Components Changed:** Browser acceptance transport only: send malformed JSON as raw bytes and
retain unchanged real upstream command response bytes across document navigation. No application
component, route, migration, dependency, role rule or expected status was changed.
**Visual Changes:** None. **SEO Impact:** None; public URLs/metadata/content remain unchanged.

**Data Changed:** The old local database was preserved as `arcfort_m3_failed_20260913`, retaining
45 variants, five synthetic users, four roles, one adoption, two drafts, zero verification events
and 7,287 audit events. A new empty local `postgres` was created from the reviewed QA template with
platform settings/ACLs retained, then imported and adopted for isolated tests. It now retains 46
variants, five synthetic users, four roles, one adoption, three drafts, three synthetic verification
events and zero publish records. Three local synthetic login passwords were renewed only in memory
for diagnostics. All 43 original variants / 604 facts and the separate archived row hashes are
unchanged. No real technical fact, compatibility, image right or publication status was promoted.

**Validation:** Original pg_prove and independent SQL-report paths each passed 9 suites / 246
assertions, including report-runner controls. Complete local CLI type parity and two exact 17-table
imports passed. The full M3 process passed its API phase but failed in browser acceptance; it is not
reported as a full pass. Actual Next production builds, three-role form login/private cookies and
the repaired HTTP rejection group passed. The existing create-receipt diagnostic passed actual
200/redirect/body/identity/retry/persisted-field checks after response-retention repair, without
creating another product. Complete typecheck, focused lint, 8 command / 7 target / 4 browser guard
groups, boundary tests, migration validation and 9-suite/246-assertion report contracts pass.
Formatting and configured Git whitespace checks passed; the 524-file repository secret scan found
no high-confidence secret patterns. All owned acceptance-server processes exited.

**Known Issues:** Full repaired browser workflow, responsive screenshots and a fresh integrated/
clean-CI pass remain unproven, so M3 release remains BLOCKED. Another exact local preservation switch
to `arcfort_m3_failed_20260914` is proposed but not authorized or executed. Docker's recurring IPC
rename failure required additional guarded, non-destructive directory retention; its root cause is
unresolved. Real Level A 15AK facts/exact-product media and later V1 gates remain incomplete.

**Reusable Knowledge Added:** A dated exact-preservation decision and reproducibility lessons for
database-level ACL/settings, typed OID JSON, raw malformed request bytes, real-response retention
and the distinction between diagnostic replay and fresh acceptance.

**Deployment:** None. No commit/push/merge, remote CI, hosted migration/adoption/provider change,
production write or publication. No repository rule override. Only existing failed Docker IPC
directories were retained after path/content/process checks; no volume, database or Windows feature
was deleted/reset or reconfigured beyond the owner-approved local database connection/name switch.

**Next Recommended Action:** Obtain exact approval to preserve the current local test database under
the new archive name and establish a fresh isolated baseline, then run the repaired M3 flow end to end.

## 2026-09-14 - Second Authorized Baseline And Streamed Redirect Acceptance Repair

**Task:** Fulfill the second exact local preservation approval, repeat actual M3 acceptance,
preserve all failed fixtures, and resolve the reproduced final-group browser timing assertion.

**Files Changed:** `scripts/console/test-working-browser.ts`, `docs/CODEX_GOAL.md`,
`docs/operations/console-m3-isolated-acceptance.md`,
`docs/operations/product-intelligence-console-milestone-3.md`,
`docs/operations/product-intelligence-console-milestone-3-plan.md`,
`knowledge-base/decisions/2026-09-14-console-m3-local-baseline-rerun.md`,
`knowledge-base/technical/console-validation-reproducibility.md` and this log. Preservation,
retention, session diagnostics and the regression summary remain ignored under `.tmp/`.

**Components Changed:** Test harness only: wait for actual login navigation after a streamed
unauthenticated redirect, and retain granular final-group checkpoints. An earlier ignored probe
now uses Playwright types instead of three explicit `any` annotations. No application component,
route, migration, dependency, permission rule, expected response status or timeout was changed.
**Visual Changes:** None. Twelve real responsive screenshots were captured and representative
mobile/tablet/desktop forms were reviewed. **SEO Impact:** None; public sources and URLs unchanged.

**Data Changed:** Preserved the previous local database as `arcfort_m3_failed_20260914`, retaining
46 variants, five synthetic users, four roles, one adoption, three drafts, three verification events
and 3,685 audit events. The first `arcfort_m3_failed_20260913` archive remains unchanged. A new local
`postgres` was created from the reviewed empty QA template with original settings/ACLs retained.
The new test fixture now has 46 variants, five synthetic users, four roles, one adoption, three
drafts, six synthetic verification events and 3,727 audit events; editor/reviewer are revoked and
publication remains zero. Only existing synthetic owner/reviewer passwords were renewed in memory
for the final diagnostics. All 43 original variants / 604 facts, both archives and the empty template
were independently compared and retained unchanged. No real technical evidence was confirmed.

**Validation:** Both real SQL paths passed 9 suites / 246 assertions; negative/report controls,
complete CLI types and two exact 17-table imports passed. The fresh M3 runner passed its API phase
and nine real browser groups, then failed in the session/logout group. Twelve screenshots cover
edit/review/history at 360/390/768/1440px with no overflow; four representative screenshots were
visually reviewed. The retained-fixture diagnostic reproduced the immediate-URL timing failure;
after waiting for login it passed revoked HTTP 403, logout 303, empty cookies, absent editor controls
and logged-out HTTP 403, while technical rows stayed unchanged. This is not a fresh complete pass.
Production Next builds, all 36 selected regression scripts, complete typecheck and full lint passed.
Regressions include Console contracts/guards, RFQ, evidence, SEO and unchanged performance budgets
(homepage JS 126.6/140 KiB, shared CSS 9.8/15 KiB). Formatting, Git whitespace checks and the 525-file
repository secret scan passed. All owned acceptance/diagnostic servers exited.

**Known Issues:** M3 release is BLOCKED pending a fresh complete repaired integrated run and current
clean CI. A fresh isolated M2 Auth/pagination test was not run against the now-adopted fixture.
The proposed third local preservation `arcfort_m3_failed_20260914_b` is not authorized or executed.
Recurring Docker IPC startup failure remains unresolved; this batch retained the two exact
`20260914-2` socket directories after current path/content/process checks. Real Level A 15AK facts,
exact-product media/rights and later V1 gates remain missing.

**Reusable Knowledge Added:** The second exact authorization and its completion, plus bounded
lessons on streamed App Router redirects, targeted-versus-integrated proof, and a 4 MiB retained
baseline comparison buffer. Dated historical failures and approvals were preserved rather than
rewritten as successful runs.

**Deployment:** None. No commit, push, merge, remote CI, hosted migration/adoption/account/provider
change, production write, RFQ submission or publication. No repository rule override. No database,
volume or image was deleted/reset and no global role or Windows feature/policy was changed.

**Next Recommended Action:** Obtain exact approval for the proposed third local preservation,
retain both prior archives and current fixtures, and rerun SQL/types/two imports/full M3 on a fresh
baseline before advancing any milestone or external release.

## 2026-09-17 - Docker Host Installation And Verified Backup Recovery

**Task:** Diagnose recurring Windows Docker startup failure and execute the owner's explicitly
approved data-preserving all-users installation. Identify package-private paths/registry, recover
from an unexpected uninstall preservation failure, and verify normal runtime/data retention.

**Files Changed:** `knowledge-base/technical/docker-desktop-recovery.md`,
`knowledge-base/decisions/2026-09-17-docker-all-users-recovery.md`, `docs/CODEX_GOAL.md`,
`docs/operations/console-m3-isolated-acceptance.md`, this log and ignored `.tmp` diagnosis,
backup/restoration/verification helpers and reports. Existing unrelated M3 changes were preserved.

**Components Changed:** Local Docker Desktop 4.89 -> 4.90 -> 4.91 per-user attempts, then approved
4.91.0.239619 all-users installation at `C:\Program Files\Docker\Docker`. WSL2 runtime data is now
outside the Codex package at `C:\Users\admin\DockerDesktopData`. Website components are unchanged.

**Data Changed:** No product/business data was intentionally changed. The documented
`uninstall -keep-data` invocation unexpectedly omitted that flag in its self-relaunch, deleting the
active VHDX/settings and WSL registration. The incident was disclosed. Previously verified cold
copies were rechecked and restored into an absent destination; WSL registration was recreated with
a new GUID. Restored disk SHA-256 hashes matched and three subsequent full retained-data comparisons
passed. Both backup generations are retained. Do not describe this operation as deletion-free.

**Visual Changes / SEO Impact:** None. No public route, product content, metadata, RFQ or compatibility
change. The normal native Docker dashboard now opens with the original running project.

**Validation:** Independent cold-backup source/copy hashes passed. Official installer checksum and
Docker Inc signature passed; all-users installation exited zero with host-visible registration.
Initial ordinary shortcut startup and two normal stop/start cycles passed without socket surgery.
Every cycle retained all seven container identities, two volumes, current database, two archives,
empty template, 43 immutable product variants, 604 facts and zero publish records. Engine/client
29.8.0, Compose 5.5.1 and Buildx 0.37.0 respond. Ignored verification script syntax, new knowledge
document formatting, Git whitespace checks and the 527-file repository secret scan passed. No full
M3 test or unrelated website build was rerun; these checks do not close the M3 release gate.

**Known Issues:** Post-migration Windows reboot verification is pending. C-drive free space is about
2 GB; owner approval is pending to move both complete cold backups to E with hash verification.
The current Codex process has stale PATH inheritance despite the correct machine PATH, requiring a
fresh app/Windows session. The third M3 database switch and later real 15AK evidence gates remain
unapproved/unproven. Registry-login credentials may require owner reauthentication; their recovery
was not verified. Do not repeat the observed bundled uninstaller preservation path.

**Reusable Knowledge Added:** Package-private versus ordinary-host path/registry evidence,
independent backup verification, uninstall self-relaunch flag loss, recovery provenance and a
normal-restart/data-retention acceptance boundary. No security settings or privileged groups were
weakened; the installed helper service remains stopped/manual.

**Deployment:** None. No commit, push, merge, CI dispatch, hosted/provider change, production write
or publication. The owner-approved scope change was local all-users installation only; no repository
rule override was requested or applied.

**Next Recommended Action:** Resolve backup placement and complete an owner-controlled Windows
reboot/normal-start check before the separately authorized fresh M3 acceptance, preserving every
retained database and historical report.

## 2026-09-17 - Cold-Start Acceptance Timestamp Guard

- **Task:** Prevent ordinary same-session Docker health from being reported as a Windows cold start.
- **Files Changed:** Ignored `.tmp/verify-docker-repair-20260915.mjs`, its negative-control report,
  `knowledge-base/technical/docker-desktop-recovery.md` and this log.
- **Components Changed:** Local read-only acceptance helper only; require Windows boot time later
  than installation and the second normal restart before running cold-start acceptance.
- **Data Changed / Visual Changes / SEO Impact:** None. No Docker, database, backup or public-site
  mutation. No deployment.
- **Validation:** Script syntax passes. The actual unrebooted-host negative control refuses at the
  boot-time gate before Docker/SQL access and creates no false cold-start PASS report.
- **Known Issues:** Windows reboot and backup-migration approval remain pending. The running seven
  containers remain healthy/running; C still has about 2 GB free. No full M3 acceptance was run.
- **Reusable Knowledge Added:** Completion evidence must include a post-installation Windows boot
  timestamp, not just a successful engine query or a file named `cold-start`.
- **Next Recommended Action:** Obtain the pending backup-placement answer and complete the
  owner-controlled Windows reboot before final Docker acceptance.

## 2026-09-17 - Docker Windows Cold-Start Acceptance Completed

- **Task:** Complete the repaired Docker runtime's final post-installation Windows reboot gate.
- **Files Changed:** `knowledge-base/technical/docker-desktop-recovery.md`,
  `knowledge-base/decisions/2026-09-17-docker-all-users-recovery.md`, `docs/CODEX_GOAL.md`,
  `docs/operations/console-m3-isolated-acceptance.md`, this log and the ignored cold-start report.
- **Components Changed:** No new implementation. The installed normal desktop shortcut was started
  after a verified Windows reboot; no IPC modification, forced shutdown or container recreation.
- **Data Changed / Visual Changes / SEO Impact:** None in this acceptance batch. All database checks
  were read-only; earlier backup restoration and its incident remain documented rather than erased.
- **Validation:** Windows boot 04:08:50 UTC follows installation and the two previous restart checks.
  The cold-start report passed at 04:14:16 UTC: original seven containers, two volumes, current
  database, both archives, empty template, 43 original variants / 604 facts and zero publication
  records all match. Fresh CLI discovery resolves to the all-users executable.
- **Known Issues:** Docker repair acceptance is complete, not the full V1/M3 goal. Registry-login
  credentials may still need owner reauthentication. C-drive free space returned to approximately
  12 GB after startup without agent cleanup; both cold backups remain in place. Their proposed move
  to E is optional and still unapproved. The third M3 database switch remains unapproved.
- **Reusable Knowledge Added:** Cold-start success now has actual post-installation Windows boot
  evidence, distinct from normal process restarts and the earlier tested negative control.
- **Deployment:** None. No commit, push, remote CI, hosted/provider change, product publication,
  website/RFQ change or new database test run.
- **Next Recommended Action:** Obtain exact approval for the proposed third M3 preservation/switch,
  then run fresh full acceptance without overwriting any retained database.

## 2026-09-17 - Third Local Preservation And Ten-Scenario Browser Acceptance

- **Task:** Execute the newly confirmed third local M3 preservation and fresh acceptance without
  deleting prior fixtures or confusing synthetic approval with real product confirmation.
- **Files Changed:** `knowledge-base/decisions/2026-09-17-console-m3-third-local-baseline.md`,
  `docs/operations/console-m3-isolated-acceptance.md`,
  `docs/operations/product-intelligence-console-milestone-3.md`, `docs/CODEX_GOAL.md`,
  `knowledge-base/technical/docker-desktop-recovery.md`,
  `knowledge-base/technical/console-validation-reproducibility.md`, this log, and four ignored
  preservation/finalization/retention/regression helpers with bounded reports and screenshots.
- **Components Changed:** No application, schema or test-expectation edits. The authorized local
  baseline switch retained original platform settings/ACL and restarted only the same consumers.
- **Data Changed:** Previous `postgres` retained as `arcfort_m3_failed_20260914_b`; two older
  archives and the empty template unchanged. Fresh local imports and synthetic acceptance created
  one adoption, three drafts and six verification events. Original 43 variants / 604 facts are
  unchanged; zero publications. Both Docker cold backups remain in place.
- **Visual Changes / SEO Impact:** None. Twelve current synthetic screenshots and overflow checks
  cover 360/390/768/1440px. Public content, routes, canonicals, sitemap and RFQ implementation unchanged.
- **Validation:** Both SQL paths pass 9 suites / 246 assertions, type parity and two exact 17-table
  imports pass. All ten persisted-browser scenarios pass with zero page errors/external requests;
  this includes the previously failing logout group. Independent final source/archive retention
  passes after another actual Windows reboot and ordinary Docker startup. All 36 selected regression
  scripts, full typecheck and lint pass. Current production build succeeded within browser acceptance.
- **Known Issues:** Initial helper stopped before settings restoration; guarded finalization completed
  after verifying the partial state. Its root cause is unproven and its STOPPED report retained.
  The full runner's terminal handle was lost across the later reboot; overall exit code and
  pre-reboot cleanup are not claimed. Final data assertions were independently repeated. Current
  candidate clean CI remains missing; overall M3 release status is BLOCKED. Full V1 and real 15AK
  evidence/media/publication remain incomplete. No fourth local switch is authorized.
- **Reusable Knowledge Added:** Distinguish persisted browser PASS from missing process completion;
  repeat safe final assertions and retain adopted fixtures rather than resetting to recover logs.
  New exact third-operation authorization is retained separately from Docker repair permission.
- **Deployment:** None. No commit/push, remote CI, hosted/provider changes or publication.
- **Next Recommended Action:** Review the current M3 candidate and obtain exact branch authorization
  for clean isolated CI. Collect real 15AK evidence separately without promoting reference facts.

## 2026-09-18 - M3 CI-Only Candidate Review

- **Task:** Review the current M3 candidate under the owner's September 17 explicit commit/push
  authorization for `18803076512/arcfort-website`, `codex/v2-industrial-brand-system`, CI only.
- **Files Changed:** `vercel.json`,
  `knowledge-base/decisions/2026-09-17-console-m3-ci-only-submission.md`, `README.md`,
  `scripts/console/browser-runtime/README.md`, `docs/operations/console-m3-isolated-acceptance.md`
  and this log, alongside the previously recorded pending M3 implementation and recovery records.
- **Components Changed:** Add an exact-branch automatic-deployment refusal because PR #130's prior
  checks show Vercel preview integration. No application/test expectation changed in this review.
- **Data Changed / Visual Changes / SEO Impact:** None. No local/hosted database mutation or public
  content/source transition; public URLs and RFQ unchanged.
- **Validation:** Reviewed SQL authority/role/evidence boundaries, HTTP commands, default-off local
  gate, private read projections, forms/history, test locks and CI isolation. No new blocking code
  defect found. Current local evidence includes both 246-assertion SQL paths, exact types/imports,
  ten browser scenarios, original-row retention and 36 regression scripts. A 530-file secret scan passes.
- **Known Issues:** Candidate clean CI is pending; missing process-exit evidence is not relabeled
  as a captured pass. Full V1/real 15AK evidence and later media/preview/publication work remain open.
- **Reusable Knowledge Added:** CI-only authorization must account for connected Git deployment
  hooks; record the exact branch guard and verify external behavior rather than assuming no deploy.
- **Deployment:** Forbidden by this scoped approval. No merge, hosted migration or publication.
- **Next Recommended Action:** Submit the reviewed candidate with the exact-branch guard, verify
  remote SHA and CI outcome, and confirm no Vercel deployment was created for that candidate.

## 2026-09-18 - M3 Clean CI Acceptance

- **Task:** Complete the authorized review, commit, non-force push and isolated CI verification for
  M3 on `18803076512/arcfort-website`, branch `codex/v2-industrial-brand-system`.
- **Files Changed:** The reviewed 85-file M3 candidate is commit
  `e5c23e31f9b34c7e10801c444167ecb3501da670`. This evidence follow-up updates `README.md`,
  `scripts/console/browser-runtime/README.md`, `docs/CODEX_GOAL.md`, both M3 acceptance/implementation
  records, the CI-only decision and this append-only log.
- **Components Changed:** No additional implementation changes in this evidence follow-up. The
  candidate contains local-only draft creation/editing, source-bound review/history, four additive
  migrations, SQL/API/browser tests and an exact-branch Vercel deployment refusal.
- **Data Changed / Visual Changes / SEO Impact:** No public data, routes, SEO or RFQ change. Only
  disposable CI synthetic fixtures were created/reset; preserved Windows data/archives/backups and
  hosted databases were untouched by submission. No additional visual change.
- **Validation:** Run `35284287968` passes both jobs and the watch exits 0. Embedded SQL and both real
  SQL paths pass 246 assertions; types, repeated 17-table imports, M2 Auth/RLS/1,103-row pagination,
  ten persisted M3 browser scenarios, full source-retention and cleanup pass. Website secret/data/
  generation/RFQ/lint/type/build/SEO/performance gates pass. Readback confirms exact remote SHA,
  PR OPEN with no auto-merge, zero deployments and no Vercel status/check for this candidate.
- **Known Issues:** Local/CI M3 is PASS_WITH_WARNINGS, not a hosted/public release. Historical Windows
  process output remains unavailable; new clean CI supplies independent full-run proof. Pilot
  200-scope/source limits and serialized commands remain. Full V1, real 15AK Level A evidence and
  exact media remain incomplete. Runner-image migration notice is non-blocking. CI screenshots
  were not separately uploaded as artifacts; CI completion logs and local screenshots are retained.
- **Reusable Knowledge Added:** Candidate-specific CI and post-push deployment readback are recorded
  in the runbook and authorization decision; neither infrastructure recovery nor partial output is
  relabeled as end-to-end acceptance.
- **Deployment:** None. No merge, hosted migration/adoption, provider change or product publication.
- **Next Recommended Action:** Obtain exact-SKU Level A 15AK evidence and rights-approved imagery;
  review the next Console phase within its own scope and approval boundary.

## 2026-09-18 - Final M3 CI Head And Windows Prerequisite Check

- **Task:** Complete CI-only submission and independently recheck the local Docker environment
  after another Windows reboot.
- **Files Changed:** `knowledge-base/technical/docker-desktop-recovery.md` and this log retain the
  newly observed Windows prerequisite regression. Ignored read-only probes/reports are local only.
- **Components Changed / Data Changed / Visual Changes / SEO Impact:** None. No runtime, public
  evidence, hosted database, route, RFQ or deployment change in this checkpoint.
- **Validation:** Final pushed documentation head `1e56ea096f397f12e94ae263fb73bcdbd17ee5de` passes
  both jobs in run `35305919207`; CI watch exits 0. At 04:16:55 UTC GitHub confirms the same PR head,
  two successful checks, PR OPEN, no auto-merge, zero deployments and no commit status contexts.
  The earlier implementation candidate also passed run `35284287968`.
- **Known Issues:** Windows booted at 04:06:25 UTC. Ordinary Docker startup creates the correct
  installed processes but its engine fails; actual host logs report no virtualization available.
  CPU/BIOS virtualization is enabled, but VirtualMachinePlatform is disabled and HypervisorPresent
  is false. Cause is unknown. Current Windows retention cannot be rechecked without a working
  engine. This does not invalidate isolated CI or turn prior dated recovery proof into a current pass.
- **Reusable Knowledge Added:** Recheck current Windows prerequisites after reboot; distinguish
  BIOS capability, optional-component state and a running hypervisor. Read actual host logs rather
  than stale package-virtualized AppData copies.
- **Deployment:** None. Only the authorized branch was pushed; no merge or hosted mutation.
- **Next Recommended Action:** Obtain the pending exact VirtualMachinePlatform re-enable approval,
  apply only that prerequisite without automatic reboot, then verify startup and retained data after
  the owner's restart. Keep the wider V1/15AK goal open.

## 2026-09-18 - Authorized VirtualMachinePlatform Re-Enable

- **Task:** Execute the owner's exact Windows-component approval while preserving data and avoiding
  an automatic restart.
- **Files Changed:** New `knowledge-base/decisions/2026-09-18-docker-virtual-machine-platform-reenable.md`,
  `knowledge-base/technical/docker-desktop-recovery.md` and this log. DISM's generated operational
  log remains ignored and local. These post-CI environment records are not part of head `1e56ea09`.
- **Components Changed:** Enable VirtualMachinePlatform and its required parent dependencies via
  official DISM with `/NoRestart`. No full Hyper-V role, BIOS/boot/security or service-startup edit.
- **Data Changed / Visual Changes / SEO Impact:** No Docker/WSL/container/database/public data,
  product evidence, website UI, routes, SEO or RFQ change.
- **Validation:** DISM exits 3010 at 04:26:05 UTC; the log explicitly requires reboot and confirms
  restart suppression. CIM reports VirtualMachinePlatform enabled and separate HypervisorPlatform/
  Microsoft-Hyper-V-Hypervisor still disabled. Current data/system disks and both cold backups exist;
  backup sizes match the earlier records. No fresh hash or database-retention pass is inferred.
- **Known Issues:** Owner-performed Windows restart and new engine/retention acceptance remain
  required. The cause of the prerequisite becoming disabled is unknown. Full Console V1/15AK is
  still incomplete; both existing M3 candidate CI runs remain passed.
- **Reusable Knowledge Added:** Exact component-only approval, actual command/exit evidence and
  a post-enable reboot gate are recorded independently of the earlier installation recovery.
- **Deployment:** None; no further push, merge, hosted change or product publication.
- **Next Recommended Action:** After the owner's restart, verify actual later boot, hypervisor,
  ordinary Docker startup and retained data without resets or reimports.

## 2026-09-18 - Post-Component-Reboot Docker Acceptance

- **Task:** Verify the owner's Windows restart after VirtualMachinePlatform enable and close the
  current local Docker repair gate without changing preserved data.
- **Files Changed:** `docs/CODEX_GOAL.md`, `knowledge-base/technical/docker-desktop-recovery.md`,
  `knowledge-base/decisions/2026-09-18-docker-virtual-machine-platform-reenable.md` and this log.
  A write-once read-only verifier/report remains in ignored `.tmp/`.
- **Components Changed / Data Changed / Visual Changes / SEO Impact:** No additional system,
  application, database, product-evidence, UI, route, SEO or RFQ changes. Normal installed Docker
  startup only; the original no-autostart preference is retained.
- **Validation:** Actual boot 07:06:41 UTC is later than enable completion, with HypervisorPresent
  true and VirtualMachinePlatform enabled. Verifier valid/negative controls pass. Real acceptance
  at 11:57:43 UTC exits 0: Engine 29.8.0, seven original running containers/mounts, six healthy
  healthchecks, two volumes, current database, three archives/template, original 43 variants / 604
  facts unchanged, and zero publications. Current audit/fixture counts and full-table hashes match
  the September 17 baseline. All SQL is READ ONLY; no imports or resets were run.
- **Known Issues:** Cause of the prerequisite disable remains unknown; no guarantee against future
  Windows configuration changes is claimed. Full Console V1 and the real 15AK evidence/media/publish
  workflow remain incomplete. Historical failed startup records are retained rather than erased.
- **Reusable Knowledge Added:** Distinguish feature installation from a verified later boot and
  active hypervisor, then validate current-generation snapshots and immutable original rows.
- **Deployment:** None. No hosted migration/adoption, merge, publication or provider change.
- **Next Recommended Action:** Continue the next bounded Console/15AK evidence phase after review;
  obtain Level A exact-SKU facts and rights-approved imagery without relabeling reference data.

## 2026-09-24 - M4-A Read-Only Media Workbench

- **Task:** Implement the first M4 media inspection batch without reducing the complete V1/15AK
  objective to a read-only catalog. Exact mapping/review commands and the rest of M4 remain open.
- **Files Changed:** `lib/domain/catalog/media.ts`, `lib/console/media.ts`,
  `components/console/MediaWorkspace.tsx`, `components/console/CatalogViews.tsx`, the protected
  Console media page/layout/product detail and Console CSS; media fixture/tests, existing isolated
  Auth/HTTP tests and fixture app/README; `package.json`, `.github/workflows/quality.yml`,
  `docs/operations/product-intelligence-console-milestone-4.md`, `docs/CODEX_GOAL.md`,
  `knowledge-base/assets/console-media-inspection.md` and this log.
- **Components Changed:** New MediaWorkspace and media coverage/read models; reused Console
  navigation, tables, pagination and status components. No component removed.
- **Data Changed:** None. No migrations, imports, Auth writes, role changes or database operations
  were executed. New synthetic CI fixtures are code only until run in a disposable stack. No real
  image, geometry, usage right, product match or confirmation was changed.
- **Visual Changes:** Internal SKU Coverage and Asset Inventory views, metadata filters, reference
  thumbnails and missing/unassigned/incomplete/duplicate indicators. Public website unchanged.
- **SEO Impact:** No public URLs, canonical data, image projection, sitemap or RFQ changes. New
  Console route remains dynamic, private and noindex.
- **Validation:** Media domain/query tests (including 1,103 links and fail-closed reads), eight
  existing command groups, boundary/entrance tests, ten new responsive screenshots and M3 UI
  regression pass. Lint, typecheck, production build, performance, SEO/link checks and secret scan
  pass. Three built disabled-mode media routes pass privacy checks. Detailed scope is in the runbook.
- **Known Issues:** Fresh real Auth/RLS/PostgREST CI is pending for this exact candidate, so the
  integration/release gate remains BLOCKED. No private upload/download, mapping mutation or human
  review is delivered yet. Asset-global approval cannot establish per-SKU exact match. Full M4,
  frozen preview/publication and real 15AK evidence remain incomplete.
- **Reusable Knowledge Added:** Counted related-row pagination, metadata-only hash/coverage claims,
  minimal DTOs and the exact-variant approval boundary are recorded in the media knowledge base.
- **Deployment:** None. Changes remain local; new M4-only CI submission approval is requested
  separately. The existing branch deployment suppression remains untouched.
- **Next Recommended Action:** Obtain current-candidate isolated CI evidence, then implement
  exact-SKU media/compatibility revisions and review using genuine 15AK source evidence.

## 2026-09-24 - M4-B1 Exact Compatibility Source Intake

- **Task:** Prepare the exact-evidence prerequisite for governed compatibility editing while
  preserving the full V1 and real 15AK workflow objective.
- **Files Changed:** New migration `202609240010_product_intelligence_compatibility_sources.sql`
  and `supabase/tests/database/product_intelligence_compatibility_sources.test.sql`;
  `lib/supabase/database.types.ts`, `scripts/console/sql-runtime/test-authority.mjs`,
  `scripts/console/validate-product-intelligence-migrations.ts`, M4 operations record,
  `docs/CODEX_GOAL.md`, the dated compatibility-evidence decision and this log.
- **Components Changed:** Private identity/source commands, immutable source binding and matching
  helpers. No UI component, public RPC or readiness projection changed.
- **Data Changed:** None outside isolated in-memory tests. Four real canonical compatibility
  records remain reference-only; no fitment, media right, commercial term or technical fact was
  confirmed. Retained local databases/archives and hosted staging were not modified.
- **Visual Changes:** None in this batch. Existing M4-A work is preserved separately.
- **SEO Impact:** None; public product sources, URLs, structured data, sitemap and RFQ unchanged.
- **Validation:** Ten embedded SQL suites / 325 assertions pass, including 79 new source tests;
  official public-schema type parity, two 17-table replays, four imported compatibility retention
  checks, migration validation, canonical compatibility validation/report, lint and typecheck pass.
  Build exits 0 with 93 static outputs; performance, SEO/internal links, 544-file secret scan and
  whitespace checks pass. The M4 operations record retains exact evidence limits and the interrupted
  initial build observation separately from the completed rerun.
- **Known Issues:** Private intake is not a usable full compatibility editor. Revision/review,
  effective readiness and application integration remain open. Real Auth/PostgREST/concurrency,
  complete CLI type parity and fresh candidate CI are unproven; release gate remains BLOCKED.
- **Reusable Knowledge Added:** Exact directed endpoint/scope/version binding, immutable source
  revisions, explicit supporting/contradicting/grouping assertions and eligibility-versus-approval
  boundary in `knowledge-base/decisions/2026-09-24-console-m4-compatibility-evidence.md`.
- **Deployment:** None. No commit/push, merge, retained/hosted migration or public authority change.
- **Next Recommended Action:** Implement compatibility revisions and explicit human decisions with
  effective readiness, then expose the bounded local workflow and validate it on genuine 15AK input.

## 2026-09-25 - M4-B2 Compatibility Revisions And Human Review

- **Task:** Complete the local private compatibility revision/review batch toward the full V1 and
  real 15AK workflow. This is not a completed compatibility UI or accepted M4 release.
- **Files Changed:** New migration `202609240011_product_intelligence_compatibility_review.sql`
  and `supabase/tests/database/product_intelligence_compatibility_review.test.sql`;
  `lib/supabase/database.types.ts`, `scripts/console/sql-runtime/test-authority.mjs`,
  `scripts/console/validate-product-intelligence-migrations.ts`, M4 operations record,
  `docs/CODEX_GOAL.md`, the dated compatibility-revisions decision and this log.
- **Components Changed:** Private propose/submit/APPROVE/EDIT/REJECT commands, revision heads and
  lineage, exact confirmation guard, effective compatibility view, readiness/dashboard projection
  and open-proposal lifecycle guard. No public command or UI component added or removed.
- **Data Changed:** None outside credential-free in-memory tests. All four canonical relationships
  remain reference-only. Original rows, current pointers, fifteen technical scopes and source replay
  integrity are verified in isolation. No real fit, technical fact, media or commercial term approved.
- **Visual Changes / SEO Impact:** None in this batch; public data authority, URLs, metadata,
  structured data, sitemap, RFQ and public presentation remain unchanged. M4-A work is preserved.
- **Validation:** Eleven embedded suites / 417 assertions pass, including 92 new review tests,
  matching-event-without-exact-source rejection, negative controls, two 17-table source replays and
  real 15AK original/current-pointer retention. Official embedded public-schema type parity,
  migration validation, compatibility validation/report, lint, TypeScript, production build
  (captured exit 0; 93 static outputs), performance, SEO, links and 547-file secret scan pass.
- **Known Issues:** Real PostgreSQL, both native SQL runners, full CLI type-byte parity, actual
  Auth/PostgREST, multi-connection races and persisted browser acceptance remain unproven for M4.
  Release gate stays BLOCKED; local implementation can continue. Local-only wrappers/read models,
  compatibility UI, media commands, OEM/packaging/documents and the real preview/QA/publish pilot
  remain required. Zero relationships alone is not a compatibility-coverage proof.
- **Reusable Knowledge Added:**
  `knowledge-base/decisions/2026-09-25-console-m4-compatibility-revisions.md` records exact human
  decisions, immutable history, conflict retention and the stronger current/open readiness policy.
- **Deployment:** None. No commit/push, merge, retained/hosted migration, reset, import replay or
  public-authority change. The prior M3 and pending M4-A-only CI scopes do not authorize this batch.
- **Next Recommended Action:** Connect typed local-only compatibility commands/read models and
  owner review UI, then validate persisted behavior and genuine 15AK evidence before publication.

## 2026-09-25 - M4-B3 Local Compatibility Command Contract

- **Task:** Connect the five compatibility actions to the shared Console command transport and
  prepare authenticated SQL wrappers, without claiming a complete owner-facing workflow.
- **Files Changed:** `lib/domain/catalog/compatibility.ts`, `lib/domain/catalog/commands.ts`,
  `lib/console/commands.ts`, `lib/console/working-config.ts`, `.env.example`, migration
  `202609250012_product_intelligence_compatibility_commands.sql`, generated database types,
  new compatibility command SQL/TypeScript tests, migration validator, `package.json`, existing
  quality workflow, M4 runbook, Goal status, dated command-boundary decision and this log.
- **Components Changed:** Typed entity/source/propose/submit/review contracts, strict input and
  minimal-result validation, caller-session RPC dispatch and default-off local compatibility flag.
  No UI component created, changed or removed in this batch. Existing technical contracts retained.
- **Data Changed:** None outside synthetic in-memory fixtures. No active environment setting,
  retained/hosted database, adoption, source file, real compatibility or publication was changed.
  Four canonical relationships remain reference-only, with zero confirmed relationships.
- **Visual Changes / SEO Impact:** None; public pages, product authority, URLs, SEO, sitemap and
  RFQ behavior remain unchanged. Internal command-bundle changes stay within existing Console routes.
- **Validation:** Twelve embedded SQL suites / 448 assertions, including 31 wrapper assertions,
  official embedded public-type parity, negative controls and real-source retention pass. Six new
  synthetic transport groups, eight existing command groups, boundary/entrance/migration checks,
  full lint plus final targeted lint, standalone TypeScript and production build pass (captured
  exit 0; 93 static outputs). Performance, SEO, built links and 552-file secret scan pass. A malformed
  decision-array regression was reproduced and fixed. The lost first lint handle is not a pass;
  absence of its process was verified before the successful full rerun.
- **Known Issues:** Source/current/history reads and compatibility UI remain unimplemented. Actual
  Auth/PostgREST, multi-connection races, persisted browser acceptance and full CLI type parity for
  this M4 candidate remain unproven. The release gate stays BLOCKED while local work continues;
  synthetic transport and embedded roles are not provider/owner acceptance. Full V1 and real 15AK
  evidence/media/preview/QA/publication remain incomplete.
- **Reusable Knowledge Added:**
  `knowledge-base/decisions/2026-09-25-console-m4-compatibility-commands.md` records the separate
  web opt-in, independent database authorization, strict input and minimal-receipt contracts.
- **Deployment:** None. No commit/push, merge, retained/hosted migration, reset or public cutover.
  Example flag remains false; M3 and earlier M4-A-only submission scopes were not reused.
- **Next Recommended Action:** Build bounded current/source/history reads and the owner-facing
  compatibility editor, then run the real persisted review flow before approving any 15AK fitment.

## 2026-09-26 - M4-B4 Compatibility Workbench And Scoped Reads

- **Task:** Connect compatibility source intake, proposals and explicit human decisions to the
  owner-facing Console while preserving original/current/candidate boundaries.
- **Files Changed:** New `lib/console/compatibility.ts`, `lib/console/read-pages.ts`,
  `components/console/CompatibilityWorkbench.tsx`, protected product compatibility page,
  `scripts/console/compatibility-fixture.ts`, `test-compatibility-reads.ts` and
  `test-compatibility-browser.mjs`; updated media read helper, product working navigation and
  overview/edit/review/history pages, Console CSS, fixture page/README, package commands, quality
  workflow, M4 runbook, Goal status, dated workbench decision and this log.
- **Components Changed:** New compatibility comparison/editor, exact-source form, target search
  and paginated relationship history; shared counted read helper and flag-gated navigation. No
  component removed. Source recording, linking, submission and approval remain distinct actions.
- **Data Changed:** Synthetic fixtures only. No real fact, relationship, image, schema, active flag,
  retained/hosted database or publication changed. Four real relationships remain reference-only.
- **Visual Changes:** Existing quiet Console layout, three desktop comparison columns, stacked
  mobile records, scoped form alignment, stable accessible labels and visible conflict/source-scope
  warnings. New-relationship forms omit empty comparison sections. Public design unchanged.
- **SEO Impact:** None; public URLs, canonicals, sitemap, metadata, data authority and RFQ preserved.
- **Validation:** Four read groups, eleven new browser groups / eighteen screenshots, existing
  editor and media browser regressions, five media read groups, six compatibility/eight existing
  command groups, boundary/entrance checks and 448 embedded SQL assertions pass. Final build
  captured exit 0 / 93 static outputs; full lint, standalone TypeScript, performance, SEO, links
  and secret scanning pass. Label and newly-recorded-source retention issues were fixed and covered.
- **Known Issues:** Real Auth/PostgREST/RLS, persistence/concurrency, full native CLI parity and
  fresh candidate CI remain unproven. Release gate BLOCKED; not a whole-goal impasse. No real 15AK
  approval, media writes, supporting-record workflow or verified preview/QA/publication is claimed.
- **Reusable Knowledge Added:**
  `knowledge-base/decisions/2026-09-26-console-m4-compatibility-workbench.md` documents counted
  read completeness, minimal DTOs, non-atomic read limitations and source/review UI boundaries.
- **Deployment:** None. No commit/push/merge, retained/hosted migration, reset or cutover. A clearly
  labeled loopback synthetic UI fixture is available for inspection only, without database access.
- **Next Recommended Action:** Prepare isolated full-stack compatibility acceptance without
  altering adopted data, then finish media/supporting records for the actual 15AK evidence pilot.

## 2026-09-26 - M4-B5 Isolated Compatibility Acceptance Preparation

- **Task:** Integrate actual-client compatibility API and browser acceptance scenarios into the
  existing pristine disposable runner without executing them against retained data.
- **Files Changed:** New `scripts/console/test-compatibility-isolated.ts` and
  `test-compatibility-working-browser.ts`; updated `test-working-isolated.ts`,
  `test-working-browser.ts`, `local-acceptance.ts`, `test-local-acceptance.ts`, `browser-server.ts`,
  `test-browser-server.ts`, quality workflow step label, M4 runbook, Goal status, workbench decision
  checkpoint and this log.
- **Components Changed:** Test runners and safety guards only. Prepared role, persistence, history,
  conflict, concurrent-save, idempotent-approval, stale-tab and revoked-browser scenarios. No
  application UI component changed. Explicit test-server flag and original compatibility retention
  assertions supplement the existing M3 checks.
- **Data Changed:** None outside synthetic in-memory tests. The real-service scenarios were not run;
  no retained/hosted migration, reset, import, role change, real confirmation or publication occurred.
- **Visual Changes / SEO Impact:** None. Six extra responsive screenshots are requested by the new
  runner but have not been produced. Public design, facts, URLs, canonicals, sitemap and RFQ unchanged.
- **Validation:** Eight target/baseline guards (including an integrated invalid-target invocation)
  and five server guards, six compatibility command
  groups, four synthetic read groups and 448 embedded SQL assertions pass. Embedded public-type
  parity and two 17-table replays pass. Actual Auth/PostgREST/browser/concurrent acceptance remains
  unrun; prepared assertions are not represented as test results.
  Final standalone TypeScript, zero-warning targeted lint, formatting and 562-file secret scan pass.
  Build/visual suites were not rerun for this test-only batch; new full-stack screenshots are absent.
- **Known Issues:** Full-stack runner, native CLI parity and current-candidate CI remain unverified.
  Release gate BLOCKED, with continued local progress toward V1. Windows read-only prerequisite
  recheck was prevented by the approval service authentication error; no system operation ran.
  Real 15AK evidence/media/owner approval/preview/QA/publication remain incomplete.
- **Reusable Knowledge Added:** Workbench decision checkpoint and M4 runbook distinguish ordinary
  stale-save tests from explicit conflict review, synthetic-only write scope, original relationship
  retention and the exact new CI approval boundary.
- **Deployment:** None. No commit/push/merge, active flag change or public-source cutover. A new
  M4-A/B1-B5 CI-only submission approval was requested for the existing repository/branch.
- **Next Recommended Action:** Run the reviewed M4 candidate in authorized disposable CI and fix
  genuine integration failures, then finish media/supporting records toward the real 15AK pilot.

## 2026-09-26 - M4-B6 Exact-SKU Media Evidence Intake

- **Task:** Prepare separate immutable usage-rights and product-match source bindings for the
  exact SKU, asset and media role, without inferring approval or altering existing assignments.
- **Files Changed:** New migration `202609260013_product_intelligence_media_sources.sql` and
  `product_intelligence_media_sources.test.sql`; updated migration validator, embedded SQL runner,
  `test-database-test-report.ts`, generated `lib/supabase/database.types.ts`, M4 runbook, Goal status, media inspection knowledge,
  new dated media-evidence decision and this log.
- **Components Changed:** Private intake/matching/eligibility functions, forced-RLS source-binding
  table and immutable-source guard. No application UI component added, changed or removed.
- **Data Changed:** Synthetic in-memory fixtures only. All imported original media and SKU mappings
  remain unchanged; no real evidence, active configuration, original image or product geometry
  changed. No retained/hosted database or storage policy received a write.
- **Visual Changes / SEO Impact:** None. No public paths, metadata, source authority or RFQ changes.
- **Validation:** Thirteen embedded suites / 528 assertions, including 80 media checks, public-schema
  generator parity, two 17-table replays and adoption negative controls pass. Four synthetic source
  intakes against actual imported 15AK identities preserve original rows and produce no approval or
  publication. Missing-product handling was corrected after its negative test failed. Migration
  validation and standalone TypeScript pass. The independent report adapter's M3-only count baseline
  is updated to the reviewed 13 suites / 528 assertions, retaining strict failure/count checks.
  Report/preflight tests, final zero-warning scoped lint, formatting, diff checks and the 565-file
  secret scan pass. Real Auth/PostgREST/concurrency, native CLI parity and fresh CI remain unrun;
  no new build/visual result is claimed for this private-schema batch.
- **Known Issues:** Source metadata is not original-byte verification or human rights/match approval.
  Upload/mapping/review UI, supporting records and full real 15AK preview/QA/publication remain open.
  The Windows read-only prerequisite query was blocked by automatic approval usage limits and did
  not execute; no system change or reboot occurred. Release gate remains BLOCKED, V1 incomplete.
- **Reusable Knowledge Added:** `2026-09-26-console-m4-media-evidence.md` records exact scope,
  independent dimensions, metadata-fingerprint limitations, current-role receipts and forward-only
  evidence correction. The media inspection record links that boundary.
- **Deployment:** None. No commit/push/merge, migration, reset or public-source cutover. The pending
  M4-A/B1-B5 CI-only question is not silently expanded to this additional migration.
- **Next Recommended Action:** Implement original-file intake and immutable SKU media review with
  both rights and match evidence, then verify the persisted workflow in authorized disposable CI.

## 2026-09-27 - M4-B7 Private Original Intake Foundation

- **Task:** Prepare private original intake and actual image-byte validation without manufacturing
  rights, exact-SKU approval or publication, then close the bounded foundation's local checks.
- **Files Changed:** New migration `202609260014_product_intelligence_original_intake.sql`,
  `product_intelligence_original_intake.test.sql`, `lib/console/original-files.ts` and
  `scripts/console/test-original-files.ts`; updated embedded bootstrap, migration validator,
  SQL-report test, generated Supabase types, package/lockfile, quality workflow, M4 runbook,
  Goal status/report, media inspection knowledge, new dated original-intake decision and this log.
- **Components Changed:** Immutable upload ledgers/private commands, managed-namespace RLS policies,
  original identity guard and server-only raster validator. No user-facing component or endpoint
  added. Sharp is explicit at the already installed `0.34.5`, with no transitive version change.
- **Data Changed:** Synthetic embedded rows and generated raster buffers only. No real original,
  geometry, canonical product fact, image mapping, approval, retained/hosted database or active flag
  changed. SQL completion remains `not_attested`, private and blocked.
- **Visual Changes / SEO Impact:** None. Public source directories, URLs, metadata and RFQ unchanged.
- **Validation:** Fourteen embedded suites / 598 assertions, including 70 original-intake checks,
  official public-schema type parity, two 17-table replays and all existing preservation probes
  pass. Six actual-byte groups pass, including four image formats, corrupt/animated rejection,
  byte-identical EXIF preservation, resource limits and an actual stalled-read timeout. Final review
  fixed empty chunks bypassing the read-count limit and added its regression. TypeScript,
  zero-warning targeted lint, migration/report checks, formatting, production build (93 static
  outputs), performance, SEO, 80-page/two-source internal links and 570-file secret scanning pass.
  Company evidence tests and Goal generation pass with existing warnings; strict verified SKUs
  remain zero. No fresh browser acceptance is claimed for code with no UI caller.
- **Known Issues:** Actual Storage/Auth/PostgREST round trips, concurrency, native CLI parity and
  candidate CI remain unrun. Upload UI/readback, immutable mapping review, supporting records and
  the full real 15AK preview/QA/publication flow remain incomplete. Storage metadata cannot attest
  bytes; input-buffer validation cannot prove persisted bytes or human approval. Release BLOCKED.
- **Reusable Knowledge Added:** `2026-09-27-console-m4-original-intake.md` records the distinct
  evidence claims, scoped policies, service/admin limitations, original fidelity, installed Sharp
  timeout behavior and the required authenticated HTTP/Storage integration gate.
- **Deployment:** None. No commit/push/merge, retained/hosted migration, reset or authority cutover.
  The pending B5 CI-only approval does not include B6/B7. A separate read-only host check confirms
  enabled VirtualMachinePlatform, present hypervisor, responding Docker and seven running containers;
  no system change/reboot or fresh database-retention claim was made.
- **Next Recommended Action:** Connect authenticated upload, exact stored-byte readback and owner
  SKU intake, then run real isolated Storage/browser acceptance before adding media approval.

## 2026-09-27 - M4-B8 Original Upload And Readback

- **Task:** Connect the original-intake foundation to authenticated upload/readback, counted SKU
  history and a responsive intake form while preserving separate media review and publication gates.
- **Files Changed:** New migration `202609270015_product_intelligence_original_commands.sql` and
  its SQL test; new original domain contract, upload/read services, API/originals routes,
  `OriginalIntake`, upload/browser/HTTP tests and dated upload decision. Updated shared SKU
  navigation/pages, Console CSS/config, byte-limit import, `.env.example`, `next.config.ts`,
  generated Supabase types, migration/report checks, package scripts, quality workflow, HTTP tests,
  fixture/README, media knowledge, M4 runbook, Goal status/report and this log.
- **Components Changed:** Original intake form/history, authenticated user-client orchestrator,
  minimal result/read DTOs and SQL wrappers with current-role checks and per-actor intent quota.
  No components removed. An independent local-only flag is default-off; active settings unchanged.
- **Data Changed:** Synthetic raster/transport/UI fixtures and in-memory SQL rows only. No real
  original, geometry, SKU mapping, technical fact, rights/match approval, canonical registry or
  retained/hosted database changed. SQL completion remains private, blocked and `not_attested`.
- **Visual Changes:** SKU Original images tab, bounded local preview, source fields, upload/retry
  feedback and paginated intake history; publisher/viewer states are read-only. Public UI unchanged.
- **SEO Impact:** No public route/content/schema changes. The private API has exact-path
  noindex/no-store/no-referrer headers, verified in the actual production-build HTTP response.
- **Validation:** Fifteen embedded suites / 627 assertions, including 29 new wrapper/history checks,
  official embedded type parity, two 17-table replays and existing source-retention probes pass.
  Six actual-byte groups and nine mocked-SDK upload/read groups pass. Synthetic original UI passes
  six widths/screenshots, payload/retry/error/receipt, image load, roles/history and keyboard guards.
  Existing editor, compatibility and media UI regressions pass. Fresh production build and owned
  HTTP privacy/host/method/origin checks pass after fixing the demonstrated header override.
  Full zero-warning lint, TypeScript, scoped formatting, performance, SEO and internal links pass.
  Migration/report validation, diff checks and the 582-file secret scan pass. Regenerated Goal
  inventory is 15 suites/627 assertions; it retains 43 structured products, zero strict verified
  SKUs and the existing legacy-media/company-evidence warnings.
- **Known Issues:** Real Auth/Storage/persisted-browser acceptance, large-file HTTP transport,
  native CLI type parity, multi-connection races and fresh CI remain unproven. Retry IDs are local
  to the mounted form, not durable reload recovery. Incomplete uploads are retained. Neither input
  decoding nor a successful round trip creates human rights/match approval; full media review,
  supporting records and the real 15AK preview/QA/publication pilot remain open. Release BLOCKED.
- **Reusable Knowledge Added:** `2026-09-27-console-m4-original-upload.md` records the API body-clone
  boundary, unchanged-byte reconciliation, narrowly scoped limits, private DTOs, incomplete-upload
  retention and the distinction between stored-byte observation, SQL receipt and human approval.
- **Deployment:** None. No push/merge, schema application, reset, source-authority change or active
  flag. Previous M3 and unanswered B5 CI scopes do not cover B6-B8. Docker remains healthy; no
  further system change or reboot occurred.
- **Next Recommended Action:** Prove real original intake in an authorized disposable
  Auth/Storage/browser stack before enabling it or adding exact-SKU media approval.

## 2026-09-27 - M4-B9 Original Upload Cookie Scope Correction

- **Task:** Fix the blocking mismatch between B8's upload path and the existing `/console` login
  cookie while preserving narrow cookies, bounded bodies and independent route authorization.
- **Files Changed:** Relocated original API route to `app/(console)/console/originals/route.ts`;
  updated `middleware.ts`, original domain path/form, `next.config.ts`, upload/browser/HTTP/boundary
  tests, package/quality workflow; new matcher test and dated cookie-scope decision. Updated B8
  supersession notice, media knowledge, fixture README, M4 runbook, Goal status and this log.
- **Components Changed:** Upload endpoint placement and exact-path middleware coverage. Login
  cookies and complete upload auth/role checks are unchanged; the old path has no alias.
- **Data Changed:** Synthetic browser cookie and test requests only. No retained/hosted schema,
  product evidence, original bytes/geometry, mapping, approval or active flag changed.
- **Visual Changes / SEO Impact:** No intended UI or public SEO change. The upload uses existing
  Console privacy headers and logging exclusion; product URLs, canonical data and RFQ are unchanged.
- **Validation:** Installed Next source parser and actual production middleware manifest pass
  route/host/cookie-scope checks. Fresh production build and owned HTTP privacy/CSRF/host/public
  regression pass. Real Edge verifies HttpOnly-cookie delivery to the form's upload path and absence
  at the old path; the four-group synthetic UI suite retains six widths/screenshots and no page
  errors/external requests. Nine upload/read unit groups and offline boundary/entrance checks pass.
  Initial test-only enum typing and assumed staging POST status were corrected without changing
  runtime auth or the existing 404 staging POST denial policy.
  Final TypeScript, full zero-warning lint, formatting/diff checks, performance, SEO and the 584-file
  secret scan pass. Canonical/public data and source paths have no diff.
- **Known Issues:** This proves cookie delivery, not actual Auth/Storage intake or >10 MiB HTTP
  readback. The real isolated upload runner remains to be connected/executed; native provider
  behavior, persistence and fresh CI are unproven. Media review, real 15AK evidence and full V1 remain
  incomplete. Release status BLOCKED; no historical B8 test is reclassified as real upload proof.
- **Reusable Knowledge Added:** `2026-09-27-console-m4-original-cookie-scope.md` supersedes only B8
  API placement and records cookie/middleware interplay, actual framework matching and test limits.
- **Deployment:** None. No commit/push, merge, migration, reset or production-source change.
- **Next Recommended Action:** Connect original-file acceptance to the existing guarded disposable
  Auth/Storage/browser runner, then verify persistence and byte fidelity before enabling intake.

## 2026-09-28 - M4-B10 Real Original Acceptance And CI Authorization

- **Task:** Prepare real disposable Auth/Storage/browser original-intake acceptance and record the
  owner's authorization for review, commit and push of the current M4 batch to the existing branch.
- **Files Changed:** New `scripts/console/test-original-working-browser.ts` and dated isolated-CI
  decision; updated working browser/isolated runners, browser-server feature options, local guards
  and guard tests, quality workflow step, M4 runbook, Goal status and this log.
- **Components Changed:** Test orchestration only in B10; the reviewed submission also includes
  accumulated compatibility workbench, private media inspection and original-intake components.
- **Data Changed:** Generated synthetic test bytes and disposable fixtures only. No real product,
  original geometry, canonical registry, retained stack or hosted data changed.
- **Visual Changes / SEO Impact:** No B10 runtime visual or public SEO change. Six responsive
  persisted-original history screenshots are required by the real runner, not yet claimed passed.
- **Validation:** Eight local target guards, six server feature guards, TypeScript and zero-warning
  lint pass. Fresh embedded SQL: 15 suites / 627 assertions, official complete public-schema type
  parity, two 17-table replays and source-retention probes pass. Actual CI is pending.
  Pre-submission review and all 18 focused scripts pass; fresh production build/HTTP isolation,
  source/compiled matchers, full type/lint, scoped formatting/diff, performance, SEO, built internal
  links and the 586-text-file secret scan pass. Public data/routes/RFQ/deployment config have no diff.
- **Known Issues:** The new unmocked browser/Storage helper is prepared, not yet executed. Media
  approval/mapping, full real 15AK evidence, verified preview/QA and publishing remain incomplete.
- **Reusable Knowledge Added:** `2026-09-28-console-m4-isolated-ci.md` records exact authorization,
  pristine-target protection and the distinction between synthetic isolated acceptance and release.
- **Deployment:** None. Only review/commit/push to `18803076512/arcfort-website` branch
  `codex/v2-industrial-brand-system` and isolated CI are authorized. No merge, deployment, hosted
  migration or retained-stack reset/import/switch. Branch automatic deployment remains disabled.
- **Next Recommended Action:** Execute and inspect candidate-specific isolated CI before enabling
  original intake or implementing human-reviewed SKU media assignment.

## 2026-09-28 - M4 CI Storage Guard Fixture Parity

- **Task:** Correct the SQL-only Storage deletion probe exposed by the first real isolated CI run.
- **Files Changed:** Embedded bootstrap, original-intake SQL suite, SQL report test, generated Goal
  report, M4 runbook and this log.
- **Data Changed / Visual Changes / SEO Impact:** None outside rollback-only synthetic fixtures.
  No production/runtime migration, media policy, original object, retained or hosted data changed.
- **Validation:** Candidate `f366ad16`, run `36359590258`, passed all quality checks but failed the
  SQL intake suite on Supabase's statement-level raw-delete guard. Read-only inspection confirms
  the guard. Three added assertions cover raw-delete denial and function-local setting restoration;
  existing managed-object RLS refusal remains required. Corrected candidate CI is pending.
- **Known Issues:** Real Auth/Storage/browser acceptance has not yet run. No overall CI pass or
  media approval, real 15AK completion, deployment or V1 completion is claimed.
- **Reusable Knowledge Added:** The M4 runbook records the difference between platform raw-SQL
  deletion protection and Storage API RLS, without weakening either boundary.
- **Next Recommended Action:** Rerun the corrected candidate in the same authorized isolated CI.

## 2026-09-28 - M4 Native Storage API Delete Controls

- **Task:** Replace the unsupported SQL service-parameter probe with native API acceptance.
- **Files Changed:** Original-intake SQL suite, embedded bootstrap comment, real-original browser
  helper, M4 runbook and this log.
- **Data Changed / Visual Changes / SEO Impact:** Synthetic disposable test objects only; no
  runtime policy, public data, retained stack, hosted environment or production setting changed.
- **Validation:** `9157f8d7` / run `36359940605` passed quality but rejected the SQL fixture's attempt
  to set a service-owned Storage parameter. That attempt is removed. SQL requires enabled raw-delete
  protection and retained rows; real API acceptance now has an ordinary-object deletion positive
  control alongside managed-original deletion refusal. No elevated parameter grant is introduced.
- **Known Issues:** Corrected native CI and real browser/Storage execution remain pending.
- **Reusable Knowledge Added:** M4 runbook supersedes the unsuccessful function-local probe and
  distinguishes platform SQL safeguards from API/RLS acceptance.
- **Next Recommended Action:** Complete the corrected isolated CI and retain exact terminal evidence.

## 2026-09-28 - M4 Native Type Parity Diagnostics

- **Task / Files Changed:** Add bounded schema-only mismatch diagnostics to
  `scripts/console/sync-database-types.ts`; record third-run evidence in the M4 runbook and this log.
- **Data Changed / Visual Changes / SEO Impact:** None. The type gate still fails on any mismatch.
- **Validation:** `9e871b35` / run `36360276167` passed quality, native SQL and independent SQL
  reporting; complete native CLI type parity failed near line 2458. Browser acceptance did not run.
- **Known Issues:** Exact native type difference is pending diagnostic output. Do not treat the
  embedded public-type check as complete native parity or adopt the retained stack for generation.
- **Reusable Knowledge Added:** M4 runbook records the narrower native proof and remaining gate.
- **Next Recommended Action:** Inspect exact schema-only difference, correct the generated contract
  and repeat authorized isolated CI without weakening its gate.

## 2026-09-28 - M4 Formatting-Independent Native Type Contract

- **Task / Files Changed:** Add TypeScript syntax-tree contract helper and regression tests; update native
  type checker, package/quality test command, M4 runbook and this log.
- **Data Changed / Visual Changes / SEO Impact:** None. Generated/runtime types and migrations are
  unchanged; comparison still covers the entire native output, including Constants and helpers.
- **Validation:** `f3172313` / run `36360625820` identifies identical `pi_can_upload_original` type
  tokens with single-line versus multiline formatting. The new gate normalizes syntax-tree layout;
  field/type/optional/nullability/schema/literal/constant additions or changes remain failures.
- **Known Issues:** Complete native parity and subsequent real browser acceptance await fresh CI.
- **Reusable Knowledge Added:** The M4 runbook records why formatted text equality was not a stable
  cross-generator type-contract check and the exact non-trivia comparison boundary.
- **Next Recommended Action:** Prove the full native contract and actual Storage workflow in CI.

## 2026-09-28 - M4 Bounded Browser Failure Evidence

- **Task / Files Changed:** Expose controlled nested browser checkpoints in
  `test-working-browser.ts`; update the M4 runbook and this log.
- **Data Changed / Visual Changes / SEO Impact:** None; only test diagnostics change.
- **Validation:** `59feb26f` / run `36378423576` passes all quality/native SQL/type/replay/M2 gates
  and reaches working browser acceptance, which fails without a nested checkpoint in CI logs.
  Diagnostics now distinguish owned-server startup and controlled test phases; raw errors, secrets
  and provider payloads remain excluded.
- **Known Issues:** Working browser/Storage end-to-end acceptance remains unproven.
- **Reusable Knowledge Added:** Exact narrower acceptance evidence is retained in the M4 runbook.
- **Next Recommended Action:** Locate the nested real-browser failure and finish isolated acceptance.

## 2026-09-28 - M4 Original Transport Checkpoints

- **Task / Files Changed:** Add bounded original form/HTTP/Storage/feedback checkpoints and numeric
  transport counters in working-browser tests; update M4 runbook and this log.
- **Data Changed / Visual Changes / SEO Impact:** None; runtime behavior and evidence gates unchanged.
- **Validation:** `671bf6ec` / run `36378936135` repeats the native gates and locates the failure at
  the first owner original-intake scenario after M3 edit/review and compatibility browser work.
- **Known Issues:** Exact intake sub-step remains to be observed; no real upload pass is claimed.
- **Reusable Knowledge Added:** M4 runbook retains the partial proof and explicit remaining boundary.
- **Next Recommended Action:** Identify and fix the original-intake failure using these exact checkpoints.

## 2026-09-28 - M4 Original Source Select Accessible Name

- **Task / Files Changed:** Correct Source type select naming in `OriginalIntake.tsx`; add exact
  source selection/payload coverage to `test-original-browser.mjs`; update M4 runbook and this log.
- **Components / Visual Changes:** Explicit select accessible name; no visible layout/text change.
- **Data Changed / SEO Impact:** None. Product data, Storage policies, public routes and RFQ unchanged.
- **Validation:** `57622a68` / run `36379601255` fails before uploads while filling the form. Local
  Edge reproduces exact Source type label count zero versus partial count one; other labels match.
  The failure has zero upload requests, page errors and external requests, not a Storage failure.
- **Known Issues:** Corrected original UI and fresh real Storage/browser CI must be rerun.
- **Reusable Knowledge Added:** M4 runbook records exact label ambiguity and strengthened source
  selection coverage without reducing the real acceptance scope.
- **Next Recommended Action:** Verify local source-selection regression and complete isolated CI.

## 2026-09-28 - M4 Clean Isolated CI Acceptance

- **Task:** Finish the authorized review/commit/push and native isolated acceptance of the M4
  compatibility, media/original intake, cookie correction and real acceptance batch.
- **Files Changed:** Acceptance evidence in `docs/operations/product-intelligence-console-milestone-4.md`,
  latest checkpoint in `docs/CODEX_GOAL.md`, and this append-only log. Implementation and scoped
  corrections are recorded in the preceding entries and committed through `c4d7b703`.
- **Components Changed / Visual Changes:** No further component or visual change in this evidence
  follow-up. The accepted batch includes private compatibility/media/original workbenches and the
  original-source select accessible-name correction.
- **Data Changed:** Synthetic disposable CI fixtures only. Original catalog/fact/compatibility/media
  rows are retained exactly; zero publication. No canonical or retained/hosted data change.
- **SEO Impact:** None; public routes, data, SEO and RFQ remain unchanged and regressions pass.
- **Validation:** `c4d7b703a41bef387e9428011d29df1bfb18948b` / run `36411029604` completed both jobs
  successfully at 10:45:31 UTC. Native 15-suite/630-assertion SQL, independent reporting, complete
  type parity, repeated source reconciliation, M2 Auth/RLS/pagination, lock contention and 24 real
  database-backed browser scenarios pass. Actual >10 MiB original upload/readback, immutable
  Storage controls, retry/revocation/logout and final source/two-object retention pass.
- **Known Issues:** Isolated submission is `PASS_WITH_WARNINGS`; release remains `BLOCKED`. Uploads
  are synthetic, private and unapproved. Human media mapping/review, supporting records, real 15AK
  verified preview/QA/publication, hosted rollout and full V1 remain incomplete.
- **Reusable Knowledge Added:** Exact native/provider acceptance and its limits are retained in
  the M4 runbook, linked by the existing dated CI-only authorization decision and Goal checkpoint.
- **Deployment:** Only the authorized branch/PR 130 was updated; verified open/unmerged, automatic
  Vercel deployment disabled, and zero GitHub deployment records for the accepted candidate SHA.
- **Next Recommended Action:** Complete immutable SKU media mapping and human rights/match review
  with owner-supplied evidence, preserving default-off flags and separate rollout/publication gates.

## 2026-10-04 - M4 Private Stored-Original Inspection

- **Task:** Complete and locally validate read-only stored-original inspection before human media
  review. Reconcile the replayed B1-B10 authorization with its already successful CI submission.
- **Files Changed:** New inspection domain/service/route, shared original-work helper, inspector
  component and focused test; original intake/upload, private client adapter and Console CSS;
  original UI/real-browser/HTTP/matcher/fixture tests, package/quality command; M4 runbook, Goal,
  media-inspection knowledge, dated decision and this log. Exact paths are listed in the runbook.
- **Components Changed / Visual Changes:** Private inline history inspector, image controls and
  pending-review/TIFF/error states. Public website visuals and original geometry are unchanged.
- **Data Changed / SEO Impact:** None. No original transformation, canonical/public asset change,
  data migration, mapping, approval, lifecycle promotion, public route or RFQ change.
- **Validation:** Eight mocked-SDK inspection groups, six byte groups, nine upload/history groups,
  five synthetic browser groups/twelve screenshots, TypeScript, zero-warning lint, fresh production
  build, compiled matcher, twenty-two scoped private HTTP probes and public SEO/image/link/snippet/
  performance regressions pass. Mobile/desktop inspection screenshots are reviewed. Scoped format,
  diff, 595-file secret scan and canonical Goal report pass; owned test servers are stopped.
- **Known Issues:** Full-session HTTP smoke receives 503 instead of 400 with unavailable local Auth;
  its assertion remains unchanged. New actual provider/browser acceptance is prepared, not run.
  B11 activation/release and full V1 remain blocked; rights/match and immutable mapping are open.
- **Reusable Knowledge Added:** `2026-10-04-console-m4-stored-original-inspection.md` and the media
  knowledge record preserve unchanged-byte inspection versus legal/exact-product human approval,
  caller-signal preservation and the distinction between local and real-provider evidence.
- **Deployment:** No new commit/push, merge, deployment or retained/hosted stack change. Read-only
  verification confirms baseline `c190456d` has green CI and PR 130 remains open/unmerged.
- **Next Recommended Action:** Authorize and execute B11 isolated CI on the exact existing branch;
  then complete immutable SKU media mapping and human review using real owner-supplied evidence.

## 2026-10-04 - M4 Immutable Media Mapping Draft Foundation

- **Task:** Prepare exact-SKU immutable mapping proposals/submission without changing effective
  images, approving rights/match or activating the workflow.
- **Files Changed:** New migration 16 and 92-assertion mapping database suite; generated public
  `database.types.ts`; migration validator, strict SQL-report test and embedded source runner;
  existing source TRUNCATE-refusal fixture; M4 runbook, Goal/generated inventory report, media
  knowledge, dated decision and this log. The runbook lists exact paths and contracts.
- **Components Changed / Visual Changes:** Private SQL tables/functions, invoker proposal view and
  open-proposal lifecycle guard only. No new UI or public visual change; original geometry retained.
- **Data Changed:** Synthetic in-memory fixtures only. All original product/fact/asset/mapping rows
  remain exact, with zero approval/publication. No retained/hosted or canonical registry change.
- **SEO Impact:** None. Public URLs, image paths, SEO, indexed content and RFQ remain unchanged.
- **Validation:** All 16 embedded SQL suites/722 assertions, complete official public type parity,
  two exact 17-table replays and four synthetic pending proposals using actual 15AK SKU identities
  pass. Migration/report/type contracts, focused domain/command/read/target guards, TypeScript,
  zero-warning lint, fresh production build and real Edge unavailable-provider smoke pass. Owned
  acceptance server stopped with its port released. Final repository hygiene is in the B12 runbook.
- **Known Issues:** Local foundation is not an effective mapping or human approval workflow.
  Readiness/dashboard/current-effective integration, human APPROVE/EDIT/REJECT, owner UI, native
  SQL/CLI types, real provider/concurrency acceptance, real 15AK evidence and full V1 remain open.
  Storage metadata digest is not actual-byte attestation. B11's separate HTTP prerequisite remains.
- **Reusable Knowledge Added:** `2026-10-04-console-m4-media-mapping-drafts.md` and media knowledge
  retain immutable exact-scope submission, unselected contradiction preservation, separate rights/
  match review and unchanged effective mappings. Source TRUNCATE test still requires guard refusal.
- **Deployment:** No commit/push, merge, deployment, active flag or retained/hosted schema operation.
  B1-B10 approval and the pending B11-only CI question are not extended to B12.
- **Next Recommended Action:** Implement explicit human rights/match review against inspected
  originals and exact submitted digests, then effective/readiness integration and owner controls.

## 2026-10-04 - M4 Exact-SKU Media Mapping Review Foundation

- **Task:** Implement private human media decisions and current/effective/readiness integration
  while preserving separate rights, exact-product, actual-byte and publication boundaries.
- **Files Changed:** New migration 17/109-assertion review suite; generated database types;
  migration validator/strict SQL report/embedded source runner; pristine target guard/unit/real
  runner preparation; Goal/generated inventory, M4 runbook, media knowledge, dated decision and log.
  Exact paths and evidence are retained in the B13 runbook section.
- **Components Changed / Visual Changes:** SQL review/current guards, immutable decision/event
  history, effective/private mapping and readiness projections. No new UI or public visual change.
- **Data Changed:** Synthetic in-memory decisions only. Four actual 15AK identities refuse
  reference-only approval; every original product/fact/asset/mapping row remains exact, with zero
  real-source decisions/approval/publication. No canonical or retained/hosted data was modified.
- **SEO Impact:** None; public URLs, image paths, indexed copy, schema and RFQ are unchanged.
- **Validation:** All 17 embedded suites/831 assertions, complete official public type parity,
  original column contract, two exact 17-table replays, negative controls and focused command/read/
  destination guards pass. Standalone typecheck, zero-warning lint, fresh production build and
  real Edge unavailable-provider smoke pass; owned server stopped and port released. Final hygiene
  and public-site regression evidence is retained in the B13 runbook.
- **Known Issues:** No HTTP/RPC mutation grant or owner UI. Human declaration is not machine-byte
  attestation; actual observation binding, native SQL/CLI types, real provider/race/browser workflow,
  governed public output, supporting records, real 15AK evidence and full V1 remain outstanding.
  Activation/release remains `BLOCKED`; previous green CI does not prove this new batch.
- **Reusable Knowledge Added:** `2026-10-04-console-m4-media-mapping-review.md` retains independent
  dimensions, exact pending snapshot, conflict-preserving correction, stale rejection, invalid
  current proof, unchanged global/public media and contract-preserving readiness integration.
- **Deployment:** No commit/push, merge, deployment, retained/hosted schema operation or active flag.
  B1-B10 approval and the pending B11-only question do not authorize this new batch.
- **Next Recommended Action:** Bind real stored-original observations to explicit human controls
  and connect exact-scope media commands/effective reads, then obtain fresh isolated acceptance.

## 2026-10-04 - M4 Observed Media Review Command Integration

- **Task:** Bind actual stored-original byte processing to exact authenticated application approval
  while retaining separate human rights/match evidence and private public-output restrictions.
- **Files Changed:** New migration 18/61-assertion suite, media domain contracts and server signer;
  original inspector/route, command parser/handler and disabled working flag; official database
  types; new command tests, inspector/SQL/source/pristine/header/browser tests, package/workflow;
  Goal/generated inventory, M4 runbook, media knowledge, dated observation decision and this log.
  The B14 runbook lists exact files, scopes and checks.
- **Components Changed / Visual Changes:** Typed source/proposal/submission/review commands,
  pending-mapping observation mode and independent database verifier/immutable receipt. No new UI,
  visual or public image change; original geometry retained.
- **Data Changed:** Synthetic in-memory fixtures and mocked transport only. All original rows and
  actual-SKU reference states retained, with zero real-source approval/observation/publication.
  No actual observer key, retained/hosted data or canonical registry was configured or changed.
- **SEO Impact:** None; public routes, canonicals, indexed content, public images and RFQ unchanged.
- **Validation:** All 18 embedded suites/892 assertions, official public type/source parity,
  Node/pgcrypto HMAC parity, 11 inspector and five media-command groups, original technical/
  compatibility/upload regressions and eight pristine-target groups pass. TypeScript, zero-warning
  lint, fresh production build and real unavailable-provider/default-off observation browser smoke
  pass; owned server stopped with port released. Final hygiene is retained in the B14 runbook.
- **Known Issues:** Actual native/Auth/PostgREST/Storage/race acceptance and usable reviewer UI
  remain outstanding. A signed byte observation is not human inspection, usage permission, exact
  product truth, public image eligibility or permanent Storage attestation. Supporting records,
  real 15AK evidence, verified preview/QA/publication and full V1 remain incomplete.
- **Reusable Knowledge Added:** `2026-10-04-console-m4-observed-media-commands.md` and media knowledge
  retain key/actor/adoption/candidate binding, expiry/nonce/replay, digest-only storage, separate
  historical/current evidence and mandatory explicit human review/activation gates.
- **Deployment:** No commit/push, merge/deployment, key provisioning, active setting or retained/
  hosted migration. The pending B11-B13 CI-only question is not extended to B14.
- **Next Recommended Action:** Build the exact-SKU mapping/reviewer workbench with unchanged
  original inspection and independent human rights/match controls, then fresh isolated acceptance.

## 2026-10-04 - M4 SKU Media Mapping And Human Review Workbench

- **Task:** Connect exact-SKU mapping and counted original/source/current/history reads to usable
  human source/proposal/submission/APPROVE/EDIT/REJECT controls, independently disabled by default.
- **Files Changed:** New protected media page, Console mapping reader, media-review domain helpers,
  workbench, fixture/read/browser tests; stored-original inspector, working navigation, six existing
  SKU pages/private CSS; package/workflow, production smoke/matcher; Goal/generated inventory, M4
  runbook, media knowledge, dated workbench decision and this log. Exact paths are in the B15 runbook.
- **Components Changed / Visual Changes:** Add `MediaMappingWorkbench`; extend private navigation
  and original inspector with current observation, explicit acknowledgements and expiry/recheck.
  Dense unframed source/current/proposal/history comparison, responsive forms and stable controls.
  No component removed, new dependency or public website visual change.
- **Data Changed:** Synthetic fixtures only; no canonical CSV, original raster geometry, technical
  truth, retained/hosted data, actual signing key, real reviewer approval or publication changed.
- **SEO Impact:** None; public URLs, canonicals, indexed copy, image projection, sitemap/schema/RFQ
  preserved. New private route remains authenticated, noindex/no-store and default-off.
- **Validation:** Seven read/domain groups, fourteen synthetic real-browser groups at six widths,
  old original UI, eleven inspector/five media/eight technical commands and compatibility reads
  pass. All eighteen embedded suites/892 assertions, official public types/source parity/HMAC,
  two exact source replays and real-SKU negative controls pass. Typecheck/lint, fresh build, actual
  no-provider private-route browser smoke, compiled middleware and public SEO/performance audits
  pass. Native Auth/Storage/DB/race acceptance is not claimed; final hygiene is in the B15 runbook.
- **Known Issues:** Activation/publication remains `BLOCKED` pending fresh native/provider/race
  acceptance and real 15AK image/rights/match evidence. Supporting records, governed public output,
  verified preview/QA/publication and full V1 remain unfinished. Bounded reads are not atomic;
  current validity, historical observation and human truth remain separate. Existing legacy-media
  evidence warnings remain unchanged, with zero new search-eligible images.
- **Reusable Knowledge Added:** Dated B15 workbench decision and media knowledge retain counted
  exact scope, omitted contradictions, same-head review drift, explicit human controls, transient
  browser observations, internal-only approvals and exact streaming-redirect security evidence.
- **Deployment:** No commit/push, merge/deployment, flags, keys or retained/hosted operations.
  Pending B11-B13-only CI authorization is not extended to B14/B15. No rule override applies.
- **Next Recommended Action:** Prepare and obtain fresh exact-batch disposable native/Auth/Storage/
  concurrency acceptance, then use owner-supplied exact 15AK evidence to advance the real pilot.
- **Final Hygiene (2026-10-05):** TypeScript/lint, scoped formatting and tracked whitespace pass;
  615 text files show no high-confidence secrets. Re-read the full objective, retained unchanged
  HEAD/data/approval boundaries and kept the full V1 goal active. No extra phase was activated.

## 2026-10-05 - M4 Disposable Media Acceptance Harness Preparation

- **Task:** Prepare the native disposable media source/mapping/inspection/human-review acceptance
  sequence and guarded ephemeral observer handling. Local preparation is complete; native execution
  and full M4/V1 are not claimed.
- **Files Changed:** New media acceptance helper, guard tests and database-backed browser helper;
  local acceptance query, browser server/guards, original/working browser and isolated runner;
  package/prepared quality workflow, Goal/generated report, M4 runbook, media knowledge, dated
  disposable acceptance decision and this append-only log. Exact paths are in the B16 runbook.
- **Components Changed / Visual Changes:** None. Reuse current private workbench and owned server;
  no public website change or dependency added.
- **Data Changed:** Synthetic test code only. No real provider key, schema migration, original
  geometry, canonical product fact, retained/hosted data, actual human approval or publication.
- **SEO Impact:** None; indexed output, URLs, canonicals, sitemap/schema, image governance and RFQ
  are preserved. New private runtime functionality remains independently default-off.
- **Validation:** Five provisioning/seven server/eight target guard groups; seven read/five media
  command/eleven inspector groups; 18 embedded suites/892 assertions, source/public-type/HMAC parity;
  migration/report/type contracts, TypeScript/lint and fresh real no-provider build/Edge smoke pass.
  Initial sandbox build hit Windows SWC path access denial; ordinary local permissions passed the
  unchanged harness and stopped its owned server. Final hygiene is in the B16 runbook.
- **Known Issues:** New native/CLI/Auth/PostgREST/Storage/race scenarios are prepared but NOT_RUN;
  activation/publication remains BLOCKED. Real 15AK exact imagery/rights/match, supporting records,
  public output governance, verified preview/QA/publication and all twelve V1 criteria are unfinished.
  Historical CI, synthetic declarations and provider-absent smoke do not prove those gates.
- **Reusable Knowledge Added:** Dated disposable acceptance decision and media knowledge retain
  pristine-before-key provisioning, stdin/runtime-only secret handling, exact-ID failure cleanup,
  immutable history, real contention evidence, fixture-count and zero-publication boundaries.
- **Deployment:** No commit/push, merge/deployment, flags, actual keys or retained/hosted operations.
  Old B1-B10 permission is fulfilled; pending B11-B13-only permission is not B14-B16 authority.
  No repository rule override applies.
- **Next Recommended Action:** Obtain fresh exact-batch CI-only authorization, execute prepared
  native media acceptance, then apply owner-supplied exact 15AK evidence in the governed workflow.
- **Final Hygiene / Approval:** Scoped formatting/whitespace, compiled middleware, public SEO/image/
  performance, company/Goal and 619-text-file secret checks pass. No observer configuration/key-table
  name in client chunks. The new pending exact B11-B16 CI-only question replaces the unanswered
  B11-B13-only question, without inferring a response. HEAD/public/deployment boundaries unchanged.

## 2026-10-05 - M4 B16 Sequential Media Rehearsal Review

- **Task:** Review the prepared native media workflow with actual domain parsing/signing/SQL in a
  rollback-only embedded rehearsal; correct its synthetic UTC-date fixture before native execution.
- **Files Changed:** New `scripts/console/sql-runtime/rehearse-media-workflow.mjs`; authority runner,
  media acceptance helper/guards, native media browser fixture and package command; Goal, M4 runbook,
  media knowledge, dated disposable acceptance decision and this append-only log.
- **Components Changed / Visual Changes:** None; no application, schema or dependency change.
- **Data Changed:** Only synthetic in-memory fixtures, all rolled back. No canonical fact/image,
  real evidence date, retained/hosted data, native signing key, human product approval or publication.
- **SEO Impact:** None; public URLs, metadata, output, image governance and RFQ unchanged.
- **Validation:** Actual six command forms, five revisions, exact counts/history, conflict/edit/reject,
  replay/refusal/revocation, scoped disable, private output and zero publication pass. Pristine counts
  and full-row 17-table parity hold after rollback. All 18 suites/892 pgTAP assertions, source/types/
  HMAC parity and real-15AK negative controls pass; six/seven/eight guards, command/read/inspector,
  migration/type/report, TypeScript and zero-warning lint pass. Final hygiene is in the B16 runbook.
- **Known Issues:** Simulated JWT/Storage metadata and sequential SQL do not prove native services,
  actual byte inspection or multi-connection races. Native acceptance remains NOT_RUN; activation/
  publication remains BLOCKED. Real 15AK evidence, public output, supporting records, preview/QA/
  publication and full V1 remain incomplete. The declared SQL assertion inventory is unchanged.
- **Reusable Knowledge Added:** B16 follow-up records exact full-row rollback parity, transaction
  ownership for shared key SQL and execution-UTC synthetic dates without changing factual policy.
- **Deployment:** None. No commit/push, merge, provider write, Docker reset or retained-stack startup.
  The existing exact B11-B16 CI-only authorization question remains pending; no rule override.
- **Next Recommended Action:** Obtain fresh exact-batch CI authority and execute the native workflow,
  then use owner-supplied exact 15AK evidence for the governed real-product pilot.

## 2026-10-05 - M4 OEM Reference Source Foundation

- **Task:** Start the remaining M4-C supporting-record workflow with immutable exact-SKU OEM/
  reference evidence intake; preserve original references, contradictory sources and review gates.
- **Files Changed:** Migration 19 and 80-assertion OEM suite; new embedded OEM rehearsal and authority
  runner; generated database types; migration/report/pristine guard contracts and fixtures; Goal/
  generated inventory, M4 runbook, dated OEM source decision, OEM knowledge and this append-only log.
- **Components Changed / Visual Changes:** None. One source table/private command boundary; no new
  UI, public mutation RPC, active configuration, dependency or public website change.
- **Data Changed:** Synthetic rollback-only/in-memory fixtures. Four actual 15AK identifiers retain
  all original facts; TEST-ONLY reference labels are not canonical OEM numbers. No original OEM,
  compatibility, media, commercial term, retained/hosted data or real verification state changed.
- **SEO Impact:** None; URLs, metadata, public projection, sitemap/schema and RFQ are preserved.
- **Validation:** 19 embedded suites/972 pgTAP assertions, official public types/source/HMAC parity,
  exact 17-table replays and all existing negative controls pass. New rehearsal covers four real
  15AK identities plus one created synthetic draft with exact scope, reference-only refusal,
  original-row retention, full rollback parity and zero confirmation/fitment/publication. Guards,
  strict report/type/migration contracts, TypeScript and zero-warning lint pass. Final build/hygiene
  evidence is retained in the C1 runbook.
- **Known Issues:** No OEM proposals/current revisions, human review or application workbench yet;
  packaging/documents and full M4 remain incomplete. Native/CLI/Auth/PostgREST/races, real product
  evidence, public output, preview/QA/publication and full V1 are unproven. Source eligibility is
  declared metadata, not actual document verification, confirmed OEM truth or compatibility.
- **Reusable Knowledge Added:** Dated C1 source decision and OEM knowledge retain exact labels,
  immutable provenance, reference-versus-fitment separation and the future review/activation gate.
- **Deployment:** No commit/push, merge/deployment, actual key or retained/hosted operation. The
  pending B11-B16 CI-only question is not expanded to this new batch. No repository rule override.
- **Next Recommended Action:** Implement exact OEM proposals, frozen human review and effective/
  current reads, then owner controls and the remaining packaging/document work within M4-C.
- **Final Hygiene:** Fresh build/real no-provider Edge smoke, compiled middleware, public SEO/links/
  image/snippet/performance and company evidence checks pass. Scoped formatting/whitespace and
  625-text-file secret scan pass; owned test server is stopped, HEAD/public/retained boundaries
  unchanged. No native-provider or human product confirmation claim is added.

## 2026-10-05 - M4 Frozen OEM Human Review

- **Task:** Implement exact OEM proposals, frozen human APPROVE/EDIT/REJECT, conflict-preserving
  history/current reads and readiness inside M4-C, preserving the original authority.
- **Files Changed:** Migration 20 and new 110-assertion OEM review suite; C1 TRUNCATE negative
  fixture for new FK dependencies; generated database types; migration/report/pristine contracts
  and fixtures; extended OEM rehearsal; Goal/generated report, M4 runbook, dated OEM review
  decision, OEM knowledge and this append-only log.
- **Components Changed / Visual Changes:** None. Five new private working tables/command/read
  boundary; no application mutation endpoint, owner UI, active setting, dependency or public change.
- **Data Changed:** Only synthetic in-memory/rollback fixtures. Original OEM/product/technical/
  compatibility/media/source rows preserved. No real reference, human product approval, retained/
  hosted data, commercial term, canonical image or publication changes.
- **SEO Impact:** None; public URLs, metadata, sitemap/schema, product/media output and RFQ preserved.
- **Validation:** 20 suites/1,082 pgTAP assertions, complete official public types, two exact 17-table
  imports, existing HMAC/media/real-15AK negative controls pass. Four real 15AK identities and one
  created synthetic draft receive five frozen TEST-ONLY reference proposals and explicit evidence
  refusal, zero approvals/currents/publication and exact full rollback parity. Old and extended
  pristine/provisioning/command/read/inspector guards, TypeScript and zero-warning lint pass. Fresh
  production build and actual owned no-provider Edge smoke pass; owned server stopped.
- **Known Issues:** Metadata/declarations do not inspect real OEM documents. Native CLI/Auth/
  PostgREST/concurrency, application workbench and packaging/documents remain open. Full M4/V1,
  real 15AK evidence, governed public output, verified preview/QA/publication remain incomplete.
- **Reusable Knowledge Added:** C2 decision and OEM knowledge retain exact lineage, frozen human
  status/evidence boundaries, conflict-preserving corrections, stale-current visibility, readiness
  and historical-versus-current role semantics without asserting compatibility or public approval.
- **Deployment:** None. The late September 28 CI approval is already fulfilled; neither it nor
  pending B11-B16 scope covers C1/C2. No commit/push, merge/deploy, active flag/key, retained/hosted
  operation or repository rule override.
- **Next Recommended Action:** Build OEM application contracts and usable human workbench, then
  separately authorized native acceptance and the remaining M4 packaging/document workflow.
- **Final Hygiene:** Scoped formatting/whitespace, compiled middleware, public SEO/link/image/
  snippet/performance and company evidence checks pass. All 628 repository text files pass the
  high-confidence secret scan; generated inventory is 20 suites/1,082 assertions. Public/retained/
  HEAD boundaries unchanged and all owned sessions stopped; native acceptance remains unrun.

## 2026-10-05 - M4 OEM Application Workbench

- **Task:** Complete the local OEM source/proposal/frozen review application and human workbench
  inside M4-C, retaining exact originals, evidence status and all V1 requirements.
- **Files Changed:** Migration 21 and 48-assertion SQL suite; generated public types; new OEM domain,
  read model, component and product route; shared parser/executor/config/navigation/CSS/error hook;
  seven command/seven read/fifteen browser test groups and synthetic fixture; production/HTTP smoke,
  migration/report/package/quality configuration; Goal/generated report, runbook, C3 decision,
  OEM knowledge and this append-only log.
- **Components Changed / Visual Changes:** New OEM workbench, source entry and current/proposal/
  history views; OEM product tab, restrained existing Console layout and responsive comparison.
  Explicit accessible labels, current-role actions, stale/unsaved/busy/failure/reload states.
- **Data Changed:** Synthetic in-memory/rollback/UI fixtures only. No real OEM confirmation,
  original/product/technical/compatibility/media/canonical/retained/hosted data or publication change.
- **SEO Impact:** None; private/noindex routes, public URLs/metadata/schema/sitemap/RFQ preserved.
- **Validation:** 21 embedded suites/1,130 assertions, complete official public types, HMAC/source
  parity/two exact 17-table imports/old media and five TEST-ONLY OEM negative controls pass. Fourteen
  OEM command/read groups and fifteen synthetic Edge browser groups across six inspected widths
  pass with zero errors/external requests. Full typecheck/lint, regression/target/observer/server
  guards, fresh production build/actual no-provider media+OEM smoke, compiled middleware and public
  SEO/links/images/snippets/performance/company evidence pass. Explicit absent-provider HTTP
  regression passes; default native form assertions remain strict. Owned test servers stopped.
- **Known Issues:** Native Auth/PostgREST/concurrency/persisted OEM acceptance is unrun. Metadata
  and synthetic acknowledgements do not inspect real documents. Packaging/documents, real 15AK
  evidence, governed verified preview/QA/publication and full M4/V1 remain incomplete. Historical
  Docker repair is accepted; engine absent on this read, with no new health/retention claim.
- **Reusable Knowledge Added:** C3 decision and OEM knowledge retain exact human/source/current/
  history/UI semantics, observed-read limits and independent application-flag versus SQL grants.
- **Deployment:** None. Existing September 28 scope is fulfilled at `c190456d`, reconfirmed green
  CI/open unmerged PR; neither it nor pending B11-B16-only scope covers C1-C3. No new commit/push,
  merge/deploy, feature activation/key, retained/hosted operation or repository rule override.
- **Next Recommended Action:** Prepare and validate native isolated OEM acceptance within M4;
  preserve real 15AK evidence requirements before governed verified preview/QA/publication.
- **Final Hygiene:** Formatting/whitespace and 639-file secret checks pass; generated inventory
  remains 21 suites/1,130 assertions and zero strict verified SKUs. HEAD/public/retained boundaries
  unchanged, all owned handles completed and no test listener remains. Full V1 stays active.

## 2026-10-05 - M4 Disposable OEM Acceptance Preparation

- **Task:** Prepare explicit native isolated OEM acceptance and independently rehearse its actual
  parser/public SQL workflow, preserving all original authority and default-off operation.
- **Files Changed:** New OEM acceptance fixtures/ledger, guard suite, native browser helper and
  sequential SQL rehearsal; local/server guards, integrated browser/native runner, authority runner,
  no-provider browser/HTTP checks; package/quality guard command; Goal/generated inventory, M4
  runbook, C4 decision, OEM knowledge and this append-only log.
- **Components Changed / Visual Changes:** None. Only test/harness/safety/records; no application
  UI, route, CSS, dependency, migration/type or active configuration change.
- **Data Changed:** Synthetic in-memory/rollback fixtures only. Five private TEST-ONLY revisions,
  explicit B/A declarations and exact retained-row/ledger checks; no real OEM truth, product/
  technical/compatibility/media/canonical/retained/hosted data or publication change.
- **SEO Impact:** None; public URLs, metadata/schema/sitemap/media and RFQ unchanged.
- **Validation:** 21 embedded suites/1,130 assertions, official public types, HMAC/two exact 17-table
  imports/old media and real-identity TEST-ONLY OEM controls pass. New sequential OEM source/
  proposal/submission/APPROVE/EDIT/REJECT/conflict/receipt/revocation workflow, exact five-revision
  ledger/retention and complete rollback pass. Eight target/nine server/four OEM guard groups,
  OEM command/read and media regressions, TypeScript/lint/migration/type/report/matcher checks pass.
  Independent production build, owned server startup, Edge launch and completed-build public
  SEO/80-page links/images/snippets/performance/company evidence pass.
- **Known Issues:** Full no-provider browser smoke did not pass: loopback Auth responds despite
  a free bind. HTTP absence checks now reject HTTP/policy/timeout/unknown responses before any
  server/browser/form/command; both actual entrypoint refusals pass, not acceptance. Native OEM
  Auth/PostgREST/forms/races remain NOT_RUN. Real 15AK evidence, packaging/documents, governed
  verified preview/QA/publication and full M4/V1 remain incomplete.
- **Reusable Knowledge Added:** C4 decision/OEM knowledge retain explicit disposable scope,
  independent ledger versus application permissions, late contradiction semantics, sequential
  rehearsal limits and the verified free-bind/HTTP-reachability distinction. No service identity
  or current Docker-health claim. No permission widened to fix a test.
- **Deployment:** None; no commit/push/merge/deploy, retained-stack operation, actual key, native
  migration, hosted write or repository rule override. Fresh B11-B16 plus C1-C4 CI-only question
  supersedes pending B11-B16-only scope; no answer/authority inferred.
- **Next Recommended Action:** Complete separately authorized native disposable OEM acceptance
  without touching retained data, then finish remaining M4 and obtain exact real 15AK evidence.
- **Final Hygiene:** All 21 scoped files pass formatting; whitespace/typecheck and 644-file secret
  checks pass. Final embedded rerun retains all 1,130 assertions and OEM workflow/rollback. Inventory
  stays 21 migrations/21 suites/43 structured/zero strict verified SKUs. HEAD/public unchanged, all
  owned sessions stopped and test ports released; reachable provider left untouched.

## 2026-10-05 - M4 Physical Packaging Source Foundation

- **Task:** Implement exact-SKU immutable physical packaging source intake without overwriting
  imported packaging, unknown quantities, commercial policy or human-review/publication authority.
- **Files Changed:** New migration 22, packaging SQL suite and rollback rehearsal; authority runner,
  migration/report validators, generated database types, pristine local/media guard fixtures and
  prepared native runner; D1 decision, packaging knowledge, Goal/generated inventory, M4 runbook
  and this append-only log.
- **Components Changed / Visual Changes:** No application component, route, CSS, dependency,
  default feature or public UI changed. One new forced-RLS source table and private functions.
- **Data Changed:** TEST-ONLY in-memory/rollback sources for four actual 15AK identities and one
  created synthetic DRAFT. All 43 original packaging/commercial rows and unknown count/unit/
  needs-confirmation states retain exact parity. No canonical/retained/hosted data, actual packaging
  fact, human approval, compatibility or publication change.
- **SEO Impact:** None; public URLs, metadata/schema/sitemap/media and RFQ unchanged.
- **Validation:** All 22 embedded suites/1,238 assertions, including 108 packaging refusals/role/
  receipt/identity/lineage/unknown/immutability checks; official public types, HMAC/two exact
  17-table imports and prior rehearsals pass. New five-source real-identity TEST-ONLY packaging
  rehearsal, full packaging/commercial retention and complete rollback pass. Eight local/six media/
  four OEM/nine server guards, type/report/migration/shadow/console-boundary checks, TypeScript,
  zero-warning lint and initial whitespace/secret scan pass.
- **Known Issues:** Packaging revisions, human APPROVE/EDIT/REJECT, current/history reads, owner
  workbench and native Auth/PostgREST/races remain unimplemented/unrun. Technical documents,
  actual 15AK evidence, governed verified preview/QA/publication and full M4/V1 remain incomplete.
  Prior provider-absence limitation is not retested or represented as resolved.
- **Reusable Knowledge Added:** D1 decision/packaging knowledge retain exact physical scope,
  explicit unknowns, original lineage and commercial-policy separation, source-metadata versus
  actual human evidence, rollback limits and the remaining usable-workflow contract.
- **Deployment:** None; no push/merge/deployment, Docker/provider operation, native migration,
  retained/hosted write, actual key, active flag or repository rule override. New D1 is outside
  the pending B11-B16 plus C1-C4 question; no approval expansion is inferred.
- **Next Recommended Action:** Finish immutable packaging proposals and exact human review,
  then the owner workbench/native gate, preserving real evidence collection for the 15AK pilot.
- **Final Regression:** Fresh production build passes with 95 pages; public SEO/80 HTML/two dynamic
  source links, image disclosures/snippets/performance pass with existing company-media warnings.
  OEM/media/original/compatibility command/read/byte tests and installed matcher pass. Final SQL
  rerun retains 1,238 assertions, generated type parity, all original packaging and exact rollback.
  All owned build/test handles completed; native packaging acceptance remains unrun.

## 2026-10-05 - M4 Frozen Packaging Human Review

- **Task:** Implement private immutable packaging proposals and exact human APPROVE/EDIT/REJECT,
  preserve original commercial authority, and expose missing/unresolved packaging as blockers.
- **Files Changed:** New migration 23 and packaging review SQL suite; generated database types,
  migration/report validators, local/media pristine guard fixtures, native final-retention checks,
  packaging rollback rehearsal and compatibility/workflow SQL prerequisite fixtures; D2 decision,
  packaging knowledge, Goal/generated inventory, M4 runbook and this append-only log.
- **Components Changed / Visual Changes:** Five forced-RLS history/current tables, private review
  functions, effective/readiness views, guarded Boolean read and packaging lifecycle trigger. No
  application component, UI, route, CSS, dependency, public mutation RPC or active flag changed.
- **Data Changed:** Synthetic in-memory/rollback proposals and simulated decisions only. Actual
  15AK-identity rehearsal retains reference-only status, refuses confirmation and leaves zero new
  decisions/current/publication. All 43 original packaging rows, MOQ/lead-time notes and 17-table
  source snapshots remain exact. No actual factory fact or canonical/retained/hosted data changed.
- **SEO Impact:** None; public URLs, metadata/schema/sitemap/media and RFQ remain unchanged.
- **Validation:** 23 embedded suites/1,332 assertions, including 94 packaging-review checks; full
  official public-type parity, HMAC, two source imports, prior rehearsals and five frozen packaging
  proposal/refusal/rollback controls pass. Eight local/six media guard groups, report/migration
  contracts, TypeScript and zero-warning lint pass. The initial compatibility fixture lacked the
  new packaging prerequisite; corrected synthetic governed setup passes without relaxing guards.
- **Known Issues:** Packaging application contracts, counted owner workbench and native Auth/
  PostgREST/concurrency/browser evidence remain incomplete. Technical documents, actual 15AK
  evidence and verified preview/QA/authorized publication remain required for full M4/V1.
- **Reusable Knowledge Added:** D2 decision and packaging knowledge retain historical-count
  conflict scope, conflict inheritance across rejection/editing, reference versus actual supply,
  missing-record readiness, original commercial separation and synthetic/native evidence limits.
- **Deployment:** None; no Docker/provider operation, native migration, retained/hosted write,
  actual key, active setting, commit/push/merge/deployment or rule override. The old fulfilled CI
  approval and pending B11-B16 plus C1-C4 question do not cover this new packaging batch.
- **Next Recommended Action:** Connect exact packaging commands and counted source/current/history
  reads to the owner workbench, then prove native isolated behavior and collect real 15AK evidence.
- **Final Regression:** Fresh production build completes 95 pages; public SEO, 80 HTML/two source
  link checks, 43 legacy image disclosures, snippet hygiene and performance pass. Formatting,
  whitespace and 652-file secret scan pass. Generated inventory is 23 migrations/23 suites/1,332
  assertions and 43 structured/zero strict verified SKUs; existing media evidence warnings remain.
  Public/canonical/deployment paths have no diff. All owned handles completed; no server started.

## 2026-10-06 - M4 Packaging Application Workbench

- **Task:** Connect physical-packaging source/proposal/human-review commands to a private SKU
  workbench, preserving original commercial authority and exact unknown quantities.
- **Files Changed:** Migration 24 and command SQL suite, source-grant regression, generated public
  types and migration/report contracts; packaging domain/read modules, shared parser/dispatcher/
  working flag, `PackagingWorkbench`, protected packaging route, product navigation/scoped CSS;
  fixture and command/read/browser tests, package/quality entries; D3 decision, packaging knowledge,
  Goal/generated inventory, M4 runbook and this append-only log.
- **Components Changed / Visual Changes:** Four narrow authenticated wrappers, two invoker views,
  default-off route and dense responsive current/proposal/source/history workbench. Explicit known-
  quantity toggle, stale/conflict states and human review controls; imported MOQ/lead time read-only.
  Approval evidence/status changes clear acknowledgements. No public visual or dependency change.
- **Data Changed:** Synthetic isolated tests only. All 43 original packaging/commercial records and
  exact 17-table source snapshots retained. No actual factory evidence, confirmed quantity, public
  product, original media, retained or hosted data changed; publication remains blocked.
- **SEO Impact:** None; public URLs, metadata, structured data, sitemap, imagery and RFQ unchanged.
- **Validation:** 24 embedded suites/1,384 assertions, complete official public-type parity, HMAC,
  exact imports and five packaging reference/refusal/rollback controls pass. Eight packaging
  command/nine read groups plus shared regressions pass. Thirteen synthetic Edge groups and six
  responsive screenshots pass without page errors/external requests. Readiness totals/drift are
  cross-checked; first-run obsolete D1 public-wrapper assertion corrected without widening grants.
- **Known Issues:** Native Auth/PostgREST/persistence/concurrency/owner acceptance is unrun. Real
  15AK packaging evidence, technical documents, verified preview/QA/authorized publication and full
  M4/V1 remain incomplete. Synthetic source declarations and browser clicks are not human evidence.
- **Reusable Knowledge Added:** D3 decision and packaging knowledge document exact physical versus
  commercial scope, human acknowledgement reset, counted-read limits, UI flag versus database
  authority, retained original history and synthetic/native evidence boundaries.
- **Deployment:** None; no Docker/provider operation, native migration, retained/hosted write, real
  key, active setting, commit/push/merge/deployment or rule override. D1-D3 are outside the pending
  B11-B16 plus C1-C4 approval scope; prior fulfilled CI approval is not expanded.
- **Next Recommended Action:** Prepare explicit disposable native packaging acceptance, then use
  exact real 15AK packaging records for authorized human review and the full verified pilot.
- **Final Regression:** Final 95-page production build, TypeScript, zero-warning lint, public SEO,
  80 HTML/two source links, 43 legacy-image disclosures, snippets and performance budgets pass.
  Seventeen packaging command/read groups pass in the normal CI runtime. Scoped formatting,
  whitespace and 663-file secret scan pass. Public/canonical/deployment paths remain unchanged.
  All test/build sessions completed; a separate sanitized synthetic-only loopback preview is
  intentionally available on port 3901. Normal desktop/mobile screenshots were also inspected.
  Preview actions cannot persist business data; no native or real-owner acceptance is claimed.

## 2026-10-06 - M4 Disposable Packaging Acceptance Preparation

- **Task:** Prepare the real-service packaging gate with explicit unknown/count correction history,
  actual role/form/RPC and observed-race tests, while preserving all retained data and commercial terms.
- **Files Changed:** New packaging acceptance fixtures/ledger, guard tests, native browser script and
  rollback rehearsal; isolated/browser runners, server/invocation guards, OEM refresh-wait correction,
  embedded authority entry, package/quality guard entries, D4 decision/knowledge, Goal and M4 runbook.
- **Components Changed / Visual Changes:** Test infrastructure only. No runtime UI, route, database
  schema/permission, public visual or dependency change. Native scripts now await exact refreshed
  revision/state instead of the wrong full-document-load event on packaging/OEM pages.
- **Data Changed:** Synthetic in-memory data fully rolled back. Five-source/five-revision/six-link/
  four-decision packaging ledger verified; unknown counts remain unknown, historical conflicts survive
  count changes and zero public eligibility/publication. All 43 original packaging/commercial rows
  and source snapshots unchanged; no native, retained or hosted data written.
- **SEO Impact:** None; public URLs, metadata/schema/sitemap, product imagery and RFQ unchanged.
- **Validation:** All 24 embedded suites/1,384 assertions, official public types, HMAC, two imports,
  new complete packaging workflow and prior rollback controls pass. Sixty-seven guard/command/read/
  contract tests, TypeScript, zero-warning lint and fresh 95-page production build pass.
- **Known Issues:** Native Auth/PostgREST/persistence/races and actual owner/source verification remain
  unrun. Existing provider-absence limitation not retested. Technical documents, real 15AK evidence,
  verified preview/QA/authorized publication and full M4/V1 remain incomplete.
- **Reusable Knowledge Added:** D4 decision/packaging knowledge document explicit disposable opt-in,
  unknown/changed-count evidence, independent ledger/retention checks, observed versus sequential
  races, refreshed-page waiting and the remaining authorization/native evidence gate.
- **Deployment:** None; no Docker/provider operation, native migration, retained/hosted write, key,
  active setting, push/merge/deploy or rule override. New B11-B16 plus C1-C4 plus D1-D4 CI-only question
  replaces the unanswered earlier scope; no owner answer or permission is inferred.
- **Next Recommended Action:** Obtain exact-batch authorization and run clean disposable native
  media/OEM/packaging CI, retaining the real 15AK evidence and complete V1 workflow requirements.

## 2026-10-07 - Authorized Combined M4 CI Submission Preparation

- **Task:** Review the owner-authorized B11-B16, C1-C4 and D1-D4 batch and explicitly enable OEM and
  packaging acceptance in disposable GitHub CI on the approved repository and branch only.
- **Files Changed:** `.github/workflows/quality.yml`, OEM/packaging acceptance guards, dated combined
  authorization decision, Goal checkpoint, M4 runbook and this append-only log, alongside the
  reviewed media/OEM/packaging files documented in their earlier implementation records.
- **Components Changed / Visual Changes:** CI invocation and guard expectations only in this step;
  no further application visual changes. Earlier workbenches and nine prepared migrations are
  included in the submitted scope, with ordinary runtime feature defaults unchanged.
- **Data Changed:** None outside synthetic local tests. No real product confirmation, original
  media, commercial policy, public/canonical source or retained/hosted data change.
- **SEO Impact:** None; public routes, metadata/schema/sitemap, imagery and RFQ are unchanged.
- **Validation:** Fresh 29 Console foundation commands, TypeScript, zero-warning lint, scoped
  formatting, whitespace and 669-file secret scan pass. Candidate native CI remains pending;
  prior PR green checks are not reused as proof for this batch.
- **Known Issues:** Full native combined acceptance is unproven until CI passes. Real 15AK evidence,
  technical documents, verified preview/QA/authorized publication and full M4/V1 remain incomplete.
- **Reusable Knowledge Added:** Dated exact-scope authorization and default-off versus explicit
  disposable opt-in boundary, linked from the Goal and runbook without rewriting older history.
- **Deployment:** Not authorized or performed. PR #130 verified OPEN on the exact branch; Vercel
  branch deployment disable preserved. No merge, hosted/retained-local change or rule override.
- **Next Recommended Action:** Commit/push the reviewed batch and verify actual native isolated CI
  before continuing the real 15AK evidence and full verified publishing workflow.
- **Final Local Regression:** Fresh 24 SQL suites / 1,384 assertions, public type/HMAC parity, two
  exact imports and media/OEM/packaging rollback rehearsals pass. Public SEO, links, 43 legacy-image
  disclosures, snippets and performance budgets pass. These are not native provider acceptance.

## 2026-10-07 - Combined CI Original-Inspection Diagnostic

- **Task:** Locate the original-inspection assertion that stopped the first authorized native run.
- **Files Changed:** `test-original-working-browser.ts`, `test-working-browser.ts`, M4 runbook and
  this log. Added static checkpoint names and allowlisted test-script line locations only.
- **Data Changed / Visual Changes / SEO Impact:** None. No runtime, permission or data-gate change.
- **Validation:** Candidate `186baca3` / run `37568904066` passed quality and the native SQL/import/
  Auth preparation steps, but failed original inspection before media/OEM/packaging browser phases.
  Two uploads responded successfully; no page errors or external requests were reported.
- **Known Issues:** The exact failed assertion and combined native gate remain unproven. Diagnostic
  output intentionally omits assertion values, raw responses, credentials and cookies.
- **Reusable Knowledge Added:** M4 runbook preserves exact failed candidate/run and evidence limits.
- **Deployment:** No merge/deployment or retained/hosted change; fixes/reruns stay in the authorized
  combined batch on the same branch. No repository rule override or reduced assertion.
- **Next Recommended Action:** Rerun the instrumented native gate and repair the evidenced defect.

## 2026-10-07 - Native Binary Inspection Evidence Repair

- **Task:** Strengthen native browser byte evidence after diagnostic CI isolated a browser response
  comparison failure, while direct HTTP and Storage bytes remained exact.
- **Files Changed:** Working-browser parent, original/media browser tests, M4 runbook and this log.
- **Components Changed:** Retain and forward unchanged real inspection responses; compare the
  upstream bytes and the rendered private Blob bytes. Original download fidelity remains required.
- **Data Changed / Visual Changes / SEO Impact:** None; no runtime, SQL, grant or public data change.
- **Validation:** Run `37569568378` on `3e4488f5` isolated the failing line after quality/native
  preparation passed. Standalone synthetic loopback Edge transport passed three modes, but did not
  reproduce Linux CI. TypeScript and focused lint pass for the revised harness.
- **Known Issues:** Full native acceptance remains pending; no claim that local transport explains
  the Linux failure. No response is mocked or assertion bypassed; actual browser consumption and
  original downloads still must match byte for byte.
- **Reusable Knowledge Added:** Runbook distinguishes response-inspection evidence from consumed
  bytes and records both failed candidates without claiming media/OEM/packaging completion.
- **Deployment:** None; only the existing combined CI authorization and exact branch apply.
- **Next Recommended Action:** Run the full native sequence on the repaired harness and verify its
  exact ledgers, byte retention, rights/conflict review and revoked-access checks.

## 2026-10-07 - CSP-Compatible Browser Byte Verification

- **Task:** Correct the new browser byte probe to respect the unchanged production CSP.
- **Files Changed:** Original/media native-browser tests and their M4 runbook/log evidence.
- **Data Changed / Visual Changes / SEO Impact:** None. CSP and all runtime behavior are unchanged.
- **Validation:** Pure synthetic loopback control reproduced `fetch(blob:)` refusal under
  `connect-src 'self'`. Native Blob downloads then matched the original in all three transport
  modes. The pass-through case returned an empty diagnostic `Response.body()` despite identical
  125-byte upstream, consumed Blob and browser download. TypeScript and focused lint pass.
- **Known Issues:** The intermediate `a4055b77` CI candidate is superseded; complete native combined
  acceptance still requires the new candidate. Browser download checks replace only the incompatible
  probe, not upstream byte equality or actual image decode and download fidelity.
- **Reusable Knowledge Added:** Runbook records this direct distinction between browser diagnostic
  response retrieval and the bytes users actually view/download, without weakening CSP.
- **Deployment:** None; same authorized branch and disposable-CI scope only.
- **Next Recommended Action:** Verify the complete corrected native run and original-data retention.

## 2026-10-07 - Scoped Native Media Reload Confirmation

- **Task:** Handle the existing unsaved-navigation confirmation in synthetic native media tests.
- **Files Changed:** Media native-browser harness, M4 runbook and this append-only log.
- **Components Changed:** Test-only dialog handling accepts the exact owner reload confirmation
  only during an explicit evidence reload; unknown dialogs are dismissed and fail acceptance.
- **Data Changed / Visual Changes / SEO Impact:** None; application safeguards remain unchanged.
- **Validation:** Candidate `4e250c2d` / run `37615695868` passed quality, native preparation and
  original-browser checks before the media handler rejected the legitimate `confirm` dialog.
  Revised acceptance requires two exercised reload confirmations and no unhandled dialog errors.
- **Known Issues:** Combined native acceptance remains pending; OEM and packaging have not yet run.
- **Reusable Knowledge Added:** Runbook records the exact failed candidate and distinguishes a
  synthetic navigation response from an approval of product evidence.
- **Deployment:** None; same authorized branch and disposable CI only, no retained/hosted writes.
- **Next Recommended Action:** Run the corrected full native gate, preserving every evidence check.

## 2026-10-08 - Native OEM Post-Approval Diagnostic

- **Task:** Distinguish a persisted-history failure from a rendered-refresh failure after native OEM approval.
- **Files Changed:** OEM native-browser harness, M4 runbook and this append-only log.
- **Components Changed:** Test checks acting-participant history and emits only review-state enums,
  revisions and element counts on timeout. It does not reload or bypass the expected refresh.
- **Data Changed / Visual Changes / SEO Impact:** None; runtime and all evidence gates are unchanged.
- **Validation:** Run `37617278658` at `7fa5060e` passed quality and media, then timed out after a
  successful OEM approval response. No page errors or external requests were reported.
- **Known Issues:** The rendered OEM state remains unproven; packaging and final retention await CI.
- **Reusable Knowledge Added:** Runbook preserves this narrower checkpoint and evidence limits.
- **Deployment:** None; exact previously authorized repository, branch and disposable CI only.
- **Next Recommended Action:** Identify and fix the evidenced refresh/read defect, then run the complete gate.

## 2026-10-08 - OEM And Packaging Fresh Document Navigation

- **Task:** Repair the native stale-state defect demonstrated by diagnostic CI `37697460689`.
- **Files Changed:** OEM/packaging workbenches and synthetic browser tests, dated navigation decision,
  M4 runbook and this append-only log.
- **Components Changed:** Successful commands and record selection use full document requests,
  preserving failure inputs, retry identity, unsaved-change confirmation and source-entry refresh.
- **Data Changed / Visual Changes / SEO Impact:** None; no SQL, role, canonical/public route or claim change.
- **Validation:** Diagnostic CI showed persisted revision 1 pending while the page stayed proposed.
  New synthetic tests require real document requests; TypeScript, focused lint and 31 domain/read
  tests pass. Complete native combined acceptance is still pending.
- **Known Issues:** Native OEM/packaging and final cross-module retention/revocation remain unproven.
- **Reusable Knowledge Added:** Dated decision restores the M2 document-navigation boundary for
  these transitions and explicitly supersedes only the historical D4 refresh description.
- **Deployment:** None; same approved branch/isolated CI only. No retained or hosted data changes.
- **Next Recommended Action:** Verify complete native review, contention and retention before closing this batch.
- **Local Browser Result:** 15 OEM and 14 packaging groups pass, each at six widths with actual
  document-request assertions and no page errors/external requests. Representative screenshots,
  formatting, whitespace and 670-file secret scan pass; no dependency install/change occurred.

## 2026-10-08 - Combined Media OEM Packaging Native CI Accepted

- **Task:** Complete the authorized B11-B16/C1-C4/D1-D4 submission and real disposable acceptance.
- **Files Changed:** Goal checkpoint, M4 runbook, combined authorization/navigation decisions and
  this append-only log. Earlier entries retain all implementation and test-repair file details.
- **Components Changed:** Governed private media/OEM/packaging workbenches and native acceptance
  are now verified together; runtime stale OEM/packaging navigation was repaired in `74031362`.
- **Data Changed:** Only synthetic disposable CI records. Exact imported data, originals and all
  43 packaging/commercial rows retained; no real confirmation or public/canonical data change.
- **Visual Changes / SEO Impact:** No public visual, URL, metadata or RFQ change; private responsive
  workbench layouts remain intact. No claim of live deployment, indexing or mailbox delivery.
- **Validation:** `7403136272fa06c011e0c49a6af7904948279efa`, run `37698778273`: both jobs PASS;
  24 native SQL suites / 1,384 assertions, 47 native browser scenarios, explicit OEM/packaging
  acceptance, observed races, exact ledgers, byte/source/commercial retention and zero publication.
  Local OEM 15 / packaging 14 browser groups pass at six widths; full quality/build/SEO gates pass.
- **Known Issues:** Scoped submission is PASS_WITH_WARNINGS, not M4/V1 or real-product release.
  Technical documents, exact 15AK evidence and verified preview/QA/authorized publishing remain open.
- **Reusable Knowledge Added:** Exact accepted candidate/run, scoped gate and navigation decision,
  with prior failures preserved and synthetic versus real-evidence limits explicit.
- **Deployment:** PR #130 OPEN on approved branch; no merge/deploy, hosted or retained-local write,
  Docker change or rule override. Normal feature defaults and deployment disable remain unchanged.
- **Next Recommended Action:** Finish technical-document intake/review and collect real 15AK
  evidence before completing verified preview and publication controls.
- **Goal Evidence:** Company-evidence checks pass; Goal-report regeneration has no diff and retains
  43 structured products / zero strict verified SKUs, with existing media-rights/representative-image
  warnings unchanged. No synthetic CI approval is counted as a verified real SKU.

## 2026-10-08 - Final-Head Page Error Revalidation

- **Task:** Diagnose three intermittent browser page errors on the documentation-only final head.
- **Files Changed:** Native browser diagnostics, Goal checkpoint, M4 runbook and this log.
- **Components Changed:** Bounded test-only error classification; no raw private messages or skipped assertions.
- **Data Changed / Visual Changes / SEO Impact:** None.
- **Validation:** `16b4c06e` / run `37699781923` passed quality/native SQL and completed all 47 browser
  scenarios, then failed pageErrors=3 (expected zero). Runtime is identical to earlier green `74031362`.
- **Known Issues:** Current submission closure is pending; the old green candidate does not prove
  the latest head. Full parent retention completion must be revalidated after resolving page errors.
- **Reusable Knowledge Added:** Exact failed final head and scoped diagnostic/privacy boundary.
- **Deployment:** None; same authorized CI scope, no merge, hosted or retained-local operations.
- **Next Recommended Action:** Classify and fix page errors, preserving the strict zero-error gate.

## 2026-10-08 - Instrumented CI Revalidation With Stability Warning

- **Task:** Verify the diagnostic candidate without treating non-reproduction as a root-cause fix.
- **Files Changed:** Goal checkpoint, M4 runbook and this append-only log.
- **Components Changed / Data Changed / Visual Changes / SEO Impact:** None in this record.
- **Validation:** `fb22f8aa`, run `37726932305` attempts 1 and 2 pass: quality, 24 SQL suites /
  1,384 assertions, 47 native browser scenarios, zero page errors/external requests and complete
  final media/OEM/packaging ledgers, original/commercial retention and zero publication.
- **Known Issues:** Earlier `16b4c06e` pageErrors=3 remains unexplained and unresolved. Two bounded
  instrumented attempts did not reproduce it. CI submission is PASS_WITH_WARNINGS, not a claim
  of complete runtime stability, M4/V1 completion or release approval.
- **Reusable Knowledge Added:** Exact diagnostic attempts and the distinction between passing
  present checks and proving the historical intermittent fault fixed.
- **Deployment:** No merge/deploy or retained/hosted operations; all original approval limits apply.
- **Next Recommended Action:** Keep the diagnostic and investigate recurrence before release;
  advance technical-document review and real 15AK evidence in the next authorized development batch.

## 2026-10-08 - Reproduced Hydration Failure And Narrowed Diagnostics

- **Task:** Classify the recurring final-page gate failure instead of treating earlier green runs as repair.
- **Files Changed:** Native working/packaging browser harnesses, Goal checkpoint, M4 runbook and this log.
- **Components Changed:** Test-only fixed role/route/viewport labels, per-action checkpoints and bounded
  hydration/stream-error signatures. Runtime assertions and private logging boundaries remain intact.
- **Data Changed / Visual Changes / SEO Impact:** None.
- **Validation:** `90e18693` / run `37728451960` passes quality, completes 47 native browser scenarios,
  then fails with React 418 and TypeError at packaging history/responsive views; zero external requests.
- **Known Issues:** Current closure BLOCKED pending runtime diagnosis/repair. No causal component is
  established yet. Production synthetic probes do not replace native acceptance or prove stability.
- **Reusable Knowledge Added:** Exact recurrence, evidence limits and privacy-preserving diagnostic scope.
- **Deployment:** None. Same authorized branch and disposable CI only; no retained/hosted data operations.
- **Next Recommended Action:** Reproduce and repair hydration failure, then rerun all native gates.

## 2026-10-09 - Cross-Page Hydration Claim Diagnosis

- **Task:** Narrow a recurrent HTML hydration failure without changing runtime behavior or data.
- **Files Changed:** Native browser harness, temporary hydration probe, Goal, M4 runbook and this log.
- **Components Changed:** Test-only DOM-tag/count/readyState diagnostic at the already-failing React
  claim, exact history route/checkpoints and 24 bounded extra read-only document loads.
- **Data Changed / Visual Changes / SEO Impact:** None.
- **Validation:** `83a53697` / run `37769648625` passes quality and 47 scenario bodies, then fails
  pageErrors=1. Owner 360px product history reports React 418/HTML before packaging starts.
  Local synthetic negative control confirms expected H1 / actual H2 capture and retained pageerror.
- **Known Issues:** Runtime cause unproven; current candidate closure remains BLOCKED. Synthetic
  async-layout probes have not reproduced the original issue and are not native acceptance evidence.
- **Reusable Knowledge Added:** Cross-page recurrence and a strictly bounded diagnostic boundary.
- **Deployment:** None; authorized branch/disposable CI only, no hosted or retained-local operations.
- **Next Recommended Action:** Identify the mismatching DOM boundary, repair it and verify the native gate.

## 2026-10-09 - Remove Debugger Timing From Hydration Diagnosis

- **Task:** Replace a non-reproducing debugger experiment with bounded error-point-only observation.
- **Files Changed:** Hydration probe, native browser harness, Goal, M4 runbook and this log.
- **Components Changed:** Test-only generated asset logger at the already-failing React claim,
  exact byte restoration and 120 read-only history document loads. No production source changes.
- **Data Changed / Visual Changes / SEO Impact:** None.
- **Validation:** `558b82f3` / run `37858262736` passes both jobs, 48 browser scenarios and full
  terminal retention with zero errors. The fault did not recur. New synthetic H1/H2 negative control
  passes without a debugger and retains the original React error; generated bytes are restored.
- **Known Issues:** Intermittent hydration remains unresolved. Debugger-enabled success is not
  uninstrumented lifecycle/stability acceptance. New logger is diagnostic-only, not a runtime fix.
- **Reusable Knowledge Added:** Precise experiment outcome and exclusion of debugger timing from the next probe.
- **Deployment:** None; same authorized CI-only branch, no hosted or retained-local data changes.
- **Next Recommended Action:** Capture the failing node without a debugger, then repair and run uninstrumented acceptance.

## 2026-10-10 - Captured Streaming Hydration Failure

- **Task:** Preserve the first real throw-site evidence and distinguish renderer entry from completion.
- **Files Changed:** `scripts/console/hydration-probe.ts`, Goal checkpoint, M4 runbook and this log.
- **Components Changed:** Test-only fixed region, boundary-marker and bounded sibling/fiber categories.
  No application component or renderer behavior changed; exact generated bytes are restored.
- **Data Changed / Visual Changes / SEO Impact:** None.
- **Validation:** `37be0f0a` / run `38001300601` passes quality and completes 48 scenario bodies;
  final browser closure fails with React 418/HTML and `$RS` null-parent error on history load 8 at
  1440px. Captured DIV/comment mismatch occurs while loading, with two templates still present.
  Extended diagnostic passes focused lint, full typecheck, formatting, fixed-marker/region checks,
  private-value and unknown/prototype-marker exclusion, and exact generated-byte restoration.
- **Known Issues:** Exact renderer mechanism and runtime repair remain unproven; release gate BLOCKED.
  No technical documents, real 15AK evidence, preview or publication completion is implied.
- **Reusable Knowledge Added:** M4 operations evidence now records the streaming failure shape and
  distinguishes the related upstream report from a proven common cause. No governance rule changed.
- **Deployment:** None; same owner-authorized branch and disposable CI only, no hosted/retained writes.
- **Next Recommended Action:** Identify the unconsumed stream boundary, repair and run uninstrumented acceptance.

## 2026-10-10 - Isolate Lazy Console Children From Host Hydration Replay

- **Task:** Repair the reproduced Console hydration-replay failure without changing the renderer.
- **Files Changed:** Console layout, native browser runner, removed hydration-probe helper, dated
  replay-boundary decision, Goal, M4 runbook and this log.
- **Components Changed:** One keyed Fragment around Console session/content children; no new DOM.
  Native regression now verifies 120 delayed real error-module requests; renderer instrumentation removed.
- **Data Changed / Visual Changes / SEO Impact:** None. Auth, loading, routes, RFQ and data gates unchanged.
- **Validation:** `d732744e` / run `38023797228` captures reset-host/empty-child/comment-cursor failure
  on media. Synthetic delayed-module baseline produces 28 page errors / 120 loads; repaired case
  passes 120, then passes another 120 with uninstrumented bytes and exact delayed-request count.
  Focused lint, full typecheck, Console boundary checks and ten server-isolation guards pass.
- **Known Issues:** Full native candidate acceptance remains pending; no release/M4/V1 completion claim.
  The real 15AK evidence, technical-document, preview and publication gates remain incomplete.
- **Reusable Knowledge Added:** `2026-10-10-console-hydration-replay-boundary.md` records mechanism,
  upstream fix, bounded workaround, before/after evidence and explicit reversal requirements.
- **Deployment:** None; same approved branch and disposable CI only, no hosted/retained operations.
- **Next Recommended Action:** Verify the complete uninstrumented native regression and retained ledgers.

## 2026-10-10 - Accept The Uninstrumented Hydration Repair In Isolated CI

- **Task:** Close the authorized media/OEM/packaging CI repair with exact candidate evidence.
- **Files Changed:** Goal, M4 runbook, hydration-replay decision and this log; evidence-only follow-up.
- **Components Changed / Data Changed / Visual Changes / SEO Impact:** None in this follow-up.
- **Validation:** `3fffe5f9` / run `38024660872` passes both jobs: full quality/build/SEO/RFQ gates,
  24 SQL suites / 1,384 assertions, 48 native browser scenarios, 120 counted delayed modules with
  strict zero errors, and final native Auth/Storage/media/OEM/packaging ledgers and retention.
- **Known Issues:** Isolated-batch result PASS_WITH_WARNINGS. Hydration replay is repaired for this
  candidate/tested matrix; technical documents, real 15AK evidence, preview/publication and full V1
  remain incomplete. Synthetic results are not real-product verification or live-release evidence.
- **Reusable Knowledge Added:** Exact uninstrumented native acceptance and bounded reversal criteria
  retained in the replay-boundary decision; historical failures preserved.
- **Deployment:** None. No merge, hosted/retained-local operation or product publication.
- **Next Recommended Action:** Develop governed technical-document review toward the real 15AK pilot.

## 2026-10-11 - Prepare Private Exact-SKU Technical Document References

- **Task:** M4-E1 immutable reference intake and version provenance, without file or approval claims.
- **Files Changed:** Migration 25 and its SQL suite; generated database types; embedded document
  rehearsal and authority runner; migration validator; local acceptance baseline/tests and final
  non-interference check; Goal, generated goal report, M4 runbook, dated document decision and this log.
- **Components Changed:** Private SQL intake/matching/immutability functions and reference binding
  ledger. Existing document/link table shapes retained; no application command, route or UI added.
- **Data Changed:** No canonical/retained/hosted data. Synthetic in-memory references roll back.
  All actual technical values, compatibility, rights, identities and publication states are unchanged.
- **Visual Changes / SEO Impact:** None; public URLs, metadata, RFQ and website authority unchanged.
- **Validation:** 25 embedded SQL suites / 1,463 assertions (79 new); official public type generator;
  two exact shadow replays; ten synthetic reference versions across four 15AK identities plus a new
  draft; exact original/audit/receipt rollback; eight acceptance guards; migration/boundary checks,
  typecheck, source lint, 95-page production build, performance and secret scan pass. Plain directory
  lint encountered ignored diagnostic artifacts; source lint explicitly excludes only `.tmp`.
  Build required approved local execution after sandbox Windows path denial. Full details in M4.
- **Known Issues:** Local preparation PASS_WITH_WARNINGS only. No real documents or native acceptance;
  file inspection, human review, Technical Library UI, verified preview/publication and real 15AK
  remain incomplete. No metadata declaration becomes a confirmed fact or a file-byte attestation.
- **Reusable Knowledge Added:** `2026-10-11-console-m4-document-reference-intake.md` records reference
  versus file evidence, explicit unknown dates/versions, exact scope and forward-only retention.
- **Deployment:** None. Uncommitted local batch; no push, merge, database activation or rule override.
- **Next Recommended Action:** Implement private document-file intake and inspection before human
  document association review and the usable Technical Library workbench.

## 2026-10-11 - Prepare Immutable Private PDF Original Intake

- **Task:** M4-E2 document upload ledgers, managed Storage policy and bounded unchanged-byte parsing.
- **Files Changed:** Migration 26 and SQL suite; generated types; document file/parser modules and
  byte tests; package/lockfile and quality test command; migration validator; acceptance baseline,
  guards and zero-document final check; document rehearsal; Goal/report, M4 runbook, decision and log.
- **Components Changed:** Private begin/complete commands, read-only RLS predicate, immutable upload
  ledgers and server-only child-process PDF validator. No upload endpoint, UI or public route yet.
- **Data Changed:** Synthetic memory-only fixtures. E1 reference history and all real product,
  technical, compatibility, media, commercial and publication records are unchanged.
- **Visual Changes / SEO Impact:** None. Public source authority and RFQ remain unchanged.
- **Validation:** 26 embedded SQL suites / 1,532 assertions (69 new); exact public types and shadow
  replays; five metadata-only document attachments across four 15AK identities plus a draft with
  full original/audit/receipt/Storage rollback; six actual PDF groups and six raster regressions;
  migration/acceptance guards, source lint, typecheck, 95-page build, performance and secrets pass.
  Five new dependency versions have no entries in the dated npm advisory lookup; no existing
  dependency version changed. This is not a general absence-of-vulnerabilities claim.
- **Known Issues:** Local E2 PASS_WITH_WARNINGS only. No native upload/readback, packaged API parser
  proof, real document inspection or human review. Structural parsing is not rendering/malware
  clearance; V8 old-space bound is not total memory/OS isolation. Full V1/real 15AK remain incomplete.
- **Reusable Knowledge Added:** `2026-10-11-console-m4-document-original-intake.md` records immutable
  reference attachment, metadata-versus-byte proof, parser limits and next integration gates.
- **Deployment:** None. E1/E2 remain local/uncommitted/unapplied. No push, merge, retained/hosted
  database change, original deletion, active flag, publication or rule override.
- **Next Recommended Action:** Add authenticated default-off raw PDF upload and stored-byte readback,
  prove parser packaging in the built handler, then private inspection and human document review.

## 2026-10-11 - Connect Private PDF Upload And Verify Runtime Packaging

- **Task:** M4-E3 authenticated default-off raw document upload and exact stored-byte reconciliation.
- **Files Changed:** Migration 27, new wrapper pgTAP suite and current grant assertions in two prior
  document suites; generated Supabase types; `lib/domain/catalog/documents.ts`, document upload
  service and private route; working configuration/shared work-budget comment; parser path and
  `next.config.ts` trace includes; `.env.example`, middleware; document service/package/child tests,
  existing matcher/HTTP tests and runner, migration validator, package/workflow commands; Goal,
  generated progress report, M4 operations record, this log and the dated E3 decision.
- **Components Changed:** Three authenticated RPC wrappers, one private upload handler, strict
  input/result DTOs and shared image/PDF capacity. No visual component created or removed.
- **Data Changed:** Synthetic memory/transport fixtures only. No real document, image, SKU, fact,
  compatibility, rights, approval, commercial policy or public source authority changed.
- **Visual Changes:** None. Technical Library UI and real owner interaction remain pending.
- **SEO Impact:** None on public routes/data. The new internal route is private/no-store/noindex;
  source/built middleware and real default-off HTTP preserve staging isolation and public pages.
- **Validation:** 27 embedded suites / 1,562 SQL assertions, including 30 new command assertions;
  full public-type member parity, two 17-table replays and unchanged reference/ledger rollback;
  seven PDF upload groups, six PDF-byte/process groups, nine raster-upload regressions; isolated
  built handler from 1,713 traced files with actual child parser and SSR refresh, mocked provider;
  actual owned-server HTTP/default-off guards and cleanup; migration, local/browser/boundary guards,
  typecheck, lint, 95-page production build, performance, built links/image evidence/snippets.
  Final 690-file secret scan and RFQ constraints/email/provider-timeout regressions pass.
- **Known Issues:** Local preparation PASS_WITH_WARNINGS, external release BLOCKED. Native document
  Auth/Storage/browser/race and full CLI type parity remain unproven. No durable trusted document
  observation, human rights/exact-scope review or UI yet. Parser is not full rendering/malware
  clearance or OS memory isolation. Full V1 and the real 15AK pilot remain incomplete.
- **Reusable Knowledge Added:** `2026-10-11-console-m4-document-upload-application.md` records the
  default-off application boundary, transient byte reconciliation, traced parser packaging and
  separate mocked-provider versus real-HTTP evidence limits. No rule override.
- **Deployment:** None. E1-E3 remain uncommitted/unapplied, outside prior CI authorization. No push,
  merge, deploy, retained/hosted database write, Docker/WSL change or real upload. Owned test server
  and parser processes exited; temporary package copy removed. No flag was retained as enabled.
- **Next Recommended Action:** Build counted Technical Library intake/version views plus private
  original inspection and human rights/exact-SKU review, then obtain exact-batch native CI approval.

## 2026-10-12 - Connect Counted Technical Library And SKU Document Intake

- **Task:** M4-E4 local Technical Library, reference/version registration and original-upload UI.
- **Files Changed:** Migration 28, pgTAP read suite, generated public types; document domain/read
  modules and existing command parser/service; `DocumentLibrary`, two private document pages,
  working/sidebar navigation and scoped Console CSS; document fixture/unit/browser tests, fixture
  layout/routes/README, HTTP checks, migration validator, package/workflow scripts; Goal/report,
  M4 runbook, this log and the dated E4 decision.
- **Components Changed:** Added counted global/SKU library and metadata/version/PDF forms. Reused
  shared commands, tables, pagination, navigation, unsaved guards and icons. No component removed.
- **Data Changed:** Synthetic memory/transport fixtures only. Real documents, facts, product images,
  compatibility, rights, approvals, commercial policy and public source authority are unchanged.
- **Visual Changes:** Private Console forms, readable scrollable table columns, status/lineage rows,
  icon actions and responsive one-column mobile intake. Public visuals are unchanged.
- **SEO Impact:** None on public pages; new internal pages remain authenticated/noindex/no-store.
- **Validation:** 28 SQL suites / 1,585 assertions; complete public-type parity and exact shadow
  replays/rollback; 58 library/shared command/guard tests; six PDF byte groups, seven PDF upload and
  nine raster regressions; ten browser groups/eight inspected screenshots at six widths; current
  build, HTTP privacy, sequential isolated package test, typecheck, lint and public SEO/performance
  checks pass, plus formatting/diff and a 700-file secret scan. Goal report remains 43 structured
  products / zero strictly verified SKUs. An intermediate trace read during HTTP rebuilding was
  discarded and rerun serially.
- **Known Issues:** Local preparation PASS_WITH_WARNINGS only; external activation/release BLOCKED.
  Native document provider/browser/race acceptance and full CLI types remain unproven. Private
  inspection, durable observation and human rights/scope review remain next; no upload becomes
  verified evidence. Full V1 and real 15AK publication remain incomplete.
- **Reusable Knowledge Added:** `2026-10-12-console-m4-document-library.md` records counted scope,
  actor-only pending recovery, immutable versions, safe UI state and evidence boundaries.
- **Deployment:** None. E1-E4 are local/uncommitted/unapplied, outside the completed older CI scope.
  No real upload, DB write, Docker/WSL change, flag activation, push, merge, deployment or override.
- **Next Recommended Action:** Add private stored-original inspection and explicit human document
  rights/exact-SKU review, then prepare native isolated acceptance under fresh exact-batch approval.

## 2026-10-12 - Inspect Stored Private Document Originals

- **Task:** M4-E5 read-only exact-SKU original inspection and checked PDF downloads.
- **Files Changed:** Migration 29, SQL suite and public types; document inspection domain/service/
  private route; `StoredDocumentInspection`, `DocumentLibrary`, scoped action CSS; service/browser/
  package/HTTP/matcher tests, migration validator, Next trace config and package/workflow scripts;
  Goal/report, M4 runbook, fixture README, this log and the dated E5 decision.
- **Components Changed:** Added private download panel and inspection action. Reused PDF parser,
  work limits, role checks and Console controls; no component removed.
- **Data Changed:** Synthetic fixtures only. No real evidence, facts, rights, SKU, compatibility,
  commercial terms, approvals, publication or public source authority changed.
- **Visual Changes:** Private icon actions and responsive download/status panel; public site unchanged.
- **SEO Impact:** None publicly. Inspection stays authenticated/noindex/no-store and has no API alias.
- **Validation:** 29 embedded suites / 1,609 assertions; complete public-member parity and exact
  replays/rollback; seven inspection groups, 35 combined file/upload/inspection tests and 58 shared
  command/guard tests; 14 browser groups/ten screenshots; both isolated 1,713-file production packages;
  build, normal-mode owned HTTP, typecheck, lint, migration/format/diff/secret and SEO/performance checks.
  Provider-absent smoke correctly refused a running local provider; normal smoke used only read-only
  settings and invalid forms, without stopping or changing that service.
- **Known Issues:** Local preparation PASS_WITH_WARNINGS; external release BLOCKED. Native document
  provider/browser/race/full CLI types, durable trusted observation and human rights/scope review are
  pending. Parsing/download is not malware clearance or approval. Full V1/real 15AK remain incomplete.
- **Reusable Knowledge Added:** `2026-10-12-console-m4-document-inspection.md` records snapshot,
  transient byte checking, download-only UI, evidence limits and retained-service-safe verification.
- **Deployment:** None. E1-E5 remain local/uncommitted/unapplied, outside the completed prior CI batch.
  No real upload, DB write, Docker change, active flag, push, merge, deployment or rule override.
- **Next Recommended Action:** Implement trusted document observation and explicit human rights/
  exact-SKU review, then obtain exact-batch authorization for native isolated acceptance.

## 2026-10-12 - Bind Document Review Evidence To Exact Originals

- **Task:** M4-E6 private rights/exact-SKU evidence-intake foundation for later human document review.
- **Files Changed:** Migration 30, document-source SQL suite, public types; document rehearsal,
  migration validator, pristine-local guard/tests and working acceptance; SQL-report baseline test;
  Goal/report, M4 runbook, this log and the dated E6 decision.
- **Components Changed:** Added private SQL source intake, immutable bindings and eligibility checks.
  No frontend component or command endpoint created/removed.
- **Data Changed:** Synthetic metadata fixtures only. Fifteen temporary sources preserve five
  contradictions and unknowns; real products, files, technical facts, fitment, rights and terms unchanged.
- **Visual Changes:** None.
- **SEO Impact:** None; public data, URLs, metadata, schema, sitemap and RFQ are untouched.
- **Validation:** 30 embedded suites / 1,674 assertions, complete public-member parity, two 17-table
  replays and exact source/receipt/audit/Storage rollback; 26 report/guard/library tests; 14 PDF service
  regressions; typecheck, full source lint, migration validation, production build and performance.
  Corrected a fixture timezone comparison and reviewed the stale 24-suite report baseline; no test
  failure criterion or production gate was weakened. Formatting/diff/secrets checked at close-out.
- **Known Issues:** Local foundation PASS_WITH_WARNINGS; external activation BLOCKED. No public source
  intake, frozen review candidate, signed observation, human decision or native document acceptance.
  Full CLI types and real 15AK end-to-end completion remain unproven; source eligibility is not approval.
- **Reusable Knowledge Added:** `2026-10-12-console-m4-document-sources.md` records exact-original
  source scope, separate evidence dimensions, explicit unknowns, immutable history and review limits.
- **Deployment:** None. E1-E6 local/uncommitted/unapplied; no push/CI/merge, retained DB write, real upload,
  Docker change, key provision, feature activation, deployment or repository-rule override.
- **Next Recommended Action:** Add frozen document-review candidates, signed byte observation and
  explicit human APPROVE/EDIT/REJECT before reviewer UI and separately authorized native acceptance.

## 2026-10-13 - Freeze Document Reviews And Preserve Human Decisions

- **Task:** M4-E7 private document candidate/submission and human APPROVE/EDIT/REJECT contracts.
- **Files Changed:** Migration 31 and its 88-assertion SQL suite; source-suite FK refusal assertion;
  generated public types; migration/report validators; pristine-local guard/tests and working
  acceptance; embedded runner and document rehearsal; Goal/report, M4 runbook, this log and E7 decision.
- **Components Changed:** Five forced-RLS review tables and private command/event/current guards.
  No frontend component, public endpoint or readiness projection added/removed.
- **Data Changed:** Synthetic SQL fixtures only. Frozen evidence snapshots retain all known sources
  and contradictions; no real technical/compatibility/commercial fact, document, image or rights change.
- **Visual Changes:** None.
- **SEO Impact:** None; public URLs, content, metadata, schema, sitemap and RFQ are unchanged.
- **Validation:** 31 embedded suites / 1,762 assertions; complete public-member parity, actual pristine
  SQL, two 17-table replays and five reference-only approval refusals with exact rollback; 26 Node
  guard/report/library tests and 14 PDF service groups; typecheck, full source lint, migration
  validation, production build (96 outputs) and performance. Fixed initial migration CASE syntax;
  retained all source tests, updating only the FK-precedence refusal code. Formatting/diff and
  tracked/untracked secret scanning (714 files) pass.
- **Known Issues:** Local SQL preparation PASS_WITH_WARNINGS; application activation BLOCKED.
  Human declarations do not prove byte inspection. Document-specific signing, authenticated review
  commands, current/open DTOs and readiness, UI, native providers/races/full CLI types remain required.
  Real 15AK and full V1 remain incomplete; 43 structured products / zero strictly verified SKUs.
- **Reusable Knowledge Added:** `2026-10-12-console-m4-document-human-review.md` records frozen
  candidates, all-known-source invalidation, atomic corrections, immutable human history and trust limits.
- **Deployment:** None. E1-E7 local/uncommitted/unapplied to retained or hosted services; no push/CI,
  merge, real upload, key provision, active flag, Docker operation, deployment or rule override.
- **Next Recommended Action:** Bind trusted document byte observation to the private human decision
  contract, then implement reviewer UI and separately authorized native acceptance.

## 2026-10-13 - Bind Document Byte Observation To Human Review

- **Task:** M4-E8 document-specific signing and authenticated observed-review contracts.
- **Files Changed:** Migration 32 and its 66-assertion SQL suite; generated public types; document
  signer/inspection/domain parser/route/config and environment example; migration/report/pristine
  guards and tests; embedded runner; inspection/package/HTTP/environment tests; Goal/report, M4
  runbook, this log and E8 decision. The runbook retains the detailed path and check scope.
- **Components Changed:** Independent private key/observation tables, exact pending snapshot and
  token validators, authenticated review wrappers, reviewer-only signed PDF inspection. No frontend
  component added/removed and no review form/readiness integration yet.
- **Data Changed:** Rolled-back synthetic fixtures only. No real key, upload, document/source,
  technical/compatibility/rights/commercial fact or publication change.
- **Visual Changes:** None; ordinary download behavior is preserved.
- **SEO Impact:** None; public content, routes, metadata, schema, sitemap and RFQ remain unchanged.
- **Validation:** 32 embedded suites / 1,828 assertions, actual Node-to-SQL signer parity, full public
  schema-member parity, two exact 17-table replays and reference-only refusals/rollback; 44 Node tests;
  both 1,713-file trace-only packages; typecheck/lint/build, migration checks, public SEO/performance.
  Normal HTTP mode initially failed with absent-provider 503. After proving port-free/ECONNREFUSED,
  existing provider-absent HTTP mode passed without any service change. Formatting/diff and the
  tracked/untracked secret scan (718 files) pass; native-provider success is not claimed.
- **Known Issues:** Local preparation PASS_WITH_WARNINGS; activation/release BLOCKED. Command forms,
  counted current/open review DTOs, readiness/UI, native providers/races/full CLI types and real
  human acceptance remain. Historical observation is not current validity, human understanding or
  technical truth. Full V1 and real 15AK remain incomplete, with 43 structured / zero verified SKUs.
- **Reusable Knowledge Added:** `2026-10-13-console-m4-document-observation.md` records independent
  signing, complete snapshot binding, atomic nonce consumption, historical replay and trust limits.
- **Deployment:** None. E1-E8 local/uncommitted/unapplied; no push/CI/merge/deploy, retained DB writes,
  real upload/key, active flag, Docker/WSL change or rule override. Read-only GitHub verification
  confirms prior B/C/D authorization fulfilled, both cited runs green and PR #130 still unmerged.
- **Next Recommended Action:** Implement reviewer command forms, counted current/open review and
  readiness UI, then obtain exact E-batch native acceptance authorization.

## 2026-10-14 - Add Counted Document Human Review Workbench

- **Task:** M4-E9 strict document commands, counted current/open review and human workflow UI.
- **Files Changed:** Migration 33, generated public types and observation SQL suite; document-review
  domain/read/command modules; private review route, library/inspection/workbench components and
  Console CSS; fixtures, unit/browser/HTTP/SQL-rehearsal tests, validators, package/workflow scripts;
  Goal/report, M4 runbook, fixture README, this log and E9 decision. The runbook lists exact scope.
- **Components Changed:** Added DocumentReviewWorkbench and scoped read DTO; added gated library
  review links and signed inspection callback; no component removed.
- **Data Changed:** Synthetic rollback/mock fixtures only; no real source, technical/compatibility/
  commercial fact, original, right or publication changed.
- **Visual Changes:** Private current/latest decision sections, evidence/history tables, source and
  human forms, native radio/checkbox states, 44px evidence targets and contained mobile scrolling.
- **SEO Impact:** None; public content, routes, metadata, schema, sitemap and RFQ remain unchanged.
- **Validation:** 33 migrations / 32 embedded suites / 1,852 assertions, actual SQL-to-DTO checks,
  public-member parity, two source replays and rollback; 50 focused plus 28 shared command tests;
  14 new plus 14 existing browser groups / 18 screenshots across six widths; final build, private
  provider-absent HTTP, both trace-only packages, typecheck/lint and public SEO/performance pass.
  Screenshot review exposed hidden checked glyphs; native appearance was restored and rerun passed.
  RFQ/company-evidence regressions, Goal report, formatting/diff and 727-file secret scan pass.
- **Known Issues:** Local preparation PASS_WITH_WARNINGS; activation/external release BLOCKED.
  Native providers, persisted browser decisions, races/full native CLI types and product-level
  document readiness remain. Full V1/real 15AK preview/QA/publication incomplete; 43 structured /
  zero strictly verified SKUs. Synthetic byte observation is not human understanding or technical truth.
- **Reusable Knowledge Added:** `2026-10-14-console-m4-document-workbench.md` records counted reads,
  current/open separation, snapshot/replay limits, approval interlocks and native evidence boundaries.
- **Deployment:** None. E1-E9 local/uncommitted/unapplied; no push/CI/merge/deploy, retained/hosted
  write, real upload/key, feature activation, Docker/WSL change or rule override. The 3901 fixture is
  synthetic only; owned HTTP-test port 3000 was released.
- **Next Recommended Action:** Integrate document readiness and prepare native isolated acceptance,
  then request exact E-batch CI authority while collecting real 15AK rights and technical evidence.

## 2026-10-14 - Integrate Document Review Into Product Readiness

- **Task:** M4-E10 product-level document blockers, lifecycle guards and private readiness UI.
- **Files Changed:** Migration 34, generated public types, document observation SQL suite, SQL
  rehearsal/validators/report baseline; catalog reader and document-count domain module; private
  product/readiness routes, DocumentReadiness/ReadinessWorkspace components and Console CSS;
  fixtures/unit/browser tests, package/workflow preparation, Goal/report, runbook, fixture README,
  this log and E10 decision. Exact paths are listed in the M4-E10 runbook.
- **Components Changed:** Added document summary/cell and shared readiness workspace; no removal.
- **Data Changed:** Synthetic and rolled-back fixtures only. No real document, source, technical,
  compatibility, rights, commercial or publication data changed. Zero documents is not verification.
- **Visual Changes:** Private document counters, filter/list column and working-only entry points;
  scoped stable column width corrects excessive mobile row height while preserving contained scroll.
- **SEO Impact:** None. Existing public routes, metadata, schema, sitemap and RFQ are unchanged.
- **Validation:** 34 embedded migrations / 32 suites / 1,881 assertions, public-member parity,
  actual SQL-to-count DTOs, source replay/rollback; 63 application tests including seven new groups,
  22 guard/type tests, five browser groups / 12 screenshots at six widths, final build/HTTP privacy,
  typecheck/lint, public SEO/links/snippets/performance, formatting/diff and secret scan pass.
- **Known Issues:** Local preparation PASS_WITH_WARNINGS; activation/external release BLOCKED.
  Native providers, persisted decisions/refresh, races and full CLI types remain unproven. Real 15AK
  rights/facts, verified preview/QA/publication and full V1 remain incomplete; 43 structured / zero
  strictly verified SKUs. Snapshot readiness never substitutes for fresh bytes or human truth.
- **Reusable Knowledge Added:** `2026-10-14-console-m4-document-readiness.md` records independent
  version blockers, zero-document semantics, unchanged contracts, role gates and reversal boundaries.
- **Deployment:** None. E1-E10 local/uncommitted/unapplied; no push/CI/merge/deploy, retained/hosted
  writes, actual upload/key, activation, Docker/WSL change or rule override. Prior B/C/D approval is
  fulfilled and does not cover this batch. Owned HTTP port 3000 released; 3901 is synthetic only.
- **Next Recommended Action:** Prepare native disposable document acceptance and seek exact E-batch
  CI authorization; collect real 15AK rights and technical evidence without changing public facts.

## 2026-10-15 - Repair And Prepare Disposable Document Acceptance Infrastructure

- **Task:** M4-E11a stale baseline fixture repair and shared media/document observer foundation;
  complete native E11 document acceptance is explicitly not claimed.
- **Files Changed:** Media acceptance helper/test, browser server/helper test, local acceptance
  test, embedded authority runner/new observer rehearsal; Goal, M4 runbook, this log and E11a
  decision. Exact paths are listed in the E11a runbook.
- **Components Changed:** Test-only provisioning/environment helpers; no application UI change.
- **Data Changed:** In-memory synthetic fixtures only. No real key, original, right, product,
  technical, compatibility, commercial or publication data changed.
- **Visual Changes:** None.
- **SEO Impact:** None; public routes, metadata, schema, sitemap and RFQ unchanged.
- **Validation:** Reproduced three stale-fixture failures before repair; 33 focused tests pass.
  Actual in-memory dual-domain SQL/disable/failure rollback, 34 migrations / 32 suites / 1,881
  pgTAP assertions, public-member parity, source replays/rollback, typecheck, lint, formatting,
  whitespace and secret checks pass. Build/UI/native provider checks not rerun for test-only scope.
- **Known Issues:** Local foundation PASS_WITH_WARNINGS; native acceptance/external activation
  BLOCKED. The integrated runner still rejects `--documents`; real provider/forms/refresh/races
  and exact ledgers must be wired before enabling it. Full V1/real 15AK remain incomplete.
- **Reusable Knowledge Added:** `2026-10-15-console-m4-document-acceptance-foundation.md` records
  single-baseline atomic provisioning, independent domains, cleanup/secret limits and no fake pass.
- **Deployment:** None. E1-E11a local/uncommitted/unapplied; no push/CI/merge/deploy, retained/hosted
  write, actual upload/key, activation, Docker/WSL change or rule override. Prior authority unchanged.
- **Next Recommended Action:** Complete native document browser/ledger acceptance, then obtain
  exact E-batch CI authority; collect real 15AK rights and technical evidence separately.

## 2026-10-15 - Prepare Native Disposable Document Workflow Acceptance

- **Task:** M4-E11b native browser/HTTP/Storage workflow and independent ledger preparation.
- **Files Changed:** New document acceptance fixture/ledger, native browser harness, guard tests and
  embedded workflow rehearsal; local/native/browser runner integration, media guard, package/unit
  workflow entry, Goal, runbook, this log and dated E11b decision. Exact paths are in the runbook.
- **Components Changed:** Test infrastructure only; no application component added/removed/changed.
- **Data Changed:** Synthetic rolled-back in-memory records only; no real original, right, fact,
  commercial term, product or publication data changed.
- **Visual Changes:** None; native desktop/mobile capture is prepared, not executed.
- **SEO Impact:** None; public URLs, metadata, structured data, sitemap and RFQ unchanged.
- **Validation:** 37 focused guards; 34 migrations / 32 suites / 1,881 embedded assertions; new
  actual parser/wrapper/signer/DTO/ledger five-revision workflow, invalidation/readiness/revocation,
  exact source replay/noninterference/rollback; typecheck/lint/format/diff/secrets pass. Corrected
  test-only cleanup, embedded Storage fixture and expected refusal-code assumptions during rehearsal.
- **Known Issues:** Local preparation PASS_WITH_WARNINGS; native acceptance/external activation
  BLOCKED. Real provider/browser refresh/contention/full CLI types are NOT_RUN. CLI opt-in is wired
  but CI activation is withheld. Real 15AK evidence and V1 preview/QA/publication remain incomplete.
- **Reusable Knowledge Added:** `2026-10-15-console-m4-native-document-acceptance.md` records exact
  native ledger, persisted-refresh requirements, independent version blockers and rehearsal limits.
- **Deployment:** None. E1-E11 local/uncommitted/unapplied; no push/CI/merge/deploy, retained/hosted
  write, actual upload/key, activation, Docker/WSL operation or repository-rule override.
- **Next Recommended Action:** Obtain exact E-batch review/commit/push/isolated-CI authority, review
  the full candidate, then verify native document/OEM/packaging acceptance without changing real facts.

## 2026-10-15 - Review And Authorize E1-E11 Native CI Candidate

- **Task:** Complete local pre-commit review and enable the explicitly authorized disposable
  document acceptance alongside OEM and packaging regression.
- **Files Changed:** `.github/workflows/quality.yml`, Goal, M4 runbook, this log and
  `knowledge-base/decisions/2026-10-15-console-m4-document-ci-authorization.md`; the pending commit
  also contains the E1-E11 implementation and tests recorded in the preceding entries.
- **Components Changed:** No additional runtime/UI component changes in this checkpoint.
- **Data Changed:** None; synthetic SQL rehearsals rolled back exactly. No retained/hosted write.
- **Visual Changes:** None in this checkpoint; document UI belongs to the recorded E4/E9/E10 work.
- **SEO Impact:** None; fresh public SEO/link/image/snippet and performance checks pass.
- **Validation:** Full candidate review found no blocker to isolated CI; 75 focused tests,
  34 migrations / 32 suites / 1,881 embedded assertions, replay/rollback, typecheck, lint,
  build/HTTP, traced handlers, migration validation, whitespace and secret scan pass.
- **Known Issues:** Native E-batch execution and release preflight remain pending. Real 15AK
  evidence, verified preview/QA/publication and full V1 are not complete.
- **Reusable Knowledge Added:** Dated exact-destination authorization and preservation limits.
- **Deployment:** Owner expanded prior CI-only authority to merge/deploy/modify, following explicit
  identification of PR 130/main and possible production deployment. No merge/deployment or
  database activation has occurred at this checkpoint. No factual gate is overridden.
- **Next Recommended Action:** Push the reviewed E-batch, verify clean native document/OEM/packaging
  CI, then assess the exact release environment without replacing retained data or inventing facts.

## 2026-10-16 - Repair E1-E11 CI Guard And Upload-State Tests

- **Task:** Diagnose the first E-batch native CI failure and repair test assumptions without
  changing runtime behavior or weakening native persistence/ledger assertions.
- **Files Changed:** `scripts/console/test-document-acceptance.ts`, `test-document-browser.mjs`,
  `test-document-working-browser.ts`, `test-oem-acceptance.ts`, `test-packaging-acceptance.ts`
  in the same directory; Goal, M4 runbook and this log.
- **Components Changed:** None; row-scoped browser status locator and workflow guard tests only.
- **Data Changed:** None. **Visual Changes:** None. **SEO Impact:** None; public routes/RFQ untouched.
- **Validation:** 13 guard tests, 14 synthetic document browser groups, typecheck and scoped lint
  pass. Full 36-command foundation step passed after workflow guard repair. Original native run
  `38717230925` failed; replacement native result remains pending.
- **Known Issues:** HTTP upload success does not prove persisted UI refresh. Later native document
  workflow remains unverified. Public six-width smoke recorded one unattributed hydration error;
  diagnostic rerun is required before release. Real 15AK evidence and full V1 remain incomplete.
- **Reusable Knowledge Added:** M4 runbook records the nested-cell text locator failure and the
  distinction between synthetic selector reproduction and native persisted-state acceptance.
- **Deployment:** None; no retained/hosted write, feature activation, merge or production change.
  Existing exact-branch CI authorization applies; no new repository-rule override.
- **Next Recommended Action:** Verify the repaired candidate in native document/OEM/packaging CI
  and diagnose the public hydration error before PR 130/main release.

## 2026-10-16 - Fix Public Hydration Replay And Document Evidence Selectors

- **Task:** Resolve the reproduced public release blocker and the next native document test failure.
- **Files Changed:** `app/(public)/layout.tsx`, `scripts/test-public-hydration.ts`, `package.json`,
  `.github/workflows/quality.yml`, document working/review browser tests, Goal, M4 runbook, this log
  and `knowledge-base/decisions/2026-10-16-public-hydration-replay-boundary.md`.
- **Components Changed:** Public layout gets a keyed Fragment without additional DOM. No Console
  application component changes; evidence controls use role-based test locators.
- **Data Changed:** None. **Visual Changes:** None; six-width screenshot/layout checks pass.
- **SEO Impact:** URLs, metadata, canonical, structured data, sitemap and RFQ remain unchanged;
  build, SEO/link/image/snippet audits and performance budget pass.
- **Validation:** Public stress first reproduced 21 errors/120 loads. The permanent regression
  fails the old build with two errors/120 loads, then passes the repair with zero errors/120 loads
  and 777 delayed modules. All 60 ordinary six-width cases pass. Fourteen document review browser
  groups and 13 acceptance guards pass; build, scoped lint/typecheck and formatting pass.
- **Known Issues:** Native run `38821534860` passed quality and document upload/storage/inspection/
  retry, then failed before evidence registration on a selector. Subsequent native review/ledger
  steps and combined-candidate CI are pending. Real 15AK evidence and full V1 remain incomplete.
- **Reusable Knowledge Added:** Public replay decision records direct host/cursor evidence,
  upstream cause, bounded workaround, negative/positive tests and reversal condition; M4 runbook
  records nested-label/cell selector failures without attributing them to runtime persistence.
- **Deployment:** None; no merge, activation, retained/hosted write or repository-rule override.
- **Next Recommended Action:** Verify clean native document/OEM/packaging and public hydration CI,
  then resume exact-environment release preflight while preserving all real evidence gates.

## 2026-10-16 - Match Native Document Approval To Actual Conflict State

- **Task:** Repair the first-approval helper's conflict-only assumption without weakening conflict
  resolution or human-inspection requirements.
- **Files Changed:** `scripts/console/test-document-working-browser.ts`,
  `scripts/console/document-review-fixture.ts`, `scripts/console/test-document-review-browser.mjs`,
  `scripts/console/test-document-review.ts`, Goal, M4 runbook and this log.
- **Components Changed:** Tests/fixtures only. **Data Changed:** Synthetic fixture only; no real data.
- **Visual Changes:** None. **SEO Impact:** None; no public/runtime/RFQ change.
- **Validation:** 15 review browser groups, 13 review/acceptance unit groups, typecheck, scoped lint,
  formatting and diff checks pass. Candidate `1393deca` quality CI passed, including 120 Linux
  hydration loads. Its native run failed at the absent conflict-resolution field after source
  registration, proposal/submission and signed original inspection/download.
- **Known Issues:** First and subsequent native human decisions, concurrency, final ledger and
  combined-candidate CI are still pending. Full V1 and real 15AK evidence remain incomplete.
- **Reusable Knowledge Added:** M4 runbook distinguishes missing confirmation from actual conflict
  and records why synthetic review coverage must include both states.
- **Deployment:** None; no merge, activation, retained/hosted database write or rule override.
- **Next Recommended Action:** Re-run native document acceptance with both real candidate states;
  retain all refusal, independent-ledger and noninterference assertions before release.

## 2026-10-16 - Verify Complete Native M4 Acceptance And Website Release Gate

- **Task:** Verify successful current native CI and bind the authorized PR 130 website release to
  an exact candidate, destination, warnings and rollback baseline.
- **Files Changed:** Goal, M4 runbook, public-hydration decision, this log and
  `docs/operations/pr-130-release-gate-2026-10-16.md`.
- **Components Changed:** None. **Data Changed:** None. **Visual Changes:** None.
- **SEO Impact:** None from these records; current SEO/link/image/snippet and public-route checks pass.
- **Validation:** Candidate `2fbead813b1c86dbf7e5591ca04658bd4ad01e94`, run `38851302412`, both jobs
  successful. Verified 32 SQL suites / 1,881 assertions, generated types, exact source parity,
  Auth/RLS, 55 database-backed browser scenarios and 120 delayed history modules. Document/OEM/
  packaging opt-ins passed actual forms, persisted refresh, contention, independent ledgers and
  noninterference. Public quality passed 120 hydration loads with zero errors and all existing gates.
- **Known Issues:** Synthetic acceptance does not establish real 15AK facts/rights. Existing legacy
  images, inbox evidence, hosted activation, M5 preview/QA/release snapshots and full V1 remain open.
  CI reports/screenshots were runner-local; no downloadable artifact was uploaded by this workflow.
- **Reusable Knowledge Added:** Native acceptance limits and the exact website-only release/rollback
  boundary are recorded; public hydration decision now includes completed Linux CI evidence.
- **Deployment:** Not yet performed. Owner authorization covers reviewed PR 130/main website release;
  fresh documentation-head CI and actual live verification remain required. No rule override.
- **Next Recommended Action:** Complete the authorized website-code release and live verification,
  preserving independent database/activation and real-product evidence gates.

## 2026-10-17 - Record Authorized Merge And Failed Production Deployment

- **Task:** Revalidate the October 16 release attempt after interruption, separating successful
  merge/native CI from the failed provider deployment and preserving the actual next blocker.
- **Files Changed:** `docs/CODEX_GOAL.md`, M4 operations record,
  `docs/operations/pr-130-release-gate-2026-10-16.md` and this log. An ignored read-only production
  browser helper was prepared but not executed against the failed release.
- **Components Changed:** None. **Data Changed:** None. **Visual Changes:** None in this follow-up.
- **SEO Impact:** No new live release is verified. Existing public robots/sitemap remain reachable;
  the candidate's Console robots exclusion is not present on the public domain.
- **Validation:** Documentation head `98875f1f` passed both jobs in `38892905692`; PR 130 merged
  normally as `4ea67a0c` on October 16. File trees match. Main run `38894287382` passed both jobs,
  with 1,881 SQL assertions, 55 native browser scenarios and all document/OEM/packaging opt-ins.
  October 17 read-only home/products/RFQ/robots/sitemap checks return 200; Console login returns 404.
- **Known Issues:** Vercel deployment `dpl_4C9eFRRbG5a7SFi3u9CCkw8NUivN` / GitHub deployment
  `7117884289` failed. Exact build error is unavailable without provider login or a sanitized log.
  Optional plugin access was denied by browser approval and not bypassed; ordinary login requested.
  Public RFQ still reports configured email/attachments but storage not ready. Inbox delivery,
  real 15AK evidence, hosted activation and full V1 remain unproven.
- **Reusable Knowledge Added:** Exact merge/deployment identity, current failed-release boundary,
  public availability evidence and safe log-access handoff are preserved in the operations record.
- **Deployment:** Attempted and FAILED, not live. No database/retained-stack operation, account or
  provider configuration change, Console activation, evidence approval or rule override occurred.
- **Next Recommended Action:** Read the exact Vercel build failure, repair its demonstrated cause,
  then verify both provider deployment and actual public website before claiming release completion.

## 2026-10-17 - Separate Production And Test Typechecking

- **Task:** Repair the demonstrated Vercel build failure after the owner completed login and
  explicitly authorized the same-branch fix, follow-up PR, full CI, main merge and deployment.
- **Files Changed:** `next.config.ts`, `tsconfig.build.json`, `scripts/test-build-types.ts`,
  `package.json`, `.github/workflows/quality.yml`, Goal/M4/PR 130 release records, the new
  `knowledge-base/decisions/2026-10-17-production-typescript-scope.md` and this log.
- **Components Changed:** Production TypeScript root selection and CI build ordering only.
  Application and complete test typechecking retain the same strict compiler options.
- **Data Changed:** None. **Visual Changes:** None. **SEO Impact:** No route, metadata, canonical,
  sitemap, robots, product-image or public-content change.
- **Validation:** An isolated source copy without nested browser/SQL dependencies reproduces the
  original Next build's exact missing Playwright type error; the repaired build passes with 96
  static outputs. Scope/compiler parity and an in-memory application type-error negative control
  pass. Complete local typecheck, lint excluding ignored `.tmp/**`, 749-file secret scan and diff
  whitespace checks pass. The copy links root dependencies; fresh Linux npm-ci validation remains
  a required independent gate before merge. Existing runtime dependencies were not moved/deleted.
- **Known Issues:** The original production deployment remains failed. This local fix does not
  prove a new deployment, RFQ inbox delivery, real 15AK evidence or full Console V1 completion.
  Next's inherited-plugin suggestion is informational; the parsed plugin is retained.
- **Reusable Knowledge Added:** Production/test dependency boundary, root-only build regression,
  owner authorization, exact cause and source-only rollback are recorded in the dated decision.
- **Deployment:** Repair-head CI, follow-up PR merge and production/live verification pending.
  No database, retained stack, Console switch, paid service or permission change; no rule override.
- **Next Recommended Action:** Run complete clean CI for this repair, then verify the exact main
  deployment and actual buyer-facing pages under the existing scoped authorization.

## 2026-11-04 - Bound RFQ Browser Wait And Preserve Attempt Reference

- **Task:** Repair the reported persistent RFQ submitting state while preserving evidence boundaries
  for one unreconciled controlled production attempt.
- **Files Changed:** RFQ form, client deadline helper, focused and browser tests, CI quality gate,
  RFQ delivery/readiness and sales knowledge records, and this log.
- **Components Changed:** The browser now enforces a 45-second deadline across BotID challenge,
  request and response parsing; synchronous preparation errors also clear the loading state. A
  token-derived attempt reference is visible while waiting and after an ambiguous failure, always
  labeled as unconfirmed. Server validation references remain visible.
- **Data Changed:** None; no buyer content or mailbox addresses were committed. **Visual Changes:**
  RFQ pending and failure states show an attempt reference. **SEO Impact:** None.
- **Validation:** Local RFQ unit tests, production build, lint, typecheck, performance budget, secret
  scan and isolated browser regression passed. Browser tests covered preparation failure, server
  validation, network failure, an indefinitely stalled protected fetch, a late response and zero
  outbound RFQ POSTs. Candidate CI and production verification remain pending.
- **Known Issues:** The reported production attempt has no observed reference or runtime log and
  cannot be classified as accepted or rejected. Both controlled Outlook inboxes were reported empty;
  sales and buyer receipt plus attachment presence remain unverified. DMARC, GA4, current GSC and
  exact product image evidence gaps remain open.
- **Reusable Knowledge Added:** BotID's pre-request challenge is not bounded by a fetch abort signal;
  an independent deadline is required. Attempt references are lookup aids, not delivery evidence.
- **Deployment:** None in this batch; exact-destination release authorization and fresh CI are
  pending. No provider setting, DNS, database or paid service was changed.
- **Next Recommended Action:** Review the tested candidate, obtain scoped authorization for PR/main
  and production release, then verify the exact deployment. Reconcile the original attempt from
  Vercel/Resend logs before authorizing any further controlled live submission.

## 2026-11-04 - Verify RFQ Production Release And Preserve Unreconciled Attempt

- **Task:** Record the exact release and live read-only checks for the RFQ browser deadline repair.
- **Files Changed:** RFQ readiness, ecosystem operating loop and this append-only release record.
- **Components Changed:** None in this evidence follow-up. **Data Changed:** No buyer data or
  provider settings. **Visual Changes:** None. **SEO Impact:** None.
- **Validation:** PR #139 candidate `07e545b0cd6cddab96dbe63a5e2f2429ab1340f6` passed quality
  and Product Intelligence database CI in run `41850879353`; main merge
  `19474d5d97fd3a4e1a917ab54676aff9958e5999` passed both jobs again in run `41852629329`.
  GitHub Production deployment `7549418150` reported success for the exact merge
  commit. The live `/rfq` script contains the new attempt-reference and timeout copy. Post-deploy
  `health:production` passed 88 sitemap URLs, 82/82 reachable HTML pages, 40/40 product inquiry
  paths, RFQ readiness, core sender DNS and security headers.
- **Known Issues:** The owner reported no new mail in either controlled Outlook mailbox for the
  earlier stuck attempt, but cannot currently provide its click time or provider logs. Its provider
  acceptance and inbox/attachment outcomes remain unknown; evidence flags stay null. DMARC is
  missing, GA4 inactive and current Search Console evidence unavailable.
- **Reusable Knowledge Added:** A successful production deployment and read-only health check do not
  prove a particular RFQ reached either mailbox.
- **Deployment:** The runtime repair is live on `www.arcfortweld.com` at merge commit `19474d5`.
  This follow-up records evidence only and makes no provider or DNS change.
- **Next Recommended Action:** Obtain read-only Vercel/Resend request evidence for the old attempt
  when available; then authorize one controlled browser RFQ with matching sales/buyer and attachment
  inspection. Do not retry the ambiguous attempt automatically.

## 2026-11-05 - Define Evidence-Gated Website Ecosystem Plan

- **Task:** Review the live website evidence, RFQ and sales handoff, product and company provenance,
  measurement, market channels and Product Intelligence boundaries as one operating system.
- **Files Changed:** `docs/operations/website-ecosystem-execution-plan-2026-11-05.md`,
  `docs/operations/acquisition-production-evidence.json`, the ecosystem operating loop, regenerated
  acquisition/Goal reports and this log.
- **Components Changed:** None. **Data Changed:** None. **Visual Changes:** None. **SEO Impact:** No
  public URL, metadata, sitemap or content change.
- **Validation:** Reconciled the plan against Goal Mode, current production evidence, acquisition
  and product reports, RFQ release records, 15AK intake, sales and promotion playbooks, and Console
  phase decisions. The 2026-11-05 read-only production health check passed RFQ configuration, sender
  DNS, 88 sitemap URLs, 82/82 reachable HTML pages, 40/40 product paths and security headers; it
  sent no inquiry. Both generated reports refreshed from the checked evidence. Documentation
  formatting, relative references, diff whitespace and changed-file secret-pattern checks passed.
  The standard scanner could not spawn `git` in this sandbox; a shell-generated inventory and the
  same patterns checked 772 repository text files with zero findings. No executable or public content
  changed.
- **Known Issues:** The 2026-11-04 old RFQ remains unreconciled; both mailbox and attachment proof,
  current GSC, GA4, DMARC, credential-rotation confirmation, exact 15AK media and technical evidence
  remain open. PR #140 had one database browser timeout before a successful rerun and successful
  main CI; its intermittent cause is unproven. Plan timing depends on owner-side evidence and exact
  external-action authorization.
- **Reusable Knowledge Added:** The dated execution plan distinguishes technical readiness from
  delivery, measurement and qualified sales outcomes, with conditional phase exits and owners.
- **Deployment:** None. No RFQ submission, account, DNS, database or public-site mutation.
- **Next Recommended Action:** Obtain current native GSC evidence and four exact 15AK evidence sets
  while preserving the old RFQ as unknown until its provider/mailbox records can be reconciled.

## 2026-11-05 - Start Phase 0 Private RFQ Sales Handoff

- **Task:** Implement the first evidence-independent step of the website ecosystem plan: a private
  sales ledger handoff for future website RFQs.
- **Files Changed:** Empty `docs/sales/rfq-sales-ledger-template.csv`, the RFQ sales response
  playbook, the ecosystem execution plan and this log. A blank Excel workbook was created locally at
  ignored `outputs/ArcFort-RFQ-Sales-Ledger-Template.xlsx` for transfer to an owner-controlled
  private location.
- **Components Changed:** None. **Data Changed:** Template fields and controlled status choices only;
  no real lead, buyer PII, product fact or delivery evidence. **Visual Changes:** None. **SEO Impact:**
  None; no public route or page changed.
- **Validation:** The workbook's four sheets, 500 blank ledger rows, status controls, unique-reference
  rule, source-header parity and absence of email addresses were checked locally. Documentation
  formatting, link/CSV integrity, diff checks and the 772-file secret-pattern fallback passed.
- **Known Issues:** No actual sales receipt, owner assignment, response-time or qualified-lead
  record is established. The earlier no-reference RFQ remains outside the ledger as unknown.
  GSC/GA4 native access, Vercel/Resend/Outlook logs and 15AK Level A evidence are unavailable.
- **Reusable Knowledge Added:** The playbook now defines reference-based private tracking and keeps
  provider, sales inbox, controlled buyer receipt and human qualification as distinct states.
- **Deployment:** None. No real RFQ was sent and no provider, DNS or production setting changed.
- **Next Recommended Action:** Put the empty template in a controlled private sales location and
  assign the person who will record actual sales inbox checks and first responses.

## 2026-11-05 - Transfer Blank RFQ Ledger To Owner-Only Drive

- **Task:** Place the empty RFQ sales workbook in a private location for the Phase 0 handoff.
- **Files Changed:** None in the repository. The existing ignored Excel template was imported as a
  native Google Sheet in an owner-only ArcFort Weld folder under My Drive.
- **Components Changed:** None. **Data Changed:** No inquiry or buyer data was entered. The native
  sheet has four tabs and UTC time zone. **Visual Changes:** None. **SEO Impact:** None.
- **Validation:** Verified the ledger and daily rows remain blank, the summary counts are zero,
  controls and formulas survived import, and both the folder and sheet have only the owner permission.
- **Known Issues:** Sales owner assignment and real mailbox observations remain pending. Empty rows
  cannot establish that no RFQs were received.
- **Reusable Knowledge Added:** A private ledger is the operational record; the public repository
  keeps only a blank template and non-personal delivery outcomes.
- **Deployment:** No public-site release, provider setting or real RFQ submission.
- **Next Recommended Action:** Assign the sales checker and record actual Outlook observations by
  reference, without retroactively inventing a reference for the older ambiguous attempt.

## 2026-11-05 - Guard Product RFQ List Actions Before Hydration

- **Task:** Repair a buyer-path click that was accepted visually before product-page JavaScript
  attached, but did not add the product to the RFQ list.
- **Files Changed:** `components/rfq/AddToRfqButton.tsx`,
  `scripts/test-rfq-form-browser.ts` and this log.
- **Components Changed:** Product detail and card Add to RFQ buttons remain disabled with a
  preparation label until their click handler and stored list are ready. Direct quote and product
  navigation links remain usable during that period.
- **Data Changed:** None. **Visual Changes:** The pending button uses the established disabled style.
  **SEO Impact:** No route, metadata, structured data or sitemap change.
- **Validation:** A read-only production browser negative control at 390px observed an enabled
  pre-hydration button; clicking it left the stored list and count empty after hydration. The local
  production build, lint, typecheck, RFQ unit tests, performance budget, secret scan and delayed
  browser tests at 390px and 1440px passed. Browser tests covered both product detail and category
  card, stored selection on the RFQ page and zero real RFQ POSTs. The full public hydration suite
  passed 120/120 delayed-module loads with zero page errors. Local product-detail checks at 360px,
  390px, 768px, 1024px, 1280px and 1440px found no overflow or page errors; mobile and desktop
  screenshots confirmed the disabled state and usable direct quote link.
- **Known Issues:** Formal CI, production deployment and live positive control remain pending. This
  change does not prove provider or mailbox delivery; the old no-reference attempt is still unknown.
- **Reusable Knowledge Added:** A server-rendered client button must not offer an action before its
  event handler is attached. Keep a native link available for the buyer while it initializes.
- **Deployment:** Local candidate only; no public-site mutation yet. The owner's standing
  `始终授权` instruction is applied to this narrowly scoped branch, PR, `main` merge and
  `www.arcfortweld.com` deployment after green CI. It does not cover DNS, provider settings,
  a paid service or a real RFQ submission.
- **Next Recommended Action:** Complete release QA, pass PR and main CI, then verify the exact
  production button state with delayed scripts and no RFQ POST.

## 2026-11-15 - Activate The Existing Private Sales Action Ledger

- **Task:** Apply the owner's explicit authorization to upgrade the existing private sales ledger
  after owner-confirmed mobile buyer/sales receipt and matching attachment evidence.
- **Files Changed:** This local log; the existing private Google Sheet's Read Me, RFQ Ledger,
  Summary and new Action Queue. Ignored execution receipts and blank-state snapshots remain local.
  The private file identifier and populated buyer records are not published in this log.
- **Components Changed:** No website component. **Data Changed:** Four action fields, 500-row
  derived UTC/action-state formulas and planned Beijing-time validation, non-test summary counts
  and duplicate-reference check. The owner is responsible; future operations use Beijing time,
  Monday-Saturday. No inquiry rows or actual-event timestamps were inserted.
- **Visual Changes:** Reused existing header styles, set the new column widths and warning-only
  formula protections, and fitted only the added instruction rows. **SEO Impact:** None.
- **Validation:** The reviewed 44-request batch applied once. Independent native readback verified
  1,000 relative-row formulas, 58 final content/anchor cells, 4,500 preserved constraints, 500 new
  date validators, eight zero metrics, empty queue, original headers, date formats, widths, UTC
  storage, MINUTE recalculation setting and owner-only access. Four instruction literals were
  subsequently clarified after a fresh read exposed cached reference clocks; exact readback passed.
- **Known Issues:** API reference clocks remained cached for more than eight minutes despite the
  MINUTE setting; they are not verified background reminders or actual event timestamps. Read Me
  now requires reliable event clocks and manual deadline review. Populated-lead behavior is tested
  only with local synthetic cases; no fake sales rows were added. Export-renderer formula results
  differ from native Google calculation and are not calculation evidence. Unknown historical RFQ
  times remain unknown; zero entered rows do not prove zero inquiries.
- **Reusable Knowledge Added:** The private Read Me now defines actual ownership, future operating
  calendar, action/deadline entry, internal-test exclusion and cached-clock handling.
- **Deployment:** Existing private Sheet updated in place; no website deployment, repository push,
  email send, DNS/provider or sharing change. This repository entry is a local execution record.
- **Next Recommended Action:** Use the real sales inbox at least twice each operating day; register
  actual inquiries with an owner, specific next action and Beijing-time plan, and record only
  observed first replies, quotations and outcomes.

## 2026-11-15 - Restore Reproducible Factory Evidence Handoff

- **Task:** Restore the missing reviewer-workbook delivery path from the existing governed intake
  CSVs and align repository sales instructions with the activated private ledger.
- **Files Changed:** New isolated `scripts/evidence-workbooks/` generator, independent verifier and
  pinned requirements; the quality workflow and Python-cache ignore rules; factory/Airtable
  handoffs, sales playbook and empty ledger header, targeted Goal/execution-plan updates, dated
  sales/product knowledge and this log. This batch also retains the preceding local-only sales
  activation entry as a dated record of that completed private-tool task.
- **Components Changed:** No public website component. **Data Changed:** No canonical product,
  technical, media or compatibility value. Generated private files contain 139 preserved 15AK
  request rows and four separate CT0006 rows, with stable IDs and original pending evidence states.
  Internal notes are omitted. The empty sales CSV now has the same 18 headers as the private ledger.
- **Visual Changes:** Chinese-first reviewer instructions, source/input colors, freeze panes,
  filters, date/status controls and wrapped source guidance in the generated workbooks only.
  **SEO Impact:** No public URL, metadata, page, sitemap or indexing change.
- **Validation:** Independent XLSX readback checks every exported source cell, state, row ID,
  manifest/source hash, source/input edit guard and native validation; repeat generation with the
  same source/date is byte-identical. Separate read-only connected checks found no newly approved
  product evidence; GSC Wizard access returned subscription-required without a current baseline.
- **Known Issues:** No factory response, exact original photo or rights approval was supplied.
  Filling reviewer fields does not confirm facts or authorize publication/quotation. CT0006 and
  the P0 image-priority queue do not redefine four-product 15AK membership. The sales reference
  clock may cache; deadline review remains manual. Current GSC data is unavailable through the
  blocked connector, and historical data was not relabelled as current.
- **Reusable Knowledge Added:** The dated handoff records owner/calendar, cached-clock handling,
  separate product queues and current search-access scope. The generator and independent verifier
  make the private review package reproducible without a database or external write.
- **Deployment:** Repository tooling/documentation batch only. Private XLSX files stay in ignored
  `outputs/`; no public product approval, buyer data, email send, DNS, provider or sharing change.
- **Next Recommended Action:** Give the private files to the actual factory/product reviewer and
  obtain exact-SKU source evidence, original images, rights basis and reviewer/date; reconcile
  returned rows by stable ID before any canonical promotion.

## 2026-11-29 - Refine Homepage And RFQ Visual Hierarchy

- **Task:** Improve homepage product visibility and mobile action hierarchy, and reduce the shared
  RFQ form's empty-state framing while preserving reliable interaction.
- **Files Changed:** `components/home/HomeHero.tsx`, `app/(public)/rfq/RfqForm.tsx`,
  `docs/DESIGN_SYSTEM.md`, the dated home/RFQ decision, the original-image priority handoff and this
  log. **Components Changed:** Directional desktop hero overlay, protected representative caption,
  existing sticky-contact visibility marker, compact readiness/help row, empty selection and
  optional-starter presentation. Populated line controls remain in place.
- **Data Changed:** No canonical product, specification, compatibility, image, company, policy or
  evidence record. No URL, metadata, RFQ API/provider, analytics, permissions or dependency change.
- **Visual Changes:** Products remain clearer on the hero's right; mobile hero actions hand off to
  the fixed contact bar after leaving the viewport. The ready form uses fewer framed blocks, with
  matching preparing/ready geometry, direct fallback links and an explicit no-JavaScript message.
  Empty-list mutation feedback remains readable against the light surface.
- **SEO Impact:** Existing URLs, one-H1 hierarchy, canonical metadata, schema, links and image
  evidence projections are preserved. Static SEO, built-link, image and snippet checks pass.
- **Validation:** Production build, lint, full types, performance budget, RFQ domain/email/deadline
  and product-identification tests, the unchanged complete RFQ browser regression, and nine focused
  local Chromium groups pass. Responsive review covers 360/390/768/1024/1280/1440px, mobile
  scroll/SPA/history handoff, stable delayed hydration, disabled JavaScript, keyboard, selected
  products, attachments, shared Contact/Distributor forms and synthetic pending/error/success.
  No real RFQ was sent. The final source/command and screenshot receipts are retained privately.
- **Known Issues:** Emulated phone sizes are not actual owner-phone acceptance or measured conversion
  gains. Current family images and site representative visuals retain their original evidence and
  rights gaps; no image was replaced or approved. GA4, DMARC and current GSC remain independent
  existing gaps. Homepage featured-product rhythm and mobile catalog density remain separate batches.
- **Reusable Knowledge Added:** The dated decision and design-system additions define stable
  readiness geometry and hero/contact-bar handoff. The Chinese image-priority handoff links six
  exact SKUs to existing collection records, with CT0006 kept outside the 15AK exact-product queue.
- **Deployment:** Candidate release is prepared for the existing GitHub repository through PR/CI to
  `main` and the existing `www.arcfortweld.com` deployment under the owner's standing authorization.
  The exact PR, commit, CI and live-verification results belong to the release receipt; this entry
  does not itself assert production completion.
- **Next Recommended Action:** Obtain the first CT0004 original-image/identity/rights package, then
  use the same governed process for the remaining priority photos before changing product media.

## 2026-11-30 - Compact The Product Center Mobile Catalog

- **Task:** Reduce the Product Center's long single-column mobile catalog while preserving product
  identity, evidence wording and the existing larger-screen presentation.
- **Files Changed:** `app/(public)/products/page.tsx`, `components/content/ProductGrid.tsx`,
  `ProductCard.tsx`, `ProductVisual.tsx`, `docs/DESIGN_SYSTEM.md`, the dated mobile-catalog decision
  and this log. **Components Changed:** Explicit `catalogCompact` variant, mobile two-column grid,
  readable full SKU values, correctly scoped responsive image sizes and explicit restored line-height.
- **Data Changed:** No canonical product, technical, compatibility, media, company or commercial
  record; no source image, public URL, metadata/schema, RFQ item payload, API or provider change.
- **Visual Changes:** `/products` uses compact two-column cards below 640px with 16px titles, 14px
  full SKU values and complete reference captions. Selection values and public notes remain one
  group, retained in SSR and restored together from 640px. The normal catalog and featured variants
  preserve their prior behavior; catalog desktop image requests keep 30vw rather than a four-column
  featured grid's 22vw. Larger-screen title/SKU line-heights explicitly restore 25px/20px.
- **SEO Impact:** Search/category/page results, twelve product identities and links, total counts,
  pagination, canonical/noindex behavior and evidence projections are preserved. No indexed buyer
  content or qualification was removed from server-rendered markup.
- **Validation:** Production build, lint, full types, product search, public image-presentation and
  identification tests, SEO/link/image/snippet audits, performance and final secret scan pass.
  Independent browser QA passed eight widths including 639/640px, eighteen data/geometry comparisons,
  seven interaction groups and four unchanged-home/category control views. Local synthetic tests
  cover filter/GET/SPA/pagination, keyboard, delayed hydration and persisted Add-to-RFQ handoff, with
  zero actual network writes. The two initial responsive line-height discrepancies were corrected
  before release; final comparison uses the new source hash and keeps the failed attempt separate.
- **Measured Scope:** At 390px the first catalog grid fell from 8,120px to 2,598px (68% less);
  the entire page fell from 14,466px to 8,944px (about 38% less). These are browser-emulation layout
  measurements, not physical-phone acceptance, load-time gains or conversion results.
- **Known Issues:** Exact-product original images and website-use evidence remain pending. Existing
  reference images and their labels are retained. Homepage featured-product curation remains a
  separate batch; wider ecosystem evidence gaps are not promoted by this presentation work.
- **Reusable Knowledge Added:** The dated decision documents opt-in compact catalogs, paired public
  qualifications, breakpoint image sizing and responsive font-size/line-height restoration.
- **Deployment:** Candidate is prepared for the existing repository's PR/CI/main/production workflow
  under continuing owner authorization. Exact CI and live outcomes belong in the release receipt;
  this entry does not independently assert production completion.
- **Next Recommended Action:** Obtain the first CT0004 original-image/identity/rights package and
  complete the existing media workflow before replacing family-reference photos.

## 2026-12-02 - Improve Homepage Featured Browsing And Image Sizing

- **Task:** Present a broader initial product choice and correct the featured grid's intermediate
  image-size hint without changing the existing eight-product set.
- **Files Changed:** `lib/content/featured-products.ts`, `components/content/ProductVisual.tsx`,
  `docs/DESIGN_SYSTEM.md`, the dated featured-order/image-sizes decision and this log.
- **Components Changed:** Homepage selection order and the featured-only `denseMobile` image-size
  branch. Shared card/grid styling, title/SKU typography, image framing and actions are retained.
- **Data Changed:** No canonical product, technical, compatibility, media, company or commercial
  record. The same eight active products and source images remain; first four span MIG/MAG, TIG,
  plasma and equipment, and first six span all six existing categories. This is browsing order,
  not a sales, availability, evidence or compatibility ranking.
- **Visual Changes:** Different product processes appear earlier in the mobile and desktop grid.
  At 1024-1279px the featured image hint is 30vw for three columns, retaining 46vw for two columns
  and 22vw for four. Padding, aspect ratio, original geometry and reference captions are unchanged.
- **SEO Impact:** No URL, metadata, schema, sitemap, robots or indexability change; the same eight
  canonical product links remain. SEO/link/image/snippet checks pass.
- **Validation:** Production build, lint, full types, image readiness/presentation, product
  identification, SEO/link/image/snippet audits and performance pass. Saved browser captures cover
  ten widths including 639/640, 1023/1024 and 1279/1280px plus catalog/category controls. Four focused
  synthetic interaction groups pass exact metadata for all eight products, RFQ persistence and
  quantity/reference handoff, independent removal, hero/contact-bar behavior and desktop keyboard
  access. No real RFQ was submitted; exact candidate, comparison and release gates remain in the
  private release receipts.
- **Known Issues:** All featured images retain their existing family-reference state; exact-product
  originals, identity and website-use evidence remain pending. Browser emulation is not actual
  phone acceptance or measured conversion/speed improvement. GA4, DMARC and current GSC evidence
  remain separate existing gaps.
- **Reusable Knowledge Added:** The dated decision and design-system addition retain broad early
  category coverage and matching two/three/four-column image hints without weakening evidence.
- **Deployment:** Candidate uses the existing repository PR/CI/main/production workflow under the
  owner's continuing authorization. Exact remote CI and live outcomes belong in the release receipt;
  this entry does not independently claim production completion.
- **Next Recommended Action:** Complete exact-candidate release QA, PR/main CI and live verification,
  then obtain the CT0004 first-original/identity/rights package before replacing reference images.

## 2026-12-03 - Preserve RFQ Drafts When Applying Quick Starters

- **Task:** Keep repeat starter taps from duplicating requirements and prevent a starter from
  pushing the combined product requirements over the existing submission limit.
- **Files Changed:** `app/(public)/rfq/RfqForm.tsx`, `lib/rfq-quick-template.ts`,
  `scripts/test-rfq-constraints.ts`, `scripts/test-rfq-form-browser.ts` and this log.
- **Components Changed:** Shared RFQ form used by RFQ, Contact and Distributor Supply. Existing
  product/SKU text, entered quantity and notes remain editable. The existing field error explains
  a capacity rejection without modifying the draft.
- **Data Changed:** No product, compatibility, customer, provider or other production data.
- **SEO Impact:** No change to public URLs, metadata, canonical tags, sitemap or structured data.
- **Reusable Knowledge Added:** A starter is an idempotent editable paragraph, not a replacement
  for buyer text; measure its proposed addition against the combined requirements including selected
  product lines.
- **Validation:** Production build, typecheck, targeted lint, RFQ unit tests, SEO and internal
  link audits, and isolated 390px/1440px browser checks passed. Browser checks blocked all POSTs.
- **Known Issues:** No real RFQ or inbox placement was tested by this change.
- **Deployment:** Local release candidate only; no push, merge or deployment by this work.
- **Next Recommended Action:** Review and, once approved, run repository CI before release;
  after release, verify the same buyer interaction on mobile without sending an inquiry.

## 2026-12-03 - Refine The Dedicated RFQ Page Hierarchy

- **Task:** Make the dedicated public inquiry page easier to scan on mobile and desktop.
- **Files Changed:** `app/(public)/rfq/page.tsx` and this log.
- **Visual Changes:** Compact industrial-brand introduction, clearer form heading, a grouped buyer
  checklist, and labelled desktop contact alternatives. The form remains the main action.
- **Data Changed:** No product records, technical claims, commercial terms, form fields or lead data.
- **SEO Impact:** No route, heading identity, canonical metadata, sitemap or structured-data change.
- **Reusable Knowledge Added:** Keep page-level visual hierarchy separate from shared form hydration and
  submission behavior; benchmark the position of the first field across widths.
- **Validation:** Production build and targeted lint passed. A local buyer path at 320, 390, 768 and
  1440px preserved product and quantity prefill, with no overflow, script error or POST.
- **Known Issues:** Browser emulation is not acceptance on an actual buyer phone; no live RFQ was sent.
- **Deployment:** Local candidate only.
- **Next Recommended Action:** Verify and approve this scoped batch through the normal PR and CI workflow.

## 2026-12-03 - Add A Buyer Fit Check To The Existing CT0004 Page

- **Task:** Help buyers identify an installed contact tip before requesting a quote on the existing
  CT0004 listing. This is a buying guide change, not publication of a new or newly verified SKU.
- **Files Changed:** Contact-tip-fit checklist component, shared product template, RFQ browser test,
  and this changelog. The checklist is selected by the exact CT0004 SKU only.
- **Data Changed:** None. The existing product family photo stays labelled as reference. No new
  dimensions, material grades, cross-references, price, lead time, stock or fit claims.
- **SEO Impact:** No public URL, canonical, sitemap, structured-data or metadata change.
- **Reusable Knowledge Added:** Ask for wire identification, a view and dimensions of the actual tip,
  and the installed torch or holder reference separately. Manufacturer parts lists can document
  their products but cannot verify an ArcFort Weld SKU or substitute for that product's evidence.
- **Next Recommended Action:** Validate the scoped UI and maintain exact-product evidence gates for
  any future specification or media changes.

## 2026-12-03 - Extend The 15AK Fit Check To The First Product Batch

- **Task:** Continue the CT0004 buying-guide pattern for the existing AF-MIG-CT-0005 contact tip,
  AF-MIG-TH-0007 holder and AF-MIG-GN-0008 nozzle without upgrading any product evidence.
- **Files Changed:** `lib/content/product-fit-check.ts`, a shared product-fit checklist,
  the ProductDetailTemplate, the existing RFQ browser test, and this log.
- **Data Changed:** No canonical product, compatibility, image or commercial record changed.
  The new copy only tells buyers which existing part details to provide.
- **SEO Impact:** Same URLs, canonical tags, structured data, sitemap and index eligibility.
- **Known Issues:** Technical facts and media remain at their existing verification levels.
  CT0006 is outside the four-SKU group and receives no new checklist.
- **Reusable Knowledge Added:** Keep the common component and choose prompts by exact SKU:
  wire and thread for a tip, mating ends and seating shape for a holder, and opening/attachment evidence
  for a nozzle.
- **Next Recommended Action:** Release this candidate only after the original CT0004 guide is
  verified in production and exact-commit repository and preview checks pass.

## 2026-12-03 — Homepage part search and Product Center finder

- **Task and files:** Updated `components/home/HomeHero.tsx` with a native search form and category
  shortcut. In `app/(public)/products/page.tsx`, the mobile finder now precedes sourcing help,
  with a direct link to the existing AF-MIG-CT-0005 fit check. Extended
  `scripts/test-rfq-form-browser.ts` and recorded the change here.
- **Data and SEO:** Reused the existing catalog query, category pages, product URL, image and RFQ
  draft. Search result indexing, canonical tags, sitemap and product records retain their existing behavior.
- **Validation:** Local production build, lint, full types, search and RFQ identification tests,
  internal links, SEO, secret scan and performance budgets passed. Chromium at 390px and 1440px
  followed the home search through the fit check to the populated RFQ, recovered from an empty
  result and opened the TIG category. Home and Product Center had no horizontal overflow at
  360, 390, 768, 1024 and 1440px.
- **Known limits:** Browser emulation only. Production, physical devices, mail delivery and sales
  follow-up are outside this local acceptance.
- **Reusable knowledge:** The homepage GET form uses the catalog's existing q parameter and result
  anchor. The local browser regression checks the SKU inside the RFQ field after navigation.
- **Next recommended action:** Prioritize catalog terminology and links using verified part evidence
  and search demand, then test distributor intake and internal quote follow-up.

## 2026-12-08 - Capture The Framework Refresh-Rejection Signal

- **Task:** Repair a test-diagnostic blind spot while retaining the unresolved private Console
  document refresh issue as a separate application investigation.
- **Files Changed:** `scripts/console/document-refresh-observer.ts`, its focused regression test,
  `knowledge-base/technical/console-validation-reproducibility.md`, the dated signal decision and
  this append-only log. **Components Changed:** No application component; test-side category only.
- **Data Changed:** No canonical, hosted, product, technical, compatibility, rights or company
  record. No provider/account, runtime dependency, schema, application navigation or public route
  change. Synthetic persisted-file references remain in a disposable local fixture.
- **Visual Changes / SEO Impact:** None. Existing public and private application sources, image
  bytes, metadata/schema, RFQ behavior and publication gates are preserved.
- **Observed Boundary:** Locked Next 15.5.22 logs exact `REFRESH FAILED` at log level when it rejects
  a non-root Flight patch and retains prior state. The old observer ignored that level. Capture
  only the exact signature as `router_refresh_rejected`; ordinary logs and private text remain
  excluded. The eight-event cap, omission counts, frozen snapshots and stop/cleanup behavior stay.
- **Validation:** The unchanged observer's counterexample fails as expected; focused regressions
  pass exact/near-match, private prefix/suffix, unavailable metadata, cap, freeze and stop checks.
  The controlled production fixture uses unchanged actual document form/hook/session/parser,
  Playwright 1.62.1 and pinned Chromium 151.0.7922.34. Healthy and independent fresh healthy controls
  show the second row. One deliberate non-root response retains the old table through the unchanged
  15-second row wait (15,001 ms observed), emits the real framework marker and is captured only by
  the patched observer. Root build, lint, types and acceptance/authority guards pass; final exact
  command, performance, formatting and secret evidence belongs to the private candidate receipt.
- **Evidence Limits:** Six upstream RSC200 body reads are separate from three observed second-
  refresh browser terminal outcomes: two finished, one aborted. First-reference terminal outcomes
  were not collected. The corrected initial summary and preliminary/setup attempts are retained.
  Generated fixture sources were moved outside the application check scope, with source archives
  and hashes preserved; no check exclusions were added. An initial guard process was blocked by
  sandbox child-process permission and passed with the required execution permission, unchanged.
- **Known Issues:** This is a controlled mechanism and diagnostic repair, not a reproduction of the
  historical native cause or a runtime refresh fix. Native Auth/RLS/Storage and full-workflow
  acceptance remain separate. Marker presence is page/window-level, not a request identifier;
  absence does not prove a healthy refresh. Original photo, current acquisition measurement and
  broader Console/public-data readiness gaps retain their existing status.
- **Reusable Knowledge Added:** The dated decision and reproducibility addition retain the exact
  log signature, bounded interpretation, actual framework/browser proof and callback/transport
  limitations. No row assertion, deadline, command/write sequence or reload workaround is changed.
- **Deployment:** Candidate targets the existing repository's PR/CI/main workflow under continuing
  owner authorization. Exact native CI and existing production deployment results are recorded
  separately; this entry does not claim release completion or application repair.
- **Next Recommended Action:** Validate the exact diagnostic candidate in the existing complete
  native workflow, then use any future correlated failure to locate the server-patch/reducer
  boundary before changing application refresh behavior.

## 2026-12-24 — Minimize campaign data before analytics activation

- **Task** Prepare an isolated candidate on the purchasing preview base 2628217. A synthetic
  11-digit label survived in the analytics location. Queueing also used arrays instead of
  the Arguments objects in the Google tag example.
- **Files Changed** `lib/source-attribution.ts`, `components/AnalyticsTracker.tsx`,
  `scripts/test-promotion-attribution.ts` and this log.
- **Data Changed** Future reads of the five campaign fields reject labels with seven or more
  consecutive digits after removing allowed hyphens and underscores. This applies to analytics
  locations and sanitized RFQ context, including values read from an older session. The snapshot
  replacement rule stays unchanged. No stored records, products or provider settings changed.
- **SEO Impact** No route, content, visible layout, indexability or schema edits. All nine
  campaign links retain their UTM labels. The 81 comparable static HTML pages matched the base
  on text, links, accessibility labels and selected metadata and schema checks.
- **Validation** The synthetic numeric case failed on the base and passed after the fix.
  Promotion, RFQ, build, lint, type, performance budget and secret checks passed. Ten isolated
  Chromium/WebKit consent scenarios exercised the React tracker and four mobile purchase flows
  passed against a local build. No Google script was loaded or real inquiry sent in these checks.
- **Known Issues** Long numeric campaign IDs and date-only labels can be dropped. Use short
  public labels. This heuristic cannot identify all personal data. Actual Google collection,
  hosted mobile acceptance and release remain unverified. Analytics stays unconfigured.
- **Reusable Knowledge Added** The regression covers numeric separators, URL-decoded input,
  older session metadata and existing promotion links. The queue follows the
  [Google tag setup example](https://developers.google.com/tag-platform/gtagjs/configure).
  Existing consent requirements and the 2026-11-25 snapshot decision remain in effect.
- **Next Recommended Action** Review the isolated patch separately from the purchasing preview.
  Verify approved events and redaction in a dedicated GA4 test stream before enabling production.
  Revert this scoped change alone if campaign attribution or the inquiry path regresses.

## 2027-01-01 — Illustrated part requests for a torch switch and a spot electrode

- **Task** Let buyers specify the part they need when a disputed photograph is withheld.
- **Files Changed** Added `PartInquiryChoices`. Updated the product detail template, overview,
  gallery and photo guide, both product identification modules, and the identification, RFQ
  browser and public hydration tests. Updated the external reference list, source audit,
  image governance guidance and this log.
- **Data Changed** Six English choices and six unanswered prompts for AF-MIG-MS-0032 and
  AF-CON-SE-0040. REF-08 records an external MIG nozzle section for offline identification.
  It remains blocked. No external image files, technical facts, compatibility, catalog entries,
  approvals or site settings changed.
- **Visual Changes** Three illustrated links per guide with a visible disclaimer and the
  existing requests for photos. Each selection opens an editable RFQ with quantity and country
  blank. The ordinary quote, email and chat prompts remain unchanged.
- **SEO Impact** The two guides stay outside snippets. No URL or structured data changes.
  Checked the 40 canonical product pages and the six special links in rendered HTML. All 30
  displayed family references stay out of product search imagery.
- **Validation** Product, image, technical, compatibility, search, RFQ, build, performance,
  SEO, lint, type and secret checks passed locally. The two guides passed layout checks at
  seven widths from 320 to 1440 px. All six choices matched their drafts on touch and keyboard.
  The RFQ browser suite passed. A targeted rerun also checked the visible product name,
  complete SKU, icon and accessible link name for every choice at 390 and 1440 px.
  Public hydration passed 120 delayed loads and the navigation, gallery, finder, precision
  and saved-list scenarios. The guides retained the expected links without JavaScript.
- **Known Issues** No approved exact product photographs. Thirteen main images are withheld.
  Reusable examples cannot verify a model or connection. One additional mobile run of the
  saved contact tip scenario timed out waiting for a quantity error. The full suite, both widths on the
  targeted rerun and three fresh mobile quantity checks passed. Cause unconfirmed.
- **Reusable Knowledge Added** Keep drawings in the interface and validate the SKU and empty
  question before inserting the buyer's selection. Verify the editable text and reference card.
- **Deployment** Local candidate only. No production request was sent.
- **Next Recommended Action** Review the two illustrated guides for release. Maintain both holds
  until the matching original pictures, item identification and website rights are verified.
