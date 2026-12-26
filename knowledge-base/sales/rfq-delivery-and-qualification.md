# RFQ Delivery And Qualification Baseline

Evidence baseline: 2026-08-29; repository workflow and owner read-back review 2026-11-14

## Purpose

Preserve the difference between implemented RFQ behavior, provider acceptance and proven mailbox
delivery. Do not store buyer names, email addresses, phone numbers, messages, files or other PII in
this knowledge base.

## Implemented Repository Capability

The current RFQ route collects buyer name, company, email, WhatsApp, country, product requirements,
quantity, message, source context and controlled attachments. Server-side controls cover validation,
file signatures and size limits, BotID, rate limiting, idempotency and stable inquiry references.

The qualification helper classifies an inquiry as ready for sales review only when a buyer quantity
or order plan, destination country and concrete product evidence are present. Product evidence is a
specific model, part/SKU or drawing reference, a dimension, or an attached file. Merely asking for a
model, photo, material or MOQ does not count as supplying that detail. When the quantity field points
to selected product lines, each selected line must include its own quantity or order plan; numbered
notes in additional requirements are not product lines. This is an intake hint, not verification of
compatibility, technical specifications or price. Those still require buyer-supplied evidence and
technical review.

## Delivery Evidence

- Active delivery mode: email.
- Sales notification, buyer confirmation and attachment handling are configured.
- A successful Resend response establishes provider acceptance only. The API fields
  `emailProviderAccepted` and `buyerConfirmationProviderAccepted` state this directly; legacy
  `emailDelivered` and `buyerConfirmationDelivered` are compatible aliases, not mailbox evidence.
- Direct provider acceptance was last recorded on 2026-07-26; later owner mailbox read-back is
  retained separately below.
- The production RFQ read-only check date is maintained in
  `docs/operations/acquisition-production-evidence.json`; it does not refresh mailbox evidence.
- Sales-mailbox receipt: owner confirmed reference `AF-RFQ-20261114-97A2A081`; its complete
  timestamped record is still incomplete.
- Buyer-mailbox receipt: owner confirmed the same reference; the displayed local receipt time has
  no known timezone.
- Sales test attachment: owner confirmed the CSV exists, opens and contains the expected mobile
  test marker. See the dated read-back below for scope and missing metadata.
- Optional Supabase inquiry storage: not configured; email remains the active delivery path.
- On a failed website submission, the form preserves the buyer's fields and shows selectable
  fallback details. Email and WhatsApp links use only the base contacts, with no buyer data in URLs.
- The server-rendered form starts in a disabled, visibly labelled preparation state and becomes
  editable only after client hydration. This prevents text entered before React is ready from being
  erased when controlled fields attach. The preparation notice offers direct email and WhatsApp
  links even if scripts never load; it does not imply an inquiry was submitted. The guard applies to
  the shared form on RFQ, Contact and Distributor Supply pages. The status panel remains after
  hydration, so a buyer reading near the form does not lose their place when fields become active.
- BotID's browser fetch wrapper can wait for its challenge before calling native `fetch`. Its wait
  does not consume the request's `AbortSignal`, so the client needs an independent deadline that
  rejects the waiting promise and aborts the eventual native request. An attempt reference shown
  before a response is only a reconciliation key; it never proves provider acceptance or receipt.
- Sales notification actions use the buyer email as `Reply-To` and show buyer contact details as
  text. No buyer email address or phone number is placed in an action URL.

Provider acceptance is not proof of inbox placement. The website must not claim proven end-to-end
delivery until one controlled browser submission produces the same inquiry reference in the sales
mailbox and buyer confirmation mailbox, and its selected test attachment is present in the sales
message. These are separately recorded outcomes.

## Owner Mobile Receipt Read-Back

The owner confirmed matching-reference sales and buyer receipt, plus the readable matching-case
CSV for `AF-RFQ-20261114-97A2A081`. The buyer message displayed November 14 at 6:21 PM; timezone,
click time and exact inspection timestamps are unavailable. Preserve the positive receipt facts in
[the dated read-back](rfq-mobile-owner-receipt-2026-11-14.md), while leaving the strict canonical
timestamped fields unchanged. A null structured flag does not mean the owner found no message.
Recover original records if available; do not guess times or repeat this test to fill the gap.

The earlier automated rejection and November 4 unknown attempt remain separate. The test is
`internal_test` and contributes no genuine sales lead, quotation or order count.

## Provider Response Deadline

The email helper keeps one 12-second deadline across response headers and the optional provider
message-ID body. Previously the timer ended at headers, leaving `response.json()` able to wait
without a deadline. A synthetic stalled 2xx body reproduced that gap; it is not evidence of what
happened to the old production RFQ.

Once a 2xx response has been observed within the deadline, malformed or stalled optional ID data
cannot undo that provider acceptance. The helper returns acceptance with a null message ID when
necessary, allowing the route to continue. A timeout before response headers remains an unconfirmed
outcome. Sales and buyer requests retain separate idempotency keys; none of these states proves
mailbox placement or attachment receipt.

## Pending Submission And Summary Integrity

The form captures the submitted contact, product, quantity and attachment summary in component
memory. Mutable form and shortlist controls stay disabled while the request is pending. The success
summary and any reference-bearing failure details use that attempt's snapshot, so later draft
changes cannot appear to have been sent with the earlier request.

