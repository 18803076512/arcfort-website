#!/usr/bin/env node

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { readCsvFile } from "./product-import-utils.ts";
import { products as catalog } from "../content/products.ts";
import { getProductBuyingProfile } from "../lib/content/product-buying-profiles.ts";
import { getProductSelectionChecklist } from "../lib/content/product-copy-profiles.ts";
import { getProductIdentification } from "../lib/content/product-identification.ts";
import { getProductIdentificationRfqFields } from "../lib/content/product-identification-rfq.ts";
import {
  getContactTipCatalogLength,
  getProductCardSpecificationRows,
  getProductOverviewSpecificationRows,
  getProductProcessLabel,
} from "../lib/content/product-presentation.ts";
import { getProductCatalogPage, isTigSwitchQuery } from "../lib/content/product-search.ts";
import type { Product, ProductCategory } from "../lib/content/schemas.ts";

function catalogProduct(sku: string) {
  const product = catalog.find((item) => item.sku === sku);
  assert.ok(product, `Missing catalog item: ${sku}`);
  return product;
}

// The catalog shows a family on page 58. It gives no material for this part.
// Guard the downloadable list independently of the on-page product projection.
const spotElectrode = catalogProduct("AF-CON-SE-0040");
assert.ok(spotElectrode.missingFields.includes("Material"));
for (const csvPath of [
  "data/import/products.csv",
  "public/downloads/arcfort-public-product-list.csv",
]) {
  const { headers, dataRows } = readCsvFile(csvPath);
  const matches = dataRows.filter((row) => row[headers.indexOf("sku")] === spotElectrode.sku);
  assert.equal(matches.length, 1, csvPath);
  assert.equal(matches[0][headers.indexOf("material")], "Available upon request", csvPath);
}

const identificationChecks = new Map([
  ["AF-CON-EH-0010", /holder alone.*cable and plug.*electrode size range/],
  ["AF-CON-WW-0012", /spool.*coil.*another pack format.*spool format/],
  ["AF-ACC-WC-0013", /plain cable.*one fitted end.*both ends fitted.*conductor cross-section/],
  ["AF-ACC-DC-0014", /a plug.*a socket.*both halves.*plug or socket/],
  [
    "AF-MIG-MT-0031",
    /complete MIG\/MAG torch.*front-end parts.*cable assembly.*cooling arrangement/,
  ],
  ["AF-MIG-MS-0032", /switch alone.*leads or plug.*switch with wiring/],
  ["AF-MAC-WF-0033", /separate or integrated feeder.*power-source connection/],
  ["AF-TIG-TT-0035", /complete torch.*torch head parts.*hose or lead.*head style/],
  ["AF-MAC-SG-0037", /gun alone.*chuck.*accessories.*fastener range/],
  ["AF-ACC-SA-0038", /stud chuck.*connector.*accessory type/],
  ["AF-CON-SE-0040", /electrode cap.*straight electrode.*another type/],
  ["AF-ACC-FA-0041", /drive mechanism.*spool shaft.*another feeder part.*wire feeder model/],
  ["AF-ACC-FM-0043", /flowmeter alone.*hose.*regulator.*required flow range/],
]);

for (const [sku, expected] of identificationChecks) {
  const product = catalogProduct(sku);
  const identification = getProductIdentification(sku, product.title);
  const selection = getProductSelectionChecklist(product.title);
  assert.ok(identification && selection, sku);
  assert.ok(identification.confirmation.includes(selection), sku);
  assert.match(identification.confirmation, expected, sku);
  if (sku === "AF-MAC-WF-0033") {
    assert.deepEqual(product.faq, getProductBuyingProfile(product.slug)?.faq);
    continue;
  }
  const answer = product.faq[0].answer;
  assert.match(answer, expected, sku);
  assert.ok(answer.includes(selection), sku);
  assert.match(answer, /quantity per item, destination country and packing requirements/, sku);
  const draft = getProductIdentificationRfqFields(sku);
  assert.ok(draft, sku);
  assert.match(draft.join(" "), expected, sku);
}
for (const item of catalog) {
  if (!identificationChecks.has(item.sku)) {
    assert.equal(getProductIdentification(item.sku, item.title), undefined, item.sku);
  }
}

