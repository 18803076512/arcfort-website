import assert from "node:assert/strict";
import { getProductBuyingProfile } from "../lib/content/product-buying-profiles.ts";
import { getProductSelectionChecklist } from "../lib/content/product-copy-profiles.ts";
import {
  getPartInquiryLinks,
  getProductIdentificationRfqFields,
} from "../lib/content/product-identification-rfq.ts";
import { isLegacyProductPath } from "../lib/content/product-redirects.ts";
import { arcfortProducts } from "../lib/data/products.ts";
import { rfqFieldLimits } from "../lib/rfq-constraints.ts";
import { buildRfqQuotationReadiness } from "../lib/rfq-qualification.ts";

const expectedIdentification = new Map([
  ["AF-MIG-CT-0004", /mating-holder/],
  ["AF-MIG-CT-0005", /mating-holder/],
  ["AF-MIG-CT-0006", /mating-holder/],
  ["AF-MIG-TH-0007", /Both connection ends.*handedness/],
  ["AF-MIG-GN-0008", /nozzle profile, opening and attachment/],
]);

const expectedChoices = new Map([
  [
    "AF-CON-EH-0010",
    [
      ["holder", "Holder only", "Cable entry style and existing cable size:"],
      ["holder-lead", "With cable", "Cable cross-section and required length:"],
      ["holder-plug", "With cable & plug", "Cable length, cross-section and plug reference:"],
    ],
  ],
  [
    "AF-CON-WW-0012",
    [
      ["spool", "Spool", "Spool bore and net wire weight per spool:"],
      ["coil", "Coil", "Coil inside diameter and net weight per coil:"],
      ["other-pack", "Other pack", "Pack format, dimensions and net wire weight:"],
    ],
  ],
  [
    "AF-MIG-MT-0031",
    [
      ["mig-torch", "Complete torch", "Torch model and machine-end connector:"],
      ["mig-front", "Front-end parts", "Parts needed and torch neck reference:"],
      ["mig-lead", "Cable assembly", "Assembly length and fittings at each end:"],
    ],
  ],
  [
    "AF-MAC-WF-0033",
    [
      ["separate", "Separate", "Power source location and interconnection cable length:"],
      ["integrated", "Integrated", "Machine model and location of the feed mechanism:"],
      ["identify-feeder", "Not sure", "Equipment reference or photo showing the wire path:"],
    ],
  ],
  [
    "AF-MAC-SG-0037",
    [
      ["stud-gun", "Gun only", "Existing gun model and control plug reference:"],
      ["gun-chuck", "Gun with chuck", "Stud diameter and chuck connection:"],
      ["gun-kit", "Gun kit", "Accessories and quantities requested with each gun:"],
    ],
  ],
  [
    "AF-ACC-SA-0038",
    [
      ["chuck", "Stud chuck", "Stud size and how the chuck fits the gun:"],
      ["stud-connector", "Connector", "Connection points and dimensions at both ends:"],
      ["other", "Other accessory", "Accessory name and location on the gun:"],
    ],
  ],
  [
    "AF-ACC-FM-0043",
    [
      ["flowmeter", "Meter only", "Flow scale, units and existing fittings:"],
      ["meter-hose", "With hose", "Hose length, bore and end fittings:"],
      [
        "meter-regulator",
        "With regulator",
        "Gas source, inlet connection and required outlet pressure:",
      ],
    ],
  ],

  [
    "AF-ACC-WC-0013",
    [
      ["cable", "Cable only", "Cut length per piece or length per reel:"],
      ["one-end", "One fitted end", "Fitting type and which end to fit:"],
      ["two-ends", "Both ends fitted", "End A, end B and finished length:"],
    ],
  ],
  [
    "AF-ACC-DC-0014",
    [
      ["pin", "Plug", "Pin diameter and locking lug position:"],
      ["socket", "Socket", "Cable or panel mount and socket opening:"],
      ["pair", "Plug and socket", "Mating faces and mounting method for each half:"],
    ],
  ],
  [
    "AF-TIG-TT-0035",
    [
      ["torch", "Complete torch", "Handle controls and machine connection:"],
      ["head-parts", "Head parts", "Parts needed and any references on the existing head:"],
      ["hose", "Hose or lead", "Line function and fittings at each end:"],
    ],
  ],
  [
    "AF-ACC-FA-0041",
    [
      ["drive", "Drive mechanism", "Drive type and mounting hole spacing:"],
      ["shaft", "Spool shaft", "Spool bore, shaft length and mounting face:"],
      ["other", "Other part", "Location on the feeder and part reference, if known:"],
    ],
  ],
  [
    "AF-MIG-MS-0032",
    [
      ["body", "Switch only", "Switch shape and mounting points:"],
      ["plug", "Leads or plug", "Leads, plug or both, and connector reference:"],
      ["wired", "Wired switch", "Lead length and connector type, if known:"],
    ],
  ],
  [
    "AF-CON-SE-0040",
    [
      ["cap", "Electrode cap", "Contact face and cap opening:"],
      ["straight", "Straight electrode", "Overall length and holder connection:"],
      ["other", "Other shape", "Electrode shape or drawing reference:"],
    ],
  ],
]);
let selectionDrafts = 0;
const checkedSkus = new Set<string>();
for (const product of arcfortProducts) {
  const { sku, slug } = product;
  const identification = getProductIdentificationRfqFields(sku);
  if (
    (product.status ?? "active") !== "active" ||
    isLegacyProductPath(product.categorySlug, slug)
  ) {
    assert.equal(identification, undefined, `Do not prefill non-public SKU ${sku}`);
    continue;
  }

  const profile = getProductBuyingProfile(slug);
  const fields = profile?.rfqFields ?? identification;
  assert.ok(fields, `Missing RFQ questions for ${sku}`);
  const requiredQuestion = expectedIdentification.get(sku);
  if (requiredQuestion) {
    assert.match(fields.slice(0, 4).join("\n"), requiredQuestion);
  } else if (profile) {
    assert.equal(identification, undefined, `Keep the buying profile for ${sku}`);
  } else {
    const selection = getProductSelectionChecklist(product.name);
    assert.ok(selection && fields.some((field) => field.includes(selection)), sku);
    assert.match(fields.join("\n"), /drawing, sample photo or part reference/i);
    assert.doesNotMatch(fields.join("\n"), /\d/, "Never insert a variant value as an answer.");
    selectionDrafts++;
  }
  checkedSkus.add(sku);
  assert.ok(
    fields.every((field) => field.endsWith(":")),
    "Keep questions unanswered.",
  );
  assert.doesNotMatch(
    fields.join("\n"),
    /\b(?:15AK|MB15|M6|25\s*mm|27\s*mm|0[.]8\s*mm|1[.]0\s*mm|1[.]2\s*mm)\b|compatible with|confirmed specification/i,
    "Identification questions must not seed catalog values or fit conclusions.",
  );
  const prompt = [
    `Product: ${product.name}`,
    `SKU: ${sku}`,
    `Category: ${product.category}`,
    ...fields,
  ].join("\n");
  assert.ok(prompt.length <= rfqFieldLimits.productRequirements);
  const options = getPartInquiryLinks(sku, prompt);
  const expected = expectedChoices.get(sku) ?? [];
  assert.equal(options.length, expected.length, sku);
  if (expected.length) {
    assert.equal(new Set(options.map((option) => option.href)).size, 3);
    for (const changed of [
      prompt + "\nBuyer notes: test",
      prompt.replace(product.name, "Unrelated product"),
      prompt.replace("Category: ", "Category: another "),
      prompt.replace(fields[0], fields[0] + " sample"),
      prompt.replace(fields.at(-1)!, ""),
    ])
      assert.deepEqual(getPartInquiryLinks(sku, changed), [], sku);
  }
  for (const [index, option] of options.entries()) {
    const url = new URL(option.href, "https://example.org");
    assert.equal(url.pathname, "/rfq");
    assert.deepEqual([...url.searchParams.keys()], ["product"]);
    const text = url.searchParams.get("product") ?? "";
    const lines = text.split("\n");
    const field =
      sku === "AF-MAC-WF-0033"
        ? "Feeder arrangement"
        : sku === "AF-CON-WW-0012"
          ? "Wire packaging"
          : "Part needed";
    const fieldIndex = sku === "AF-MAC-WF-0033" ? 6 : 4;
    const original = prompt.split("\n");
    assert.ok(
      original[fieldIndex].startsWith(
        field === "Feeder arrangement"
          ? "Separate or integrated feeder arrangement:"
          : field + " (",
      ),
    );
    assert.deepEqual(lines.slice(0, fieldIndex), original.slice(0, fieldIndex));
    assert.equal(lines[fieldIndex], field + ": " + option.label);
    const detail = lines[fieldIndex + 1];
    assert.deepEqual([option.cue, option.label, detail], expected[index], sku);
    assert.match(detail, /^[^0-9]+:$/);
    assert.deepEqual(lines.slice(fieldIndex + 2), original.slice(fieldIndex + 1));
    assert.ok(text.length <= rfqFieldLimits.productRequirements);
    assert.equal(getPartInquiryLinks(sku, text).length, 0);
    assert.equal(getPartInquiryLinks(sku, prompt.replace(sku, "AF-OTHER")).length, 0);
    assert.equal(getPartInquiryLinks(sku, prompt + "\n" + fields[1]).length, 0);
    const partial = buildRfqQuotationReadiness(
      { productRequirements: text, quantity: "", country: "", message: "" },
      [],
    );
    assert.equal(partial.status, "technical_details_needed");
    assert.ok(!partial.confirmedSignals.includes("Quantity or order plan provided"));
    assert.ok(!partial.confirmedSignals.includes("Destination country provided"));
  }
  const unanswered = buildRfqQuotationReadiness(
    { productRequirements: prompt, quantity: "", country: "", message: "" },
    [],
  );
  assert.equal(unanswered.status, "technical_details_needed");
  assert.ok(!unanswered.confirmedSignals.includes("Quantity or order plan provided"));
  assert.ok(!unanswered.confirmedSignals.includes("Destination country provided"));
  const readyForHumanReview = buildRfqQuotationReadiness(
    { productRequirements: prompt, quantity: "500 pcs", country: "Germany", message: "" },
    [],
  );
  assert.equal(readyForHumanReview.status, "ready_for_sales_review");
  assert.ok(readyForHumanReview.followUpItems.some((item) => /Verify compatibility/.test(item)));
}

for (const sku of expectedChoices.keys()) assert.ok(checkedSkus.has(sku), sku);
for (const sku of expectedIdentification.keys()) assert.ok(checkedSkus.has(sku), sku);
assert.ok(selectionDrafts >= 33, "Cover the full public selection checklist rollout.");
for (const sku of [
  "unknown",
  "constructor",
  "AF-MIG-CT-OTHER",
  "AF-ACC-CC-0012 ",
  "af-acc-cc-0012",
]) {
  assert.equal(getProductIdentificationRfqFields(sku), undefined);
  assert.deepEqual(getPartInquiryLinks(sku, ""), []);
}
for (const slug of ["robot-welding-torch", "wire-feeder"]) {
  const product = arcfortProducts.find((entry) => entry.slug === slug);
  const profile = getProductBuyingProfile(slug);
  assert.ok(product && profile);
  assert.equal(getProductIdentificationRfqFields(product.sku), undefined);
  assert.ok(profile.rfqFields.length >= 8, "Retain the existing full buying profile.");
}

console.log(
  `Product identification RFQ: ${checkedSkus.size} public drafts including ${selectionDrafts} selection checklists, CT0006 boundary and profile fallback passed.`,
);
