# Product Image Governance

## Public delivery and review storage

Treat `public_path` as an inventory key. Preserve its full spelling in the registry and
triage files. Resolve the filename within the applicable directory using
`scripts/product-image-storage.ts` in offline tooling only.

- Place held, blocked and unassigned files in `data/review/product-images/`. Keep this folder
  outside all public routes, static file copies and client imports. This separation affects the
  website only. It does not change repository access, history or older deployments.
- Place only display-eligible, visibly screened files in `public/images/products/`. Use a flat
  directory with literal ASCII slugs, a supported extension and no symlinks. The current build uses
  the same reviewed IDs to restrict product paths in the image optimizer.
- When withholding a file, preserve the original in review storage, remove any public copies,
  record the display hold and update the visual check list. Give a reviewed replacement a new path.
  Keep approval, exact-model evidence and reviewed bytes separate in every review.
- Run the image inventory and evidence checks below. The npm prebuild step verifies the entire
  public directory and hashes against the displayed assets. After build, `npm run seo:images`
  checks pages, RSC, sitemap, browser JavaScript and CSS for review paths and internal hold text.
  Use a local production server to check both the original and optimized URLs with a clean cache.
  Expect HTTP 200 for display images, HTTP 404 for original review keys and HTTP 400 for their
  optimized URLs. Recheck previous public links separately when an authorized release goes live.

## Purpose

ArcFort Weld product images are buyer evidence, not decoration. This workflow keeps product identity,
image provenance, usage rights and search publication decisions separate from the product CSV so a
file cannot become trusted merely because it exists in `public/images/products/`.

## Canonical Files

- `data/import/products.csv`: product assignment and requested main/gallery paths.
- `data/assets/product-image-assets.csv`: canonical evidence and publication status for each path.
- `data/evidence/local-product-image-triage.csv`: governed review state for files not assigned to a
  canonical product asset.
- `lib/data/product-image-assets.ts`: generated runtime registry; never edit manually.
- `docs/product-image-asset-report.md`: generated replacement and evidence queue.
- `docs/product-image-source-audit.md`: historical source-review notes.

## Local Triage Review Board

Run `npm run images:triage:board` to generate
`output/reports/local-product-image-triage.html`. This ignored, local-only artifact renders every
unassigned candidate with its image, stable candidate ID, visual-family label, priority, rights
state, exact-match state and review status. Reviewers can filter and open the original file without
turning the candidate into a public product asset.

The board deliberately excludes `notes_internal`, cannot write to the CSV and contains no approval
shortcut. Its visual-family labels remain sorting aids only. After reviewing the original and its
supporting evidence, update `data/evidence/local-product-image-triage.csv`, run
`npm run images:triage:validate`, and transfer an approved exact-product file to
`data/assets/product-image-assets.csv` through the controlled replacement workflow.

## Evidence Dimensions

Each asset records separate answers to four questions:

1. Where did the file come from (`source_kind`, source reference and original file)?
2. Who owns or supplied it (`source_owner`, `ownership_status`)?
3. Is its website use approved (`usage_rights_status`)?
4. Does it show the exact SKU or only a product family (`content_match_status`)?

Do not infer one answer from another. A company catalog crop can have traceable provenance but still
need a usage decision and an exact-SKU replacement. A visually correct supplier image can still have
unknown rights. A high-resolution image can still depict the wrong variant.

## Publication States

- `search_eligible`: exact-product image with approved usage basis, known source/owner, reviewer and
  review date.
- `legacy_reference`: pre-existing public reference retained during migration; rights or exact match
  are unresolved.
- `display_only`: bounded buyer-facing reference excluded from search metadata.
- `blocked`: excluded from product cards, galleries and search metadata.

The runtime can retain screened `legacy_reference` images in existing product displays. It excludes
them from search metadata. A visual check cannot approve web rights or establish an exact match.
New assets must not enter through `legacy_reference` as a shortcut.

## Replacement Workflow

1. Confirm the SKU and product family using the physical label, controlled drawing, dimensions or a
   reviewed sample.
2. Collect a dedicated main view plus connection/detail, dimensional and packaging views where they
   help a buyer verify fit.
3. Preserve geometry. Do not alter threads, holes, dimensions, shape, connections or markings.
4. Record the original file, source owner and written/company-owned usage basis.
5. Update the canonical path in the product CSV and its asset-registry row together.
6. Set exact match and approved rights only when evidence supports both.
7. Add reviewer and ISO review date, then move the asset to `search_eligible`.
8. Generate, validate, report, build and visually inspect the affected product family.

## Commands

```bash
npm run products:validate
npm run products:check-images
npm run images:assets:sync
npm run images:assets:generate
npm run images:assets:validate
npm run images:assets:report
npm run images:triage:validate
npm run images:triage:board
npm run seo:audit
npm run build
```

