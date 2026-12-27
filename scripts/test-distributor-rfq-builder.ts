#!/usr/bin/env node

import assert from "node:assert/strict";
import { verifyPrivateBrief } from "./verify-rfq-brief.ts";
import { spawnSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { getTrackedLinkEvent } from "../lib/analytics-links.ts";
import { rfqWorkbookRevisions } from "../lib/content/rfq-workbooks.ts";
import {
  buildDistributorRfqDraft,
  buildDistributorRfqPrompt,
  distributorBuyerProfileOptions,
  distributorEvidenceOptions,
  distributorPackingOptions,
  distributorProductCategoryOptions,
  distributorSourcingStageOptions,
  getDistributorRfqReadiness,
} from "../lib/distributor-rfq-builder.ts";

const completeInput = {
  buyerProfile: distributorBuyerProfileOptions[0],
  productCategories: [distributorProductCategoryOptions[0], distributorProductCategoryOptions[2]],
  sourcingStage: distributorSourcingStageOptions[2],
  trialQuantity: "Mixed trial order; line quantities in attached workbook",
  repeatPlan: "Quarterly restocking after sample approval",
  destination: "Germany",
  packing: distributorPackingOptions[2],
  evidence: [distributorEvidenceOptions[0], distributorEvidenceOptions[3]],
  currentReferences: "Current torch labels and part photos will be attached.",
};

const readiness = getDistributorRfqReadiness(completeInput);
assert.equal(readiness.completeCount, readiness.totalCount);
assert.equal(readiness.isComplete, true);

const prompt = buildDistributorRfqPrompt(completeInput);
assert.match(prompt, /Distributor and importer mixed-product RFQ/);
assert.match(prompt, /MIG\/MAG torch parts, Plasma cutting consumables/);
assert.match(prompt, /Destination market: Germany/);
assert.match(prompt, /No compatibility, specification, price, certification/);
assert.doesNotMatch(prompt, /CE certified|ISO certified|guaranteed compatibility/i);

const draft = buildDistributorRfqDraft(completeInput);
verifyPrivateBrief(draft);
assert.equal(draft.quantity, completeInput.trialQuantity);
assert.match(draft.productRequirements, /Destination market: Germany/);

const hostilePrompt = buildDistributorRfqPrompt({
  ...completeInput,
  buyerProfile: "Exclusive worldwide partner",
  productCategories: ["Unsupported certified product"],
  evidence: ["Guaranteed compatibility certificate"],
  trialQuantity: "x".repeat(400),
  currentReferences: "y".repeat(500),
});
assert.match(hostilePrompt, /Buyer profile to be provided/);
assert.match(hostilePrompt, /Product range to be provided/);
assert.doesNotMatch(hostilePrompt, /Exclusive worldwide partner/);
assert.doesNotMatch(hostilePrompt, /Guaranteed compatibility certificate/);
assert.ok(hostilePrompt.includes("x".repeat(160)));
assert.ok(!hostilePrompt.includes("x".repeat(161)));
assert.ok(hostilePrompt.includes("y".repeat(240)));
assert.ok(!hostilePrompt.includes("y".repeat(241)));
assert.equal(
  getDistributorRfqReadiness({
    ...completeInput,
    buyerProfile: "Exclusive worldwide partner",
    productCategories: ["Unsupported certified product"],
    evidence: ["Guaranteed compatibility certificate"],
  }).completeCount,
  2,
);

const pageSource = readFileSync("app/(public)/distributor-supply/page.tsx", "utf8");
const componentSource = readFileSync("components/distributor/DistributorRfqBuilder.tsx", "utf8");
const downloadsSource = readFileSync("app/(public)/downloads/page.tsx", "utf8");
const sitemapSource = readFileSync("app/sitemap.ts", "utf8");

assert.match(pageSource, /<DistributorRfqBuilder \/>/);
assert.match(pageSource, /id="distributor-rfq-builder"/);
assert.match(pageSource, /<a\s+href="\/downloads\/arcfort-distributor-sourcing-guide\.pdf"/);
assert.doesNotMatch(
  pageSource,
  /<Link\s+href="\/downloads\/arcfort-distributor-sourcing-guide\.pdf"/,
);
assert.match(componentSource, /data-hide-sticky-contact-when-visible/);
assert.match(componentSource, /distributor_rfq_builder_start/);
assert.match(componentSource, /distributor_rfq_builder_continue/);
assert.match(componentSource, /arcfort-distributor-rfq-workbook\.xlsx/);
assert.match(downloadsSource, /arcfort-distributor-rfq-workbook\.xlsx/);
assert.equal(
  getTrackedLinkEvent(
    "/downloads/arcfort-distributor-rfq-workbook.xlsx",
    new URL("https://www.arcfortweld.com/distributor-supply"),
  )?.params.asset_key,
  "distributor_rfq_workbook",
);
assert.match(sitemapSource, /\.\.\.rfqWorkbookRevisions/);
const workbookPaths = rfqWorkbookRevisions.map((workbook) => workbook.path);
assert.equal(new Set(workbookPaths).size, workbookPaths.length);
assert.deepEqual(
  [...workbookPaths].sort(),
  Array.from(
    downloadsSource.matchAll(/href: "(\/downloads\/[^"]+\.xlsx)"/g),
    (match) => match[1],
  ).sort(),
);
assert.ok(workbookPaths.includes("/downloads/arcfort-distributor-rfq-workbook.xlsx"));

const workbookPath = "public/downloads/arcfort-distributor-rfq-workbook.xlsx";
const workbook = readFileSync(workbookPath);
assert.ok(statSync(workbookPath).size > 10_000);
assert.equal(workbook[0], 0x50);
assert.equal(workbook[1], 0x4b);
assert.match(workbook.toString("utf8"), /xl\/workbook\.xml/);

const workbookTests = spawnSync("python3", ["scripts/test-distributor-workbook.py"], {
  encoding: "utf8",
  timeout: 30_000,
});
assert.equal(
  workbookTests.status,
  0,
  workbookTests.error?.message || `${workbookTests.stdout}\n${workbookTests.stderr}`,
);

console.log("Distributor RFQ builder and workbook tests passed.");