for (const [sku, process] of [
  ["AF-CON-EH-0010", "MMA"],
  ["AF-CON-EL-0011", "MMA"],
  ["AF-CON-WW-0012", "MIG/MAG"],
  ["AF-CON-SE-0040", "Resistance Spot Welding"],
  ["AF-MAC-WF-0033", "MIG/MAG"],
  ["AF-MAC-SG-0037", "Stud Welding"],
  ["AF-ACC-SA-0038", "Stud Welding"],
  ["AF-ACC-FA-0041", "General Welding"],
]) {
  assert.equal(getProductProcessLabel(catalogProduct(sku)), process, sku);
}

for (const sku of ["AF-MIG-MS-0032", "AF-MAC-WF-0033", "AF-MAC-SG-0037", "AF-ACC-PC-0042"]) {
  const product = catalogProduct(sku);
  for (const rows of [getProductCardSpecificationRows, getProductOverviewSpecificationRows]) {
    assert.deepEqual(
      rows(product)[0],
      { label: "Application", value: product.applications[0] },
      sku,
    );
  }
  // The full specification table still records why a thread is absent.
  assert.ok(
    product.specifications.some((row) => row.label === "Thread" && row.value === "Not applicable"),
  );
}

assert.ok(
  getProductOverviewSpecificationRows(catalogProduct("AF-TIG-CL-0009")).some(
    (row) => row.label === "Thread" && row.value.includes("select by collet length"),
  ),
  "Preserve non-applicability notes that include selection guidance.",
);

for (const [sku, length] of [
  ["AF-MIG-CT-0004", "25 mm"],
  ["AF-MIG-CT-0005", "25 mm"],
  ["AF-MIG-CT-0006", "27 mm"],
]) {
  const product = catalogProduct(sku);
  assert.equal(getContactTipCatalogLength(product), length);
  assert.equal(getContactTipCatalogLength({ ...product, specifications: [] }), undefined);
}
assert.equal(getContactTipCatalogLength(catalogProduct("AF-MIG-GN-0008")), undefined);

const categories = [
  { slug: "mig-mag-torch-parts", title: "MIG/MAG Torch Parts" },
  { slug: "tig-torch-parts", title: "TIG Torch Parts" },
  { slug: "plasma-cutting-consumables", title: "Plasma Cutting Consumables" },
  { slug: "welding-accessories", title: "Welding Accessories" },
] as unknown as ProductCategory[];

const products = [
  {
    slug: "mig-contact-tip",
    title: "MIG Contact Tip",
    sku: "AF-MIG-CT-0005",
    categorySlug: "mig-mag-torch-parts",
    shortDescription: "Contact tip for MIG/MAG welding torch front-end supply.",
    description: "MIG/MAG torch consumable for distributor and repair requirements.",
    applications: ["MIG/MAG welding"],
    specifications: [
      {
        label: "Compatible Model",
        value: "15AK / MB15 reference family; confirm by sample, drawing or model number",
      },
    ],
    dataStatus: "needs_review",
    compatibilityStatus: "reference_only",
    sourceType: "official_catalog",
  },
  {
    slug: "tig-ceramic-cup",
    title: "TIG Ceramic Cup",
    sku: "AF-TIG-CC-0004",
    categorySlug: "tig-torch-parts",
    shortDescription: "Ceramic cup for TIG welding torch front-end supply.",
    description: "TIG torch part for GTAW equipment service and distributor requirements.",
    applications: ["TIG welding"],
    specifications: [],
  },
  {
    slug: "plasma-electrode",
    title: "Plasma Electrode",
    sku: "AF-PLA-EL-0007",
    categorySlug: "plasma-cutting-consumables",
    shortDescription: "Electrode for plasma cutting torch consumable supply.",
    description: "Plasma cutting consumable for industrial cutting equipment.",
    applications: ["Plasma cutting"],
    specifications: [],
  },
  {
    slug: "welding-cable-connector",
    title: "Welding Cable Connector",
    sku: "AF-ACC-CC-0012",
    categorySlug: "welding-accessories",
    shortDescription: "Cable connector for general welding equipment supply.",
    description: "Welding accessory for distributor and repair requirements.",
    applications: ["Welding equipment connection"],
    specifications: [],
  },
  {
    // Synthetic negative fixture: model names in hidden/internal data must not establish a match.
    slug: "general-contact-tip-test-fixture",
    title: "General Contact Tip",
    sku: "AF-TEST-CT-9006",
    categorySlug: "mig-mag-torch-parts",
    shortDescription: "General contact tip for torch maintenance.",
    description: "Separate sourcing reference with fit subject to sample or drawing review.",
    applications: ["MIG/MAG welding"],
    specifications: [
      {
        label: "Compatible Model",
        value: "General reference family; confirm by sample or drawing",
      },
      { label: "Image Name", value: "15AK MB15 hiddenimagesentinel" },
      { label: "Product Name", value: "hiddenproductnamesentinel" },
      { label: "SKU", value: "hiddenskusentinel" },
      { label: "Category", value: "hiddencategorysentinel" },
      { label: "Thread", value: "unknown" },
      { label: "OEM Reference", value: "TBD" },
      { label: "Technical Detail", value: "lowsignalsentinel details available upon request" },
      { label: "Packaging", value: "Standard export packing packagingsentinel" },
      { label: "publiclabelsentinel", value: "Selection reference; review by sample or drawing" },
    ],
    sourceReference: "15AK MB15 privatesourcesentinel",
    notes_internal: "privatenotessentinel",
  },
] as unknown as Product[];

