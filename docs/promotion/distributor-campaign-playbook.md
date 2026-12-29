# ArcFort Weld Distributor Promotion Playbook

## Campaign Objective

Generate qualified welding and cutting product inquiries from international distributors,
importers, wholesalers, repair networks and industrial suppliers. The campaign should move a buyer
from product-scope review to a traceable RFQ without making unsupported product or company claims.

## Campaign Offer

- Landing page: `/distributor-supply`
- Primary resource: `/downloads/arcfort-distributor-sourcing-guide.pdf`
- Supporting resources: company catalog, public product list and RFQ worksheet in `/downloads`
- Conversion path: the complete RFQ form embedded in `/distributor-supply#distributor-rfq-form`
- Backup conversion path: `/rfq?product=Distributor%20welding%20product%20program`
- Direct contact: `arcfortweld@outlook.com` and WhatsApp `+86-18803076512`

The sourcing guide explains the product families, inquiry process, confirmed trade terms and the
information needed for quotation. It does not publish unverified compatibility, certifications,
prices or exact specifications.

## Audience Priorities

1. Welding equipment distributors that already list MIG/MAG, TIG or plasma consumables.
2. Importers and wholesalers with mixed replacement-part purchasing programs.
3. Repair workshops and service networks that need repeat consumable supply.
4. OEM buyers that can provide product references, drawings, samples and packaging requirements.

Prioritize companies whose current product range clearly overlaps ArcFort Weld supply. Do not use
unverified personal lists or irrelevant mass messaging.

The first public-company research set is stored in `distributor-prospect-research.csv`. It contains
official websites and product-scope evidence only. These companies are research candidates, not
customers, partners or approved distributors. Follow `prospect-qualification-guide.md`, recheck each
official website immediately before contact and keep all correspondence and buyer data outside Git.

## Message Hierarchy

1. Product scope: six welding and cutting product families in one RFQ.
2. Procurement clarity: line-by-line references, quantity, evidence and packaging review.
3. OEM support: logo, private label packaging, carton and model customization after review.
4. Confirmed commercial information: regular lead time, trial-order policy, payment basis and port.
5. Conversion: download the guide, review products, or send a product list and drawing.

## Four-Week Operating Cycle

| Week | Focus                         | Actions                                                                                                                |
| ---- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 1    | Company and distributor scope | Publish the company post, update relevant directory profiles and send a small set of personalized introduction emails. |
| 2    | MIG/MAG sourcing              | Publish the MIG/MAG category post, link to the category page and follow up only with relevant recipients.              |
| 3    | Plasma consumables            | Publish the plasma category post and share the guide with business contacts who have granted permission.               |
| 4    | RFQ conversion                | Promote the RFQ worksheet, review campaign events and identify the content that produced qualified inquiry actions.    |

Repeat the cycle with different product-family evidence only after the previous cycle is reviewed.
Do not increase outreach volume before relevance and inquiry quality are understood.

The first four manual test batches are defined in `data/promotion/outreach-wave-01.csv` through
`data/promotion/outreach-wave-04.csv`, with finished company-level drafts in the matching files under
`docs/promotion/`. Wave 01 covers Australia and New Zealand; wave 02 covers South Africa, the United
Kingdom and Canada; wave 03 covers the United Arab Emirates; wave 04 covers Saudi Arabia. Every row
remains `ready_for_manual_review` until a person rechecks the official source,
approves the message and sends it through the published business inquiry route. The repository never
sends these messages.

## Link Workflow

1. Maintain campaign definitions in `data/promotion/campaigns.csv`.
2. Run `npm run promotion:links`.
3. Use the matching ID from `docs/promotion/campaign-links.csv` in each post or message.
4. Run `npm run promotion:check` before deployment.
5. Run `npm run promotion:test` to verify the analytics query allowlist.
6. Never put a buyer name, email address, phone number or company-private reference in a UTM value.

`npm run promotion:check` also validates the public prospect tracker, official-domain source links,
allowed statuses and campaign-link references. It also validates all four five-company outreach waves,
their generated tracking URLs, opt-out wording, unique company selection and unsupported-claim
guard. It rejects personal contact data in tracker fields.

## Measurement

Use GA4 only after consent and only through the configured `NEXT_PUBLIC_GA_ID`. Establish the first
30-day baseline before setting performance targets.

Review these events by source, medium, campaign and content:

- Distributor landing-page sessions
- `buyer_tool_download_click` with `asset_key=distributor_sourcing_guide`
- `rfq_builder_link_click` with `destination=distributor`
- `distributor_rfq_builder_start` and `distributor_rfq_builder_continue`
- `rfq_link_click` with `destination=embedded_distributor_rfq` or `destination=rfq_page`
- `rfq_form_start`
- `rfq_submit_success`
- `contact_email_click`
- `contact_whatsapp_click`

A buyer can start the brief by scrolling directly to it or go straight to the inquiry form.
Compare these paths separately. Keep `generate_lead` as the only lead key event. Each successful
submission can also emit `rfq_submit_success`, so adding those two events would double count it.

