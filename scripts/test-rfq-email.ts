#!/usr/bin/env node

import assert from "node:assert/strict";
import { buildRfqProductRequirements } from "../lib/rfq-list.ts";
import {
  buildBuyerConfirmationEmailHtml,
  buildBuyerConfirmationEmailText,
  buildInquiryEmailHtml,
  buildInquiryEmailText,
  type RfqEmailPayload,
} from "../lib/rfq-email.ts";
import { buildRfqLeadSourceSummary } from "../lib/rfq-lead-source.ts";
import { buildRfqQuotationReadiness } from "../lib/rfq-qualification.ts";
import { buildRfqAttachmentMetadata } from "../lib/rfq-attachments.ts";

const payload: RfqEmailPayload = {
  name: 'Alex <script>alert("buyer")</script>',
  company: "Buyer & Distributor Ltd.",
  email: "buyer@example.com",
  whatsapp: "+1 000 000 0000",
  country: "United States",
  productRequirements: "MIG contact tips <M6>\nQuantity: 500 pcs",
  quantity: "500 pcs",
  message: "Private label bags & export cartons required.",
  sourcePath: "/products/mig-mag-torch-parts/mig-contact-tip",
  sourceAttribution: {
    landingPage: "/distributor-supply",
    referrer: "https://example.com",
    utmSource: "outreach_email",
    utmMedium: "email",
    utmCampaign: "distributor_sourcing_2026",
    utmTerm: "",
    utmContent: "introduction",
  },
};
const attachments = [
  {
    name: "drawing-<revision-a>.pdf",
    size: 1024 * 1024,
    type: "application/pdf",
    path: "rfq/drawing-<revision-a>.pdf",
  },
];
const reference = "AF-RFQ-20260801-TEST01";
const requestMeta = {
  referrer: "https://www.arcfortweld.com/rfq",
  userAgent: "Test Browser <unsafe>",
};

const inquiryHtml = buildInquiryEmailHtml(payload, attachments, reference, requestMeta);
const confirmationHtml = buildBuyerConfirmationEmailHtml(payload, attachments, reference);
const inquiryText = buildInquiryEmailText(payload, attachments, reference, requestMeta);
const confirmationText = buildBuyerConfirmationEmailText(payload, attachments, reference);

for (const html of [inquiryHtml, confirmationHtml]) {
  assert.match(html, /^<!doctype html>/);
  assert.match(html, new RegExp(reference));
  assert.match(html, /Renqiu Ailesen Welding Technology Co\., Ltd\./);
  assert.match(html, /Buyer &amp; Distributor Ltd\./);
  assert.match(html, /&lt;script&gt;alert\(&quot;buyer&quot;\)&lt;\/script&gt;/);
  assert.match(html, /MIG contact tips &lt;M6&gt;<br \/>Quantity: 500 pcs/);
  assert.doesNotMatch(html, /<script>alert/);
  assert.doesNotMatch(html, /<M6>/);
}

assert.match(inquiryHtml, /New Website RFQ/);
assert.match(inquiryHtml, /Quotation Readiness/);
assert.match(inquiryHtml, /Buyer details detected/);
assert.match(inquiryHtml, /Ready for sales review/);
assert.match(inquiryHtml, /Sales follow-up checklist/);
assert.match(inquiryHtml, /Lead Source/);
assert.match(inquiryHtml, /Distributor outreach email/);
assert.match(inquiryHtml, /Reply to Buyer/);
assert.match(inquiryHtml, /Reply to this notification; the buyer address is set as Reply-To/);
assert.match(inquiryHtml, /Buyer WhatsApp \(copy manually\): \+1 000 000 0000/);
const inquiryHrefs = [...inquiryHtml.matchAll(/\bhref="([^"]+)"/g)].map((match) => match[1]);
assert.ok(inquiryHrefs.length > 0);
assert.ok(inquiryHrefs.every((href) => !/buyer|10000000000/i.test(href ?? "")));
assert.match(inquiryHtml, /Inquiry Source/);
assert.match(inquiryHtml, /drawing-&lt;revision-a&gt;\.pdf/);
assert.match(inquiryHtml, /rfq\/drawing-&lt;revision-a&gt;\.pdf/);
assert.match(inquiryHtml, /Test Browser &lt;unsafe&gt;/);