const originalProducts = structuredClone(products);
const originalCategories = structuredClone(categories);

function search(query: string, category?: string) {
  return getProductCatalogPage({
    products,
    categories,
    searchParams: { q: query, category },
  }).items.map(({ product }) => product.slug);
}

// Synthetic diameters check search precision without publishing a product claim.
const measuredProducts = ["0.8", "1.0", "1.2", "11.0", "1.8"].map((size, i) => ({
  ...products[0],
  sku: "AF-TEST-CT-000" + i,
  slug: "synthetic-tip-" + i,
  title: "MIG Contact Tip M6 " + size + "mm",
  specifications: [],
}));

function measuredSearch(q: string, category?: string) {
  return getProductCatalogPage({
    products: measuredProducts,
    categories,
    searchParams: { q, category },
  }).items.map(({ product }) => product.sku);
}

for (const q of [
  "MIG contact tip 1,0 mm",
  "MIG Contact Tip M6 1.0mm",
  "MIG contact tip Ø1.0mm",
  "导电嘴Φ1,0毫米",
  "M6 ⌀ 1.00 mm",
  "导电嘴1,0 mm",
  "導電嘴１，０毫米",
  "M6 导电嘴1,0 mm",
  "1mm",
]) {
  assert.deepEqual(measuredSearch(q), ["AF-TEST-CT-0001"], q);
}
for (const q of ["0,8mm", ".8mm", "Ø.8 mm", "M6 ,8mm", "导电嘴Φ,8毫米", "M6-0.8mm"]) {
  assert.deepEqual(measuredSearch(q), ["AF-TEST-CT-0000"], q);
}
assert.deepEqual(measuredSearch("1.8mm"), ["AF-TEST-CT-0004"]);
assert.deepEqual(measuredSearch(".0mm"), []);
assert.deepEqual(measuredSearch("1,2 mm"), ["AF-TEST-CT-0002"]);
assert.deepEqual(measuredSearch("11,0 mm"), ["AF-TEST-CT-0003"]);
assert.deepEqual(measuredSearch("Ø11,0 mm"), ["AF-TEST-CT-0003"]);
assert.deepEqual(measuredSearch("1,0 mm", "tig-torch-parts"), []);
for (const q of [
  "MIG сопло",
  "TIG 스위치",
  "MIG contact tip 1,000 mm",
  "MIG contact tip 1.000mm",
  "MIG contact tip 1,0",
  "MIG contact tip 1, 0 mm",
  "AF-TEST-CT-0001 1.2mm",
  "AFTESTCT0001 сопло",
  "导电嘴1.0mm 1,2mm",
]) {
  assert.deepEqual(measuredSearch(q), [], q);
}
assert.deepEqual(search("MIG сопло"), []);
assert.deepEqual(search("TIG 스위치"), []);
for (const q of ["TIG torch switch", "GTAW gun switch", "TIG焊枪开关", "ＴＩＧ 開關"]) {
  assert.equal(isTigSwitchQuery(q), true, q);
}
for (const q of ["MIG torch switch", "TIG torch", "TIG switch cable", "MIG TIG switch"]) {
  assert.equal(isTigSwitchQuery(q), false, q);
}