The first consented interaction with a mounted form emits `rfq_form_start` once. It records
interaction type, entry type, selected-product count, form placement and an optional fixed
catalog origin. Embedded distributor forms use `distributor_landing`, standalone forms use
`rfq_page`. Buyer contact and request text stay out of the event.

### Inquiries after an empty search

Check the GA4 property linked to the production stream. Verify these event-scoped custom
dimensions before reporting. Reuse existing definitions and register only missing ones with
the property owner's approval. The website cannot register them.

| Parameter      | Use in the report                                                          |
| -------------- | -------------------------------------------------------------------------- |
| `search_mode`  | Include `query` and `query_and_category`. Exclude category-only views.     |
| `page_number`  | Select the value `1` for the first page. Never sum page numbers.           |
| `catalog_path` | Select `no_match` for the numerator and at each step of the closed funnel. |
| `catalog_hint` | Group empty results by the guidance shown on the search page.              |

Use the [consent and Enhanced Measurement checklist](../../README.md#search-console-and-analytics) and confirm the
event parameters in DebugView. Check a known match, an empty search and a direct RFQ.
Use only `www.arcfortweld.com` and exclude test traffic. Start with the first complete day
in the property's time zone after verification. Do not backfill earlier days.

1. For the search-result mix, use `product_catalog_search` with `search_mode` equal to `query`
   or `query_and_category` and `page_number=1`. Divide the number carrying `catalog_path=no_match`
   by all eligible event occurrences. Leave the denominator unfiltered by path and hint.
   Report the rate as unavailable when the denominator is zero or tracking is unverified.
   A missing label alone cannot prove a match. Repeat visits and history can count again.
2. Inspect `catalog_hint` on those empty results only. The fixed labels describe the displayed
   guidance: `measurement`, `language`, `tig_switch` or `other`. They reveal no query text and
   cannot establish which part was wanted, compatibility, or the cause of an empty result.
3. In a closed exploration, look for `product_catalog_search`, `rfq_link_click`, `rfq_form_start`,
   `rfq_submit_start` and `generate_lead` in order with `catalog_path=no_match` on each step.
   Apply the mode and page filters only to the search step. Later events omit both fields.
   Allow intervening actions. Count users in sequence. A user can span several sessions or
   inquiries. A copied form link alone cannot start the funnel. The marker describes the
   entry even if the draft changes. Multiline product links are excluded from this marker.
4. Review `rfq_validation_error` and `rfq_submit_error` separately. Retries can repeat starts
   and errors. Never divide independent event totals to infer unique buyer conversion.
   Use only `generate_lead` as the lead key event. Check actual receipts and qualified inquiries
   in the private sales ledger independently. Never send buyer text, search terms or RFQ IDs.

The distributor landing page uses the same production RFQ component as `/rfq`. It retains server
validation, BotID, attachment checks, Resend delivery, buyer confirmation, idempotency, attribution
and email/WhatsApp fallback. Do not create a second lightweight form that bypasses these controls.

Qualified inquiry review remains manual. Check whether an inquiry includes a usable product name or
reference, quantity and destination, rather than treating every form event as a sales opportunity.

## Daily Execution Workbook

Use the local `arcfort-outreach-tracker.xlsx` workbook as the private operating record for the four
manual outreach waves. It consolidates all twenty company-level candidates and provides:

- official business contact and evidence URLs
- one campaign tracking URL and product angle per company
- controlled status, response-type and qualification fields
- reviewed, sent, follow-up and last-updated dates
- formula-driven next actions, response rate and qualified-inquiry rate
- a dashboard that starts at zero until real manual activity is recorded

The safe operating sequence is:

1. Open the official evidence and contact pages immediately before use.
2. Confirm that the company still sells a directly overlapping welding or cutting product range.
3. Review and personalize the matching company draft.
4. Send one introduction through the company's published business inquiry route.
5. Record the reviewed and sent dates, status and one next follow-up date in the private workbook.
6. Stop after a reply, rejection or opt-out; never send more than one unanswered follow-up.

Treat an inquiry as qualified only when the buyer provides or requests a usable product or reference,
quantity or forecast, and destination. Opens, clicks and generic acknowledgements are not qualified
inquiries. Keep buyer replies, personal names, email addresses, phone numbers and private commercial
details outside Git. The workbook is stored under the ignored `outputs/` directory for local use only.

## External Account Checklist

- Verify the domain in Google Search Console and submit `https://www.arcfortweld.com/sitemap.xml`.
- Configure the real GA4 measurement ID in Vercel as `NEXT_PUBLIC_GA_ID`.
- Complete the LinkedIn company page with the confirmed company name, address, product scope and
  distributor landing-page tracking URL.
- Add the company only to relevant industrial or welding directories that allow a real company
  profile and direct website link.
- Send outreach manually from an identified company mailbox, personalize the relevance statement
  and record opt-out requests.
- Test one real RFQ from a browser and confirm it reaches `arcfortweld@outlook.com` before promoting
  the form as an automated channel.

## Publishing Gate

Before each important campaign launch, run the promotion link check, SEO audit, production build,
performance budget and secret scan. After deployment, verify the landing page and PDF, run the live
SEO and security checks, then submit changed indexable URLs through IndexNow.
