# Home Hero And RFQ Visual Refinement

Date: 2026-11-29. Scope: the existing homepage hero, its mobile contact-bar handoff and the shared
RFQ form's readiness, empty-list and starter presentation. This supplements the
[2026-11-17 mobile hierarchy decision](2026-11-17-mobile-product-and-rfq-hierarchy.md); it does not
replace its product identity, populated-line, image-evidence or RFQ contracts.

## Observed Buyer Friction

The desktop homepage's uniform dark overlay also obscured the product area. On mobile, hero
actions and the fixed Quote/WhatsApp bar appeared together. The ready notice, zero-item selection
card and optional starters added three framed blocks before the first RFQ input.

The dated read-only review covered homepage, product center, one product detail and RFQ at desktop
and mobile sizes. It identified presentation opportunities, not measured conversion improvement.
Mobile screenshots are browser emulation, not owner acceptance on a physical phone.

## Chosen Treatment

- Keep the existing hero image, headline, copy, links and representative-image label. Use a
  directional desktop overlay to protect text and reveal more of the right-hand products. Retain
  a dark small-screen treatment and protect the caption with a bottom gradient.
- Reuse the existing sticky-contact intersection contract on the hero action container. Show the
  fixed bar again when the hero actions leave the viewport, including on return navigation.
- Present ready-form help as a compact line rather than another status card. Keep the complete
  readiness announcement available to assistive technology, retain pre-hydration disabling, and
  keep contact alternatives visible before JavaScript becomes interactive.
- Keep readiness geometry stable. A compact ready notice must not shrink a taller preparing block
  while a buyer is looking at the form. Retain the existing delayed-hydration test requiring the
  visible name field and scroll position to remain stable; do not loosen it to accommodate a
  visual change. An explicit `noscript` explanation preserves the no-JavaScript fallback.
- Keep the empty selected-list summary and optional starters visually quiet. Preserve the
  selected-products section identity and accessible heading, all populated line-item controls,
  list-mutation feedback, validation, attachments, attempt references and delivery outcomes.
- Make empty-list mutation feedback readable on its light background; preserve the existing
  feedback contrast for populated dark lists.

Detailed reusable rules remain in [the design system](../../docs/DESIGN_SYSTEM.md).

## Evidence And Release Boundaries

No product or company image is replaced or promoted. Existing family-reference and representative
labels remain. The [original-image priority handoff](../../docs/operations/visual-image-priorities-2026-11-29.md)
links collection work to the existing governed intake; it does not supply missing original files,
identity, rights or approval. CT0006 remains separate from the 15AK exact-product queue.

No public URL, canonical metadata, structured data, product facts, commercial terms, RFQ API,
provider, storage, analytics or account configuration changes. Homepage featured-selection and
catalog-density work remain separate controlled batches.

Run the existing RFQ browser regression, including delayed and disabled JavaScript and shared
Contact/Distributor forms; verify six responsive widths, keyboard controls, hero/contact-bar
handoff, populated selections and local synthetic pending/error/success outcomes. Run the applicable
build, lint, types, SEO, performance and secret checks. Store exact candidate, screenshots and live
verification in non-public release artifacts. No new real RFQ is needed for a presentation change.

The owner's standing session authorization covers routine work through a PR to
`18803076512/arcfort-website` `main` and its existing `www.arcfortweld.com` deployment. It does not
cover new provider, DNS, billing, access or product-evidence changes. Release QA judges this exact
candidate; old evidence gaps are neither newly resolved nor silently promoted by a visual release.

If layout, contact access or RFQ behavior regresses, revert this scoped presentation commit through
the existing release workflow while preserving canonical data and evidence.