assert.match(confirmationHtml, /RFQ Received/);
assert.match(confirmationHtml, /What Happens Next/);
assert.match(confirmationHtml, /Information That Helps Us Review Faster/);
assert.match(confirmationHtml, /mailto:arcfortweld@outlook\.com/);
assert.match(confirmationHtml, /https:\/\/wa\.me\/8618803076512/);
assert.match(confirmationHtml, /Additional%20RFQ%20details%20-%20AF-RFQ-20260801-TEST01/);
assert.match(confirmationHtml, /add%20details%20to%20RFQ%20AF-RFQ-20260801-TEST01/);
assert.doesNotMatch(confirmationHtml, /rfq\/drawing-&lt;revision-a&gt;\.pdf/);

assert.match(inquiryText, /Quotation Readiness: Ready for sales review/);
assert.match(inquiryText, /Buyer details detected:/);
assert.match(inquiryText, /Sales Follow-up Checklist:/);
assert.match(inquiryText, /Lead Source: Distributor outreach email/);
assert.match(inquiryText, /Sales Response Actions:/);
assert.match(inquiryText, /Reply to this notification; the buyer address is set as Reply-To/);
assert.match(inquiryText, /Buyer WhatsApp \(copy manually\): \+1 000 000 0000/);
assert.doesNotMatch(inquiryText, /mailto:buyer|wa\.me\/10000000000/i);
assert.match(inquiryText, /rfq\/drawing-<revision-a>\.pdf/);
assert.match(confirmationText, /Information that can help us review faster:/);
assert.match(confirmationText, /arcfortweld@outlook\.com/);
assert.doesNotMatch(confirmationText, /rfq\/drawing-<revision-a>\.pdf/);
assert.doesNotMatch(confirmationText, /(?:within|in) 24 hours/i);

const detailedReadiness = buildRfqQuotationReadiness(payload, attachments);
assert.equal(detailedReadiness.status, "ready_for_sales_review");
assert.ok(detailedReadiness.confirmedSignals.includes("1 supporting file attached"));

const incompleteReadiness = buildRfqQuotationReadiness(
  {
    country: "New Zealand",
    quantity: "Trial order",
    productRequirements: "We need welding consumables for distribution.",
    message: "Please send details.",
  },
  [],
);
assert.equal(incompleteReadiness.status, "technical_details_needed");
assert.match(incompleteReadiness.followUpItems.join("\n"), /part number/);
assert.match(incompleteReadiness.followUpItems.join("\n"), /sample photos/);
assert.doesNotMatch(incompleteReadiness.label, /New Zealand|Trial order/);