`images:assets:sync` only appends product paths that are missing from the registry and preserves all
existing evidence. A changed main path can intentionally cause an asset-ID conflict; update that
existing row manually so source history is reviewed instead of silently replaced.

## Current Migration Baseline

As of 2026-08-25, the registry covers 46 image references across 43 products. Existing active images
remain `legacy_reference`; the three missing-photo product assets remain `blocked`. No asset has yet
been promoted to company-owned, exact-product and rights-approved `search_eligible` status. Use the
generated report for the live counts and work queue rather than copying these numbers into public
content. The separate triage file covers 73 unassigned local files; all remain rights-unconfirmed and
exact-match unverified.

## 2026-12-30 — Withholding a disputed legacy image

A file can remain registered for audit and be unsuitable for display. The local candidate applies
an extra deny-only rule in `lib/content/product-image-holds.ts`. It cannot approve an image or
promote a draft. The asset register still owns provenance and publication decisions.

| SKU            | Evidence for withholding the existing image                                                                                                                                            | Request for review                                                                         |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| AF-MIG-MS-0032 | The company PDF, page 19, left column, shows the pictured connector. That illustration cannot identify the torch switch.                                                               | Switch front and rear, mounting points and lead termination, plus the physical item label. |
| AF-CON-SE-0040 | The same supplier photograph illustrates AF-PLA-NZ-0008 with different margins. It does not identify a spot welding electrode. Compare the separate series on PDF page 58, right side. | Electrode contact face, side profile, shank and labeled packaging.                         |

The PDF numbers refer to the 58-page public file, counting the cover. A link to the complete
document can point to a family illustration. It grants no rights to extract a new product image.
Keep the general M6 tip reference on PDF page 20 separate from the two tip references on page 8.

For either hold, retain the historical file until the replacement passes the source, rights,
identity and reviewer checks above. Use a distinct path for a new original. Remove a hold only with
the corresponding evidence review. Recheck the menu, gallery, product card, saved list and direct
inquiry on both phone and desktop. Require the built image audit and review the replacement queue.

## 2026-12-31 — Screen for branding before display

Check the complete original, the proposed display version and embedded metadata. Look for
manufacturer names, wordmarks, watermarks, certification marks, packaging, molded emblems and
catalog captions. Hold an unreadable label for clarification. Keep ordinary size and grade markings
when their meaning is clear. Never erase branding or crop it out to imply ownership.

The hold list can deny an existing reference. The CI image presentation test independently compares
each displayed asset ID and its file SHA-256 with `data/evidence/product-image-visual-checks.json`.
This file records the bytes reviewed for visible markings. It confers no publication permission.
A changed hash or a new displayed asset requires fresh inspection, even under the old filename.
After the rights and identity review, update the relevant check manually, then run
`npm run test:image-presentation`, build, and run `npm run seo:images`. Check related cards,
navigation and RFQ previews. Preserve the historical evidence. Use the category equipment icon
only when no equipment photo is eligible.

See [the source audit](../../docs/product-image-source-audit.md) for the separate external
identification references and conditions on reuse. Keep the reference files outside public assets
while exact identity is unresolved.

## 2026-12-31 — Illustrated photo instructions

Use the small line drawings in `components/content/PhotoGuideIcon.tsx` only to help the
buyer frame an existing part. These UI icons carry no manufacturer or scale information.
Keep the example caption and the equivalent text instructions together. Never load an
instruction drawing into the product asset registry, quote preview, structured data or sitemap.
The photo guide follows the image hold. The part questions in
`lib/content/product-identification.ts` stay attached to the complete SKU after a future
approved photo replacement.

Use the full identifier throughout review. For example, AF-CON-WW-0012 and AF-ACC-CC-0012
are different items. Retain any incoming labels in private evidence, then verify a separate
unmarked image, exact-item basis and website-use permission before publication. A checked
box in a local collection worksheet provides no approval.

For AF-MIG-MS-0032 distinguish a standalone control from leads and a plug. For AF-CON-SE-0040
ask for the electrode form before seeking its dimensions. The company catalog shows a family
on page 58. It cannot establish the material of the requested part. Test the public CSV as
well as the on-page record after any change.

## 2027-01-01 — Illustrated choices for an inquiry

An illustration can help a buyer describe what to quote. Keep it within the photo guide
and include a visible text label and illustration disclaimer. Use the complete SKU and
one unfilled part question from the public draft. If either does not match, keep the
ordinary guide. Only a deliberate choice should fill in the part. Leave dimensions,
order quantity and destination open. Preserve the generic quote, email and chat drafts.

Recheck each option by touch and keyboard and compare the editable draft against its
source. A drawing of a connector, nozzle or holder cannot establish the identity of a
switch or electrode. Keep third-party diagrams and their license records separate from
the buyer interface and from eligible product photos.
