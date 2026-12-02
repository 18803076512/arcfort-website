# Product Center Mobile Catalog Density

Date: 2026-11-30. Scope: an explicit compact Product Center catalog below 640px. This follows the
[home/RFQ visual refinement](2026-11-29-home-hero-and-rfq-visual-refinement.md), released in PR177,
and retains the [public qualification rules](2026-11-25-public-product-qualifications.md).

## Observed Friction And Chosen Scope

Read-only live Chromium baseline at six widths found twelve single-column cards on the Product
Center's mobile first page. At 390px its catalog grid occupied 8,120px within a 14,466px page. These
are dated browser-emulation measurements, not physical-phone acceptance or conversion metrics.
Three contact-tip variants also retain the same labelled family image; density does not solve
the missing exact-product photography.

Use an explicit `catalogCompact` variant on `/products`, including its existing search and
pagination results. Reuse the existing compact-card presentation, with 16px names, full 14px SKU
values and usable View/Add-to-RFQ controls. Keep image-reference captions visible and allow natural
wrapping; retain original image bytes, object-contain framing and evidence states.

Keep the standard catalog and featured variants' existing behavior. At 640px and above, restore the
ordinary catalog typography, title minimum height, padding, selection rows and grid. Do not apply
the compact Product Center choice to every category page or change homepage curation in this batch.

## Evidence And Responsive Contracts

- A technical selection value and its qualification note remain one group. Below 640px the compact
  card hides that group, as the existing featured treatment does; both remain in SSR markup and
  reappear together at larger widths. Product names, SKU, reference-image labels and detail links
  remain visible. This does not turn any catalog value into a confirmed specification.
- Keep complete public notes from the governed presentation adapter; never substitute internal
  evidence notes, truncate a qualification to imply certainty, or hide only the note.
- Separate card density from image delivery width. A catalog uses three desktop columns while a
  featured grid can use four, so the compact catalog supplies its own image `sizes`: 30vw from
  1024px and 46vw below that. Existing catalog image padding and the featured image contract stay
  unchanged. Smaller mobile image requests do not establish exact identity or image-use rights.
- Preserve every result's SKU, title, URL, order, reference caption and product-to-RFQ data. Keep
  query/category filters, pagination, total results, no-results guidance, canonical URLs, robots
  and structured-data behavior unchanged.

The [original-photo priority handoff](../../docs/operations/visual-image-priorities-2026-11-29.md)
remains the owner input for image quality. No product, image, compatibility, company, commercial,
analytics, provider or account evidence is changed by this presentation variant.

## Validation And Reversal

Compare the live baseline and local production build at 360/390/768/1024/1280/1440px, plus a
639/640px breakpoint check. Verify readable names/SKUs/captions, no clipped content or horizontal
overflow, matching twelve result identities, paired value/note visibility and unchanged larger-grid
geometry. Check default category and homepage cards, filters, pagination, empty results, keyboard,
delayed hydration and Add-to-RFQ persistence with local synthetic state only.

Check line-height as well as font-size: responsive text-size utilities can override a base leading
utility. The dated regular-catalog baseline has 25px title and 20px SKU line-heights from 640px;
restore both explicitly. A fixed title minimum height can hide that typography drift, while a
four-pixel SKU-row change propagates across every catalog row.

Run applicable build, lint, full types, product search/image-presentation/identification, SEO,
performance and secret checks. Bind the candidate to independent release QA, exact-head PR CI and
the existing main/production workflow under the owner's continuing authorization. Verify the live
result read-only after deployment; no new real inquiry is required for this card layout change.

If readability, governance labels, larger-screen layouts or RFQ context regress, revert this scoped
variant through the same release workflow while preserving the canonical data and prior release.
