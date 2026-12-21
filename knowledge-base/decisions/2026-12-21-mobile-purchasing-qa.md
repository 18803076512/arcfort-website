# Purchasing improvements using the established square AF mark

2026-12-21. Local alternative based on `ebe2f70`. Keep the current square AF
letter tile, orange rule, existing site icon and web manifest. The geometric
AF study is separate and is excluded from this branch. No trademark conclusion
or approval for public use is implied. The narrow-screen defect was observed
on the local geometric study, not established as a live production incident.

## Reproducible checks

- In a touch viewport of 320 by 700, set the root font size to 125%. Open the
  M6 1.0 mm contact tip and add one item to the RFQ list. The previous header
  collapsed the graphic to zero width and the wordmark overlapped the RFQ link
  by 9 CSS pixels. Check both the graphic and the count before and after adding
  the M6 1.2 mm tip. Keep the full home link name even if only the mark fits.
- The checklist grid on distributor and OEM pages previously let a one-line
  download label determine the minimum track width. Children could be clipped
  even with no document-level overflow. Use a constrained single track, allow
  wrapping and check bounds on the controls and the containing card.
- Check both text sizes at 320, 360, 375, 390, 428 and 844 pixels. Include
  portrait and landscape navigation, browser Back and Forward, two list
  entries and the exact single-part AF-MIG-CT-0006 inquiry draft after switching
  sizes. Do not send a live RFQ. A simulated viewport does not verify a phone.
- Preserve product evidence, fitment conditions, catalog URLs and inquiry
  delivery behavior. No customer data belongs in release evidence.

## Scope and rollback

Use the industrial homepage with search and distributor and OEM entry points,
the lighter catalog, category templates, sourcing links and M6 comparison.
Preserve the [commercial routes](../seo/commercial-paths-2026-12-21.md).
The three sizes and SKUs are separate catalog references. Keep the existing
illustration and family-image disclosures, product detail safety notes,
native search, canonical paths and inquiry list behavior. Place snippet
controls only on supported elements. Refresh home and catalog dates together
in the sitemap and structured metadata.

This is one independent candidate. Apply only the diff based on `ebe2f70`,
never both alternatives. To reverse, revert the candidate commit on its own
branch, preserve unrelated later edits and run affected checks again. Before
any release verify the actual target revision and review the mobile flow on
a physical device. No production provider, account or sales system changes.