for (const q of [
  "MIG contact tip >1.0 mm",
  "MIG contact tip ≤1.0mm",
  "导电嘴≥1,0mm",
  "MIG contact tip -1.0mm",
  "导电嘴−1.0毫米",
  "导电嘴−Ø1,0mm",
  "导电嘴−.8mm",
  "−.0mm",
  "−,8 mm",
  "−Ø.8mm",
  ".8–1.0mm",
  "MIG contact tip 1 ,8 mm",
  "1 .8mm",
  "MIG contact tip 0.8–1.0 mm",
  "MIG contact tip 0.8 mm to 1.2 mm",
  "导电嘴0.8至1.0毫米",
  "MIG contact tip 1.0 ± 0.1 mm",
  "AF-TEST-CT-0001 <1 mm",
]) {
  const result = getProductCatalogPage({
    products: measuredProducts,
    categories,
    searchParams: { q },
  });
  assert.equal(result.totalMatches, 0, q);
  assert.equal(result.searchHint, "measurement", q);
  assert.equal(result.query, q);
}
assert.deepEqual(measuredSearch("M6 1,00 mm"), ["AF-TEST-CT-0001"]);
assert.deepEqual(measuredSearch("AF-TEST-CT-0001 1 mm"), ["AF-TEST-CT-0001"]);
assert.deepEqual(measuredSearch("M6-1.0mm"), ["AF-TEST-CT-0001"]);

const sameSuffixProducts = [
  { ...products[2], sku: "AF-PLA-SH-0010", title: "Plasma Shield" },
  { ...products[1], sku: "AF-TIG-GL-0010", description: "Plasma workshop supply list." },
];
for (const q of ["AF-PLA-SH-0010", "AF PLA SH 0010", "AFPLASH0010"]) {
  const result = getProductCatalogPage({
    products: sameSuffixProducts,
    categories,
    searchParams: { q },
  });
  assert.deepEqual(
    result.items.map(({ product }) => product.sku),
    ["AF-PLA-SH-0010"],
    q,
  );
}
assert.deepEqual(measuredSearch("AF-TEST-CT-0001 1,0 mm"), ["AF-TEST-CT-0001"]);
assert.deepEqual(measuredSearch("AFTESTCT0001 1,2 mm"), []);
assert.deepEqual(measuredSearch("AF-TEST-CT-0001 AF-TEST-CT-0002"), []);

for (const [q, hint] of [
  ["MIG сопло", "language"],
  ["MIG ø", "language"],
  ["MIG Ø1.0mm сопло", "language"],
  ["MIG contact tip 1,000 mm", "measurement"],
  ["导电嘴1,0 mm", undefined],
] as const) {
  const result = getProductCatalogPage({ products, categories, searchParams: { q } });
  assert.equal(result.searchHint, hint);
  assert.equal(result.query, q);
}

assert.deepEqual(search("plasma cutter consumables"), ["plasma-electrode"]);
assert.deepEqual(search("TIG gun parts"), ["tig-ceramic-cup"]);
assert.deepEqual(search("GTAW torch components"), ["tig-ceramic-cup"]);
assert.deepEqual(search("parts of a TIG welding torch"), ["tig-ceramic-cup"]);
assert.deepEqual(search("AF-MIG-CT-0005"), ["mig-contact-tip"]);
assert.deepEqual(search("AFMIGCT0005"), ["mig-contact-tip"]);
assert.deepEqual(search("af mig ct 0005"), ["mig-contact-tip"]);
assert.deepEqual(search("AFMIGCT0005X"), []);
assert.equal(search("welding accessories")[0], "welding-cable-connector");
assert.deepEqual(search("plasma electrodes"), ["plasma-electrode"]);
assert.deepEqual(search("plasma electrode suppliers"), ["plasma-electrode"]);
assert.deepEqual(search("OEM TIG torch parts"), ["tig-ceramic-cup"]);