// Template headings identify the requested scope, never the machine's capability.
for (const heading of [
  "Reference guide: Welding Machine Sourcing Checklist and RFQ Guide",
  "Welding and cutting equipment RFQ",
]) {
  const equipment = {
    ...payload,
    productRequirements: heading + "\r\nApplication: workshop equipment",
    quantity: "Cutting equipment",
    message: "Please review our equipment specifications.",
  };
  const review = buildRfqQuotationReadiness(equipment, []);
  assert.equal(review.status, "technical_details_needed");
  assert.deepEqual(review.confirmedSignals, ["Destination country provided"]);
  for (const email of [
    buildInquiryEmailText(equipment, [], reference, requestMeta),
    buildInquiryEmailHtml(equipment, [], reference, requestMeta),
  ]) {
    assert.match(email, /how many machines or complete systems/);
    assert.match(email, /throughput targets/);
    assert.match(email, /site power supply/);
    assert.match(email, /representative drawing/);
    assert.match(email, /before confirming supply or lead time/);
    assert.doesNotMatch(email, /thread, or marked dimensions|sample photos/);
  }
  const mixed = {
    ...equipment,
    productRequirements:
      "Selected products:\n1. Contact tip | SKU: AF-MIG-CT-0005 | Requested quantity: 50 pcs\n\nAdditional product requirements:\n" +
      equipment.productRequirements,
    quantity: "See selected product line quantities",
  };
  assert.equal(buildRfqQuotationReadiness(mixed, attachments).status, "technical_details_needed");
  assert.equal(
    buildRfqQuotationReadiness({ ...mixed, quantity: "2 units" }, []).status,
    "technical_details_needed",
  );
  const sized = { ...mixed, productRequirements: mixed.productRequirements + "\nMaterial: 6 mm" };
  for (const quantity of ["10 pcs", "1 piece"]) {
    const uncertain = buildRfqQuotationReadiness({ ...sized, quantity }, []);
    assert.equal(uncertain.status, "technical_details_needed");
    assert.match(uncertain.followUpItems.join("\n"), /how many machines/);
  }
  for (const line of ["", "0 pcs", "TBD"]) {
    const missingPart = buildRfqQuotationReadiness(
      {
        ...sized,
        quantity: "2 machines",
        productRequirements: sized.productRequirements.replace("50 pcs", line),
      },
      [],
    );
    assert.equal(missingPart.status, "technical_details_needed");
    assert.match(missingPart.followUpItems.join("\n"), /each saved part/);
    assert.doesNotMatch(missingPart.followUpItems.join("\n"), /how many machines/);
  }
  assert.equal(
    buildRfqQuotationReadiness({ ...sized, quantity: "2 machines" }, []).status,
    "ready_for_sales_review",
  );
  for (const quantity of [
    "2 kg",
    "0 units",
    "0.5 sets",
    "2-4 systems",
    "annual order",
    "machine",
    "MOQ",
  ]) {
    assert.equal(
      buildRfqQuotationReadiness({ ...equipment, quantity }, attachments).status,
      "technical_details_needed",
    );
  }
  for (const quantity of ["1 machine", "2 systems", "3 sets", "2 trial units", "1"]) {
    const complete = buildRfqQuotationReadiness({ ...equipment, quantity }, attachments);
    assert.equal(complete.status, "ready_for_sales_review");
    assert.doesNotMatch(
      complete.followUpItems.join("\n"),
      /how many machines|representative drawing/,
    );
    assert.equal(
      buildRfqQuotationReadiness({ ...equipment, quantity }, []).status,
      "technical_details_needed",
    );
  }
}
const machineSpare = buildRfqQuotationReadiness(
  { ...payload, productRequirements: "Contact tips for a welding machine", quantity: "0 systems" },
  [],
);
assert.match(machineSpare.followUpItems.join("\n"), /part number/);
assert.doesNotMatch(machineSpare.followUpItems.join("\n"), /throughput targets/);

const genericRequestReadiness = buildRfqQuotationReadiness(
  {
    country: "Canada",
    quantity: "Please advise MOQ",
    productRequirements: "Please advise a model and material; I can send a photo later.",
    message: "",
  },
  [],
);
assert.equal(genericRequestReadiness.status, "technical_details_needed");
assert.doesNotMatch(
  genericRequestReadiness.confirmedSignals.join("\n"),
  /quantity or order plan provided|Product reference/i,
);

for (const [quantity, expectedStatus] of [
  ["500", "ready_for_sales_review"],
  ["500 pcs", "ready_for_sales_review"],
  ["Trial order", "ready_for_sales_review"],
  ["500 pcs / mixed order", "ready_for_sales_review"],
  ["Please advise MOQ for 15AK", "technical_details_needed"],
  ["Please advise MOQ for a trial order", "technical_details_needed"],
] as const) {
  const readiness = buildRfqQuotationReadiness(
    {
      country: "Canada",
      quantity,
      productRequirements: "SKU: AF-MIG-CT-0005",
      message: "",
    },
    [],
  );
  assert.equal(readiness.status, expectedStatus, `Quantity evidence: ${quantity}`);
  if (quantity === "Trial order") {
    assert.ok(readiness.confirmedSignals.includes("Quantity or order plan provided"));
  }
}

const selectedLineReadiness = buildRfqQuotationReadiness(
  {
    country: "Canada",
    quantity: "See selected product line quantities",
    productRequirements:
      "Selected products:\n1. MIG Contact Tip | SKU: AF-MIG-CT-0005 | Requested quantity: 500 pcs",
    message: "",
  },
  [],
);
assert.equal(selectedLineReadiness.status, "ready_for_sales_review");

