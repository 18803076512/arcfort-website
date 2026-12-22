# Quoting a catalog item with an existing RFQ list

On the local build of `68adeff`, a saved 1.0 mm tip with a quantity allowed a
newly requested 1.2 mm tip without a quantity to appear ready for sales review.
Navigating to the list from the page header could also drop the product query
while leaving its editable text in place. Replacing the draft retained a stale
catalog label. These observations used synthetic data at 320 and 390 CSS pixels.

## Decision

- Keep existing combined inquiries by default. A buyer opening a catalog draft
  can exclude the saved list for this inquiry. Keep those lines in local storage
  even after success. The header count describes saved items.
- Derive the catalog label from both verified initial identity lines and the
  current draft. Moving to the list on this page uses a fragment so existing
  URL parameters and unsent edits survive. Never put buyer edits in the URL.
- The line-only quantity summary requires quantities on all included lines and
  coverage of explicit ArcFort SKU lines in the editable requirements. A new
  SKU needs a quantity or order plan. A matching SKU may use its own saved line.
  The same coverage rule applies when evaluating a formatted RFQ for sales.
  Free-form notes still need human review. No compatibility conclusion follows.
- Keep the existing API, storage format, confirmation behavior and provider
  configuration. An omitted list is never cleared on success. An included list
  is cleared only if it still matches the submitted snapshot.

## Regression and rollback

Use the RFQ unit and browser checks. Save AF-MIG-CT-0005 with 10 pcs. Open
AF-MIG-CT-0006 from the size comparison. Verify that country and the saved line
alone do not cover the new item. Follow the list link, replace the draft, then
restore it. Exclude the list, enter 20 pcs and use a mocked response to confirm
only the current draft is serialized. Check the saved line is still intact.
Repeat in a clean profile and verify the original single-item flow. Do not
send a live inquiry as part of these checks.

For rollback revert this follow-up while preserving subsequent changes. Repeat
the RFQ unit, browser, delayed-loading and route checks. Physical device review,
provider acceptance and actual delivery are separate observations.