// Recognized Chinese names narrow the public catalog; unknown text stays part of the query.
const contactTipResults = ["general-contact-tip-test-fixture", "mig-contact-tip"];
assert.deepEqual(search("导电嘴"), contactTipResults);
assert.deepEqual(search("导电咀"), contactTipResults);
assert.deepEqual(search("導電嘴"), contactTipResults);
assert.deepEqual(search("陶瓷杯"), ["tig-ceramic-cup"]);
assert.deepEqual(search("等离子 电极"), ["plasma-electrode"]);
assert.deepEqual(search("导电嘴", "tig-torch-parts"), []);
assert.deepEqual(search("未知零件"), []);
assert.deepEqual(search("未知零件 AF-MIG-CT-0005"), []);
assert.deepEqual(search("未知零件 contact tip"), []);
assert.deepEqual(search("导电嘴 AFMIGCT0005"), ["mig-contact-tip"]);
assert.deepEqual(search("ＡＦ－ＭＩＧ－ＣＴ－０００５导电嘴"), ["mig-contact-tip"]);
assert.deepEqual(search("导电嘴 AF-PLA-EL-0007"), []);
assert.deepEqual(search("15AK导电嘴"), ["mig-contact-tip"]);
assert.deepEqual(search("！！！"), []);
assert.deepEqual(search("constructor"), []);
assert.equal(search("").length, products.length);

// Neither model appears in the reference product's title, SKU, descriptions or applications.
assert.deepEqual(search("15AK"), ["mig-contact-tip"]);
assert.deepEqual(search("MB15 contact tip"), ["mig-contact-tip"]);
assert.deepEqual(search("MB15 contact tips"), ["mig-contact-tip"]);
assert.deepEqual(search("15AK", "mig-mag-torch-parts"), ["mig-contact-tip"]);
assert.deepEqual(search("MB15 contact tip", "mig-mag-torch-parts"), ["mig-contact-tip"]);
assert.deepEqual(search("15AK", "tig-torch-parts"), []);
assert.deepEqual(search("MB15 contact tip", "tig-torch-parts"), []);

// Public specification values can match; row labels, hidden rows and private data cannot.
assert.deepEqual(search("Selection reference"), ["general-contact-tip-test-fixture"]);
for (const excludedQuery of [
  "hiddenimagesentinel",
  "hiddenproductnamesentinel",
  "hiddenskusentinel",
  "hiddencategorysentinel",
  "unknown",
  "TBD",
  "lowsignalsentinel",
  "packagingsentinel",
  "publiclabelsentinel",
  "privatesourcesentinel",
  "privatenotessentinel",
]) {
  assert.deepEqual(search(excludedQuery), [], `Excluded data matched query: ${excludedQuery}`);
}

assert.deepEqual(products[0].specifications, [
  {
    label: "Compatible Model",
    value: "15AK / MB15 reference family; confirm by sample, drawing or model number",
  },
]);
assert.equal(products[0].dataStatus, "needs_review");
assert.equal(products[0].compatibilityStatus, "reference_only");
assert.equal(products[0].sourceType, "official_catalog");
assert.deepEqual(products, originalProducts, "Search mutated its product input");
assert.deepEqual(categories, originalCategories, "Search mutated its category input");

const productCenterSource = readFileSync(
  new URL("../app/(public)/products/page.tsx", import.meta.url),
  "utf8",
);
const productFinderSource = readFileSync(
  new URL("../components/products/ProductFinderForm.tsx", import.meta.url),
  "utf8",
);

assert.match(productCenterSource, /isTigSwitchQuery\(catalog\.query\)/);
assert.match(productCenterSource, /href="\/guides\/tig-torch-switch-replacement-compatibility"/);
assert.match(
  productCenterSource,
  /href="\/downloads\/arcfort-tig-torch-switch-identification\.csv"/,
);
assert.match(productCenterSource, /id="product-finder"/);
assert.match(productCenterSource, /productListWhatsAppHref/);
assert.match(productCenterSource, /faqJsonLd\(\[\.\.\.productCenterFaq\]\)/);
assert.match(productFinderSource, /action="\/products#product-catalog"/);
assert.match(productFinderSource, /if \(nextCategory\) params\.set\("category", nextCategory\)/);

console.log("Product catalog search synonym and public specification tests passed.");