const selectedLineWithNumberedAdditionalDetails = buildRfqQuotationReadiness(
  {
    country: "Canada",
    quantity: "See selected product line quantities",
    productRequirements:
      "Selected products:\n1. MIG Contact Tip | SKU: AF-MIG-CT-0005 | Requested quantity: 500 pcs\n\nAdditional product requirements:\n1. Use private-label carton",
    message: "",
  },
  [],
);
assert.equal(selectedLineWithNumberedAdditionalDetails.status, "ready_for_sales_review");

// An earlier list must never make a second catalog part look quantity-complete.
for (const [detail, expected] of [
  ["SKU: AF-MIG-CT-0005", "Ready for sales review"],
  ["SKU: AF-MIG-CT-0006", "Technical details needed"],
  ["SKU: AF-MIG-CT-0005\n\nSKU: AF-MIG-CT-0006", "Technical details needed"],
  ["sku: af-mig-ct-0006", "Technical details needed"],
  ["Please use a plain carton.", "Ready for sales review"],
] as const) {
  const inquiry = {
    ...payload,
    quantity: "See selected product line quantities",
    productRequirements: buildRfqProductRequirements(
      [
        {
          sku: "AF-MIG-CT-0005",
          name: "MIG Contact Tip M6 1.0mm",
          slug: "mig-contact-tip-m6-1-0mm",
          categorySlug: "mig-mag-torch-parts",
          category: "MIG/MAG Torch Parts",
          requestedQuantity: "10 pcs",
          buyerReference: "Compare with SKU: AF-MIG-CT-0006",
        },
      ],
      `Product: MIG Contact Tip\n${detail}`,
    ).replaceAll("\n", "\r\n"),
  };
  assert.equal(buildRfqQuotationReadiness(inquiry, []).label, expected, detail);
  for (const render of [buildInquiryEmailHtml, buildInquiryEmailText]) {
    assert.ok(render(inquiry, [], reference, requestMeta).includes(expected), detail);
  }
}

const missingSelectedLineQuantity = buildRfqQuotationReadiness(
  {
    country: "Canada",
    quantity: "See selected product line quantities",
    productRequirements:
      "Selected products:\n1. MIG Contact Tip | SKU: AF-MIG-CT-0005 | Requested quantity: 500 pcs\n2. MIG Swan Neck | SKU: AF-MIG-SN-0010",
    message: "",
  },
  [],
);
assert.equal(missingSelectedLineQuantity.status, "technical_details_needed");

// Exercise the actual list formatter and sales email, without invoking a provider.
for (const [amount, label] of [
  ["0 pcs", "Technical details needed"],
  ["−2 pcs", "Technical details needed"],
  ["-2 pcs", "Technical details needed"],
  ["0", "Technical details needed"],
  ["as needed", "Technical details needed"],
  ["Quantity per attachment", "Technical details needed"],
  ["10–20 pcs", "Technical details needed"],
  ["2 cartons / 40 pcs", "Technical details needed"],
  ["2 pcs per box; quantity see attachment", "Technical details needed"],
  ["+2 pcs", "Ready for sales review"],
  ["2 pcs", "Ready for sales review"],
  ["0.5 kg", "Ready for sales review"],
  ["1,200 pcs", "Ready for sales review"],
] as const) {
  const category = { category: "MIG/MAG Torch Parts", categorySlug: "mig-mag-torch-parts" };
  const productRequirements = buildRfqProductRequirements(
    [
      {
        ...category,
        name: "Contact tip",
        slug: "mig-contact-tip-m6-1-0mm",
        sku: "AF-MIG-CT-0005",
        requestedQuantity: "500 pcs",
        buyerReference: "Model A",
      },
      {
        ...category,
        name: "Tip holder",
        slug: "mig-tip-holder-for-mb15",
        sku: "AF-MIG-TH-0007",
        requestedQuantity: amount,
        buyerReference: "Model B, photo pending",
      },
    ],
    "Confirm the holder connection before quotation.",
  );
  const inquiry = {
    ...payload,
    productRequirements,
    quantity: "See selected product line quantities",
  };
  const review = buildRfqQuotationReadiness(inquiry, []);
  assert.equal(review.label, label, amount);
  for (const render of [buildInquiryEmailText, buildInquiryEmailHtml]) {
    const email = render(inquiry, [], reference, requestMeta);
    for (const line of productRequirements.split("\n").filter(Boolean))
      assert.ok(email.includes(line), line);
    assert.ok(email.includes(label));
    assert.ok(email.includes(reference));
    assert.ok(email.includes("Verify compatibility"));
  }
}

