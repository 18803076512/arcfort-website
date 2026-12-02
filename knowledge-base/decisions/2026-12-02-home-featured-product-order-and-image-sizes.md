# Homepage Featured Order And Responsive Image Sizes

Date: 2026-12-02. Scope: the existing eight homepage featured products and their image-size hint.
This follows the [homepage visual refinement](2026-11-29-home-hero-and-rfq-visual-refinement.md)
and preserves the [compact catalog contract](2026-11-30-product-center-mobile-catalog-density.md).

## Observed Friction

The current eight featured products already cover six categories and use eight different image
files. There is no duplicate-SKU or duplicate-image defect in this set. The first two products are
both MIG/MAG, while the equipment example appears last. Moving across processes earlier gives
buyers a broader initial browsing choice without adding products or changing their facts.

The featured grid becomes three columns from 1024px, but its image `sizes` remains 46vw until
1280px. That hint describes a two-column slot and can request a larger optimized image than the
three-column presentation needs. The image source and rendered geometry need no change.

## Decision

Keep the same eight products and arrange them as MIG/MAG Welding Torch, TIG Ceramic Cup #5,
Plasma Electrode, Wire Feeder, Electrode Holder, Ground Clamp, MIG Swan Neck and Plasma Nozzle.
The first four span MIG/MAG, TIG, plasma and equipment; the first six span all six current
categories. This order is editorial browsing support, not a best-seller, availability, technical
approval or compatibility claim. Stable identity continues to come from the canonical product
adapter; selection remains in `lib/content/featured-products.ts`.

Add the 1024px/30vw branch to the featured image hint, between 1280px/22vw and 640px/46vw. Keep
the existing image files, quality, `object-contain`, padding, square framing and disclosure labels.
Only featured cards pass `denseMobile` to `ProductVisual`; catalog, compact catalog and product
detail size hints retain their existing contracts.

## Validation And Boundaries

Check the exact eight SKU/title/link/image identities, new order and category coverage; the same
product set and source bytes must be preserved. Inspect responsive breakpoints including
639/640, 1023/1024 and 1279/1280px, image requests, disclosure readability and usable actions.
Compare unaffected catalog/category and homepage sections. New row groupings can legitimately
change row height, so do not treat equal old featured-section height as an acceptance requirement.

Exercise local Add-to-RFQ persistence and product handoff without a real inquiry. Run applicable
build, lint, full types, image/identification, SEO, performance and secret checks. Independent
release QA binds the exact candidate; PR/main CI and actual production/live evidence remain
separate release receipts.

No product, technical, compatibility, media-rights, publication, company, commercial, public URL,
metadata/schema, provider, analytics or dependency record changes. Family images remain
`legacy_reference`; original photos, exact identity and website-use evidence remain pending.
The private CT0004 first-photo handoff does not approve an image or enlarge the 15AK scope.

The owner's continuing session authorization covers this routine PR/main/production workflow in
`18803076512/arcfort-website` and `www.arcfortweld.com`. It does not authorize new providers,
account changes or evidence promotion. If this batch regresses browsing or RFQ handoff, revert its
scoped commit through the existing review workflow while preserving source evidence.
