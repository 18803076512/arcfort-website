# Checking a buying brief before the supplier review

Reviewed on 2026-12-25 in Beijing. Scope is the local candidate based on 9423711.
The [machine guide](<../../app/(public)/guides/%5Bslug%5D/page.tsx>) links directly to
the online builder and to the existing Excel download. Keep the comparison table reachable.
The builder also serves the welding machine category. A process selection or request for an
integrated line records buyer intent. Engineering must assess capability and documents separately.

## Evidence and interpretation

The [public workbooks](../../public/downloads) are maintained XLSX files. The original summary
formulas could accept incomplete input. The machine sheet could also reject complete rows
with no optional references. Use the field labels and workbook instructions for each check.
A ready indication covers the stated counter or checklist only. It cannot verify files, contact
details, compatibility, availability, certification, commercial terms or an actual submission.

| Workbook    | Counter and decision                                                                                                                                                                             | Regression with synthetic input                                                                                                                                                                          |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Machine     | RFQ Summary H5 and H10 require a need and valid priority and confirmation choices on rows 7 through 20. Keep the six buyer fields and at least one document request and one approval checkpoint. | Fill B, D and E on all 14 lines and leave C blank. Clear D20. Expect the count to fall from 14 to 13 and the status to request a check.                                                                  |
| OEM         | Project Brief F6 and F9 check each named product against its own positive numeric quantity. The existing buyer information and reference status checks still apply.                              | Move a quantity to an unnamed line. Expect a prompt to check quantities.                                                                                                                                 |
| Plasma      | Check starred fields and valid selections, positive quantities and a complete evidence register. Verify a single E-01 style ID against registered IDs.                                           | Remove the reference status or give a single unregistered ID. The row should request details. Human review still covers lists of IDs, free text, related line numbers and actual attachments.            |
| Distributor | Start Here D6 asks for company, destination and purchasing plan. Count six meaningful entries as before. Treat a sourcing stage, trial plan or repeat plan as a plan for this indicator.         | Omit the company, country or plan while retaining six other entries. C6 should request buyer details. Preserve [the existing quantity counter](2026-11-26-distributor-workbook-quantity-association.md). |

These are local completeness checks. They leave the web form, sales qualification rules and
quotation policy independent. Use one machine workbook per configuration. A buyer can ask
for advice when information is unknown. Keep using the sales workbook as the primary ledger.

## Privacy and recovery

Keep [the one-use draft](../../lib/rfq-brief.ts) in memory. Use the same normalized process list for
the draft and its analytics count. Never put free-text process or application details in analytics.
The [consent helper](../../lib/analytics-consent.ts) treats a failed write as an opt-out. A tab marker
protects reloads where session storage works. Both stores can fail, so show the warning and avoid
promising persistence on a later visit. A failed tag must leave the RFQ handoff usable.

Run the RFQ, builder, promotion, attachment and browser checks. Recalculate filled and incomplete
copies in a spreadsheet engine and compare download bytes to the intended workbook. Check the
owner's phone and native Excel before release. If an indicator conflicts with the field instructions
or fails in a supported spreadsheet, restore the affected template from the reviewed base and
repeat the checks. Keep user-filled copies and external records untouched.