const missingCommercialDetailsReadiness = buildRfqQuotationReadiness(
  {
    country: "",
    quantity: "",
    productRequirements: "MIG contact tip M6 1.0mm, reference AF-MIG-CT-0005.",
    message: "Please quote standard export packing.",
  },
  [],
);
assert.equal(missingCommercialDetailsReadiness.status, "technical_details_needed");
assert.match(missingCommercialDetailsReadiness.followUpItems.join("\n"), /required quantity/i);
assert.match(missingCommercialDetailsReadiness.followUpItems.join("\n"), /destination country/i);

const referralSummary = buildRfqLeadSourceSummary(
  {
    landingPage: "/products/mig-mag-torch-parts",
    referrer: "https://welding-directory.example/suppliers",
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
    utmTerm: "",
    utmContent: "",
  },
  "/products/mig-mag-torch-parts",
);
assert.equal(referralSummary.label, "Referral: welding-directory.example");

const invalidWhatsAppHtml = buildInquiryEmailHtml(
  { ...payload, whatsapp: "020 1234 5678" },
  attachments,
  reference,
  requestMeta,
);
assert.doesNotMatch(invalidWhatsAppHtml, /https:\/\/wa\.me\/02012345678/);
assert.match(invalidWhatsAppHtml, /Buyer WhatsApp \(copy manually\): 020 1234 5678/);

const encodedEmailHtml = buildInquiryEmailHtml(
  { ...payload, email: "buyer@example.com?body=untrusted" },
  attachments,
  reference,
  requestMeta,
);
assert.match(encodedEmailHtml, /Buyer email \(copy manually\): buyer@example\.com\?body=untrusted/);
assert.ok(
  [...encodedEmailHtml.matchAll(/\bhref="([^"]+)"/g)].every(
    (match) => !/buyer|untrusted/i.test(match[1] ?? ""),
  ),
);

const mappedAttachments = buildRfqAttachmentMetadata([
  { name: "正面.jpg", size: 4, type: "image/jpeg" },
  { name: "背面.jpg", size: 4, type: "image/jpeg" },
  { name: '<img src=x onerror="unsafe">.pdf', size: 16, type: "application/pdf" },
]);
const mappedPayload = { ...payload, productRequirements: "Part A: 正面.jpg; Part B: 背面.jpg" };
const mappedTextEmails = [
  buildInquiryEmailText(mappedPayload, mappedAttachments, reference, requestMeta),
  buildBuyerConfirmationEmailText(mappedPayload, mappedAttachments, reference),
];
const mappedHtmlEmails = [
  buildInquiryEmailHtml(mappedPayload, mappedAttachments, reference, requestMeta),
  buildBuyerConfirmationEmailHtml(mappedPayload, mappedAttachments, reference),
];
for (const text of mappedTextEmails) {
  assert.match(text, /Part A: 正面\.jpg; Part B: 背面\.jpg/);
  assert.match(text, /Original name: 正面\.jpg → attached as: 1-attachment\.jpg/);
  assert.match(text, /Original name: 背面\.jpg → attached as: 2-attachment\.jpg/);
}
for (const html of mappedHtmlEmails) {
  assert.match(html, /Original name: 正面\.jpg → attached as: 1-attachment\.jpg/);
  assert.match(html, /Original name: 背面\.jpg → attached as: 2-attachment\.jpg/);
  assert.match(html, /&lt;img src=x onerror=&quot;unsafe&quot;&gt;\.pdf/);
  assert.doesNotMatch(html, /<img src=x/);
}
// Existing records without originalName retain their earlier display contract.
assert.doesNotMatch(inquiryText, /Original name:/);
assert.doesNotMatch(confirmationText, /Original name:/);

console.log("RFQ email template and attachment mapping tests passed.");