Automatic shortlist synchronization preserves the attempt reference and a submission failure
warning. Deliberate local edits retain the existing draft-edit behavior that clears those states.
On success, the form clears the global shortlist only if it still matches the submitted list; work
added or edited on another page or tab remains available. Snapshots are not added to analytics,
URLs, logs or persistent storage.

## Qualified Inquiry Minimum

For a useful quotation, sales should obtain:

- Product name, model, SKU or reference number.
- Size, thread, material or other identifying detail where applicable.
- Quantity or order plan.
- Destination country and, before freight calculation, destination city or port.
- Drawing, product list or clear sample photographs when fit cannot be verified from text.
- Standard packing or OEM logo, private-label and carton requirements.
- Requested shipping term when known.

## External Verification Procedure

1. Use synthetic, non-sensitive test details and a controlled buyer mailbox.
2. Submit through the production browser form, including one allowed test attachment.
3. Record only the generated inquiry reference, timestamps and pass/fail outcome in operations
   evidence; do not commit message content or addresses. Use the `inboxVerification` fields in
   `docs/operations/acquisition-production-evidence.json`: submission reference and UTC time,
   separately observed reference, receipt and check times for each mailbox, plus reviewer ID and
   review time. A checked failure uses `false` with a check time; an unchecked mailbox stays null.
4. Match the reference in the sales notification and buyer confirmation.
5. Confirm attachment availability and sender-domain authentication separately. Record the selected
   test attachment outcome in `rfq.salesAttachmentPresentConfirmed`; it requires observed sales
   mailbox receipt and uses that inspection's check time. Mailbox evidence alone does not establish
   that an attachment was included.
6. Update `docs/operations/acquisition-production-evidence.json` and regenerate reports.

## Production Form Readiness Evidence

The pre-hydration input-loss diagnosis reproduced on 2026-11-05 in 6/6 local and 2/2 earlier live,
read-only browser trials at 390px. PR #142 deployed the guarded form at main commit `be1be209`;
Production deployment `7576381248` succeeded. After styles and fonts loaded, the live RFQ, Contact
and Distributor Supply pages passed 6/6 delayed-script browser checks at 390px and 1440px: fields
started disabled with direct email and WhatsApp fallback, then enabled with synthetic input retained
and no form or scroll displacement. No browser error, horizontal overflow or POST occurred. This
confirms the published form readiness behavior; it does not establish provider acceptance, sales
inbox placement, buyer confirmation or attachment receipt.

## Attachment Error Accessibility

PR #151 merged as `f2af0c3` and Production deployment `7619648710` succeeded on 2026-11-07.
The file input now includes a visible attachment error's ID in `aria-describedby` while the error
exists, including a server-returned attachment error; choosing a valid file restores the help-only
description. A 390px live browser check used synthetic invalid and corrected files with a
same-origin GET/HEAD-only network allowlist: the invalid input had `aria-invalid=true`, the error
ID was `attachments-error`, and its description referenced both help and error. After correction,
the error disappeared and the description referenced only help. The check observed zero real POSTs,
zero page errors and zero fetch errors. It did not perform actual screen-reader speech testing,
submit an inquiry or establish mailbox/attachment delivery.

## Reviewing Selected Files

A page that clips horizontal overflow can still cut off part of a filename. On 2026-12-26, a
local build of db3763c reproduced this in 20 of 24 four-file cases across `/rfq`, `/contact` and
`/distributor-supply`. Check each row's content width and viewport bounds as well as the document
width. Include a long uninterrupted name, non-Latin characters and a comma within a filename.

Verify names in selection order, then replace the selection and clear it. Confirm that the form
retains the buyer's entered requirements and country. Use synthetic files and block submissions
during this check. Displaying selected names does not establish successful upload or delivery.

## Guided Draft Handoff

The distributor, OEM, MIG/MAG, TIG, plasma and welding-machine guided builders collect a draft and
carry it to `/rfq` for the buyer to review. Continue is a navigation action; it does not submit an
inquiry or prove delivery. A 2026-11-06 read-only production test delayed page scripts and found that
pre-hydration entries were omitted from the draft URL in all six builders. The repair starts each
builder's fields and Continue button disabled until hydration, with a persistent readiness status and
an always available direct RFQ link. Local delayed-script tests confirm each builder's selected
synthetic detail reaches `/rfq`; a no-script test confirms the direct link remains usable. These
tests send no RFQ POST. PR #145 merged as `eebccd4` and Production deployment `7592824983` succeeded
on 2026-11-06. A fresh read-only live browser check passed all six builders with delayed scripts at
390px: disabled controls before hydration, enabled controls and correct synthetic draft handoff after
hydration, zero page errors and zero refused or mutating requests. The distributor no-script fallback
also passed. This proves draft handoff on the published pages, not final inquiry delivery.

## Remaining Owner Evidence

- Original timestamp/timezone records for the owner-confirmed mobile receipt, if recoverable;
  preserve unknown fields if unavailable.
- Confirmation that the previously exposed email-provider credential was rotated.
- DMARC policy decision and verification.
- GA4 RFQ conversion-event evidence without buyer PII.
