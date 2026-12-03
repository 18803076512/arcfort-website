#!/usr/bin/env node

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  rfqFieldLimits,
  rfqMaxFileSize,
  type RfqTextValues,
  validateRfqFiles,
  validateRfqTextValues,
} from "../lib/rfq-constraints.ts";
import { applyRfqQuickTemplate } from "../lib/rfq-quick-template.ts";
import { validateRfqFileContents } from "../lib/rfq-file-content.ts";
import { buildRfqAttachmentMetadata, buildRfqEmailAttachments } from "../lib/rfq-attachments.ts";
import {
  getRfqSubmissionFailureMessage,
  isRfqSubmissionAbortError,
  runRfqRequestWithDeadline,
  rfqSubmissionTimeoutMs,
  rfqSubmissionTimeoutSeconds,
} from "../lib/rfq-client.ts";
import {
  createFixedWindowRateLimiter,
  getRfqRateLimitClientKey,
  getRfqRateLimitHeaders,
} from "../lib/rfq-rate-limit.ts";
import { createRfqReference } from "../lib/rfq-reference.ts";
import {
  createRfqEmailIdempotencyKey,
  createRfqReferenceFromSubmissionToken,
  createRfqSubmissionToken,
  getOrCreateRfqSubmissionAttempt,
  isRfqSubmissionTokenCurrent,
  normalizeRfqSubmissionToken,
  rfqEmailIdempotencyWindowHours,
} from "../lib/rfq-idempotency.ts";
import { isTrustedRfqRequest } from "../lib/rfq-request-security.ts";
import { buildRfqProductRequirements, formatRfqListItems } from "../lib/rfq-list.ts";
import {
  buildRfqStorageObjectUrl,
  buildRfqStorageUpsertUrl,
  normalizeSupabaseUrl,
  rfqStorageConflictColumn,
  rfqStorageInsertPreference,
  rfqStorageObjectUpsertHeader,
} from "../lib/rfq-storage.ts";

const validValues: RfqTextValues = {
  name: "Alex Buyer",
  company: "Industrial Distributor Ltd.",
  email: "buyer@example.com",
  whatsapp: "+1 000 000 0000",
  country: "United States",
  productRequirements: "MIG contact tips, M6, quantity 500 pcs.",
  quantity: "500 pcs",
  message: "Please confirm packaging and lead time.",
};

const starter = {
  productRequirements: "Add the exact replacement part.",
  quantity: "",
  message: "Please quote.",
};
const originalDraft = {
  productRequirements: "Product: MIG Contact Tip\nSKU: AF-MIG-CT-0004",
  quantity: "500 pcs",
  message: "Keep our note.",
  contact: "Synthetic fixture",
};
const draftWithStarter = applyRfqQuickTemplate(originalDraft, starter);
assert.deepEqual(draftWithStarter, {
  ...originalDraft,
  productRequirements: originalDraft.productRequirements + "\n\n" + starter.productRequirements,
});
assert.equal(applyRfqQuickTemplate(draftWithStarter, starter), draftWithStarter);
const otherStarter = { ...starter, productRequirements: "Add OEM packaging details." };
const combinedDraft = applyRfqQuickTemplate(draftWithStarter, otherStarter);
assert.equal(applyRfqQuickTemplate(combinedDraft, starter), combinedDraft);
assert.equal(combinedDraft.productRequirements.split("\n\n").length, 3);
const clearedDraft = {
  ...draftWithStarter,
  productRequirements: originalDraft.productRequirements,
};
assert.deepEqual(applyRfqQuickTemplate(clearedDraft, starter), draftWithStarter);

assert.deepEqual(validateRfqTextValues(validValues), {});

const abortError = new Error("Request aborted");
abortError.name = "AbortError";
assert.equal(rfqSubmissionTimeoutMs, 45_000);
assert.equal(rfqSubmissionTimeoutSeconds, 45);
assert.equal(isRfqSubmissionAbortError(abortError), true);
assert.equal(isRfqSubmissionAbortError(new Error("Network unavailable")), false);
assert.match(
  getRfqSubmissionFailureMessage(abortError),
  /contact our sales team.*attempt reference.*before submitting again/i,
);
assert.match(
  getRfqSubmissionFailureMessage(new Error("Network unavailable"), false),
  /was not sent/i,
);
assert.match(
  getRfqSubmissionFailureMessage(new Error("Network unavailable")),
  /check your email.*contact our sales team.*before submitting again/i,
);

let stalledRequestCalls = 0;
let stalledRequestSignal: AbortSignal | undefined;
let testWatchdog: ReturnType<typeof setTimeout> | undefined;
const deadlineStart = Date.now();
try {
  await assert.rejects(
    Promise.race([
      runRfqRequestWithDeadline((signal) => {
        stalledRequestCalls++;
        stalledRequestSignal = signal;
        return new Promise<Response>(() => {});
      }, 20),
      new Promise<never>((_, reject) => {
        testWatchdog = setTimeout(() => reject(new Error("RFQ deadline did not settle.")), 1000);
      }),
    ]),
    (error) => isRfqSubmissionAbortError(error),
  );
} finally {
  if (testWatchdog !== undefined) {
    clearTimeout(testWatchdog);
  }
}
assert.equal(stalledRequestCalls, 1);
assert.equal(stalledRequestSignal?.aborted, true);
assert.ok(Date.now() - deadlineStart < 1000);

const missingEmail = validateRfqTextValues({
  ...validValues,
  email: "",
});
assert.equal(missingEmail.email, "This field is required.");

const invalidEmail = validateRfqTextValues({
  ...validValues,
  email: "buyer-at-example.com",
});
assert.equal(invalidEmail.email, "Please enter a valid business email address.");

const longCompany = validateRfqTextValues({
  ...validValues,
  company: "A".repeat(rfqFieldLimits.company + 1),
});
assert.match(longCompany.company ?? "", /160 characters or fewer/);

const lineItemRequirements = [
  {
    sku: "AF-MIG-CT-0005",
    name: "MIG Contact Tip M6 1.0mm",
    category: "MIG/MAG Torch Parts",
    categorySlug: "mig-mag-torch-parts",
    slug: "mig-contact-tip-m6-1-0mm",
    requestedQuantity: "500 pcs",
    buyerReference: "MB15 reference, drawing item 2",
  },
];

assert.equal(
  formatRfqListItems(lineItemRequirements),
  "1. MIG Contact Tip M6 1.0mm | SKU: AF-MIG-CT-0005 | Category: MIG/MAG Torch Parts | Requested quantity: 500 pcs | Buyer reference: MB15 reference, drawing item 2",
);
assert.match(
  buildRfqProductRequirements(lineItemRequirements, "Private label bag required."),
  /Additional product requirements:\nPrivate label bag required\./,
);
assert.doesNotMatch(
  formatRfqListItems([
    {
      ...lineItemRequirements[0],
      requestedQuantity: "",
      buyerReference: "",
    },
  ]),
  /Requested quantity|Buyer reference/,
);

assert.equal(
  validateRfqFiles([{ name: "drawing.exe", size: 1024 }]),
  "Allowed files: PDF, Excel, CSV, Word, JPG and PNG.",
);
assert.equal(validateRfqFiles([{ name: "drawing.pdf", size: 1024 }]), null);
assert.equal(
  validateRfqFiles([{ name: "drawing.pdf", size: rfqMaxFileSize + 1 }]),
  "Total attachment size must be 4 MB or smaller.",
);

const validFileFixtures = [
  new File([new TextEncoder().encode("%PDF-1.7\n")], "drawing.pdf"),
  new File([new Uint8Array([0xff, 0xd8, 0xff, 0xe0])], "sample.jpg"),
  new File([new Uint8Array([0xff, 0xd8, 0xff, 0xe1])], "sample.jpeg"),
  new File([new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])], "sample.png"),
  new File([new Uint8Array([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1])], "product-list.xls"),
  new File([new Uint8Array([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1])], "requirements.doc"),
  new File(
    [
      new Uint8Array([0x50, 0x4b, 0x03, 0x04]),
      new TextEncoder().encode("[Content_Types].xml xl/workbook.xml"),
    ],
    "product-list.xlsx",
  ),
  new File(
    [
      new Uint8Array([0x50, 0x4b, 0x03, 0x04]),
      new TextEncoder().encode("[Content_Types].xml word/document.xml"),
    ],
    "requirements.docx",
  ),
  new File([new TextEncoder().encode("sku,quantity\nAF-MIG-CT-0001,500\n")], "products.csv"),
  new File(
    [new Uint8Array([0xff, 0xfe, 0x73, 0x00, 0x6b, 0x00, 0x75, 0x00, 0x0a, 0x00])],
    "products-utf16.csv",
  ),
];

for (const file of validFileFixtures) {
  assert.equal(await validateRfqFileContents([file]), null);
}

const oemProjectBriefBytes = readFileSync("public/downloads/arcfort-oem-project-brief.xlsx");
const oemProjectBrief = new File([oemProjectBriefBytes], "arcfort-oem-project-brief.xlsx", {
  type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
});
assert.equal(validateRfqFiles([oemProjectBrief]), null);
assert.equal(await validateRfqFileContents([oemProjectBrief]), null);

const plasmaRfqWorkbookBytes = readFileSync("public/downloads/arcfort-plasma-consumables-rfq.xlsx");
const plasmaRfqWorkbook = new File(
  [plasmaRfqWorkbookBytes],
  "arcfort-plasma-consumables-rfq.xlsx",
  {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  },
);
assert.equal(validateRfqFiles([plasmaRfqWorkbook]), null);
assert.equal(await validateRfqFileContents([plasmaRfqWorkbook]), null);

const weldingMachineRfqWorkbookBytes = readFileSync(
  "public/downloads/arcfort-welding-machine-rfq.xlsx",
);
const weldingMachineRfqWorkbook = new File(
  [weldingMachineRfqWorkbookBytes],
  "arcfort-welding-machine-rfq.xlsx",
  {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  },
);
assert.equal(validateRfqFiles([weldingMachineRfqWorkbook]), null);
assert.equal(await validateRfqFileContents([weldingMachineRfqWorkbook]), null);

const distributorRfqWorkbookBytes = readFileSync(
  "public/downloads/arcfort-distributor-rfq-workbook.xlsx",
);
const distributorRfqWorkbook = new File(
  [distributorRfqWorkbookBytes],
  "arcfort-distributor-rfq-workbook.xlsx",
  {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  },
);
assert.equal(validateRfqFiles([distributorRfqWorkbook]), null);
assert.equal(await validateRfqFileContents([distributorRfqWorkbook]), null);

assert.match(
  (await validateRfqFileContents([
    new File([new Uint8Array([0x4d, 0x5a, 0x90, 0x00])], "renamed.pdf"),
  ])) ?? "",
  /does not match its file extension/,
);
assert.match(
  (await validateRfqFileContents([
    new File([new Uint8Array([0x50, 0x4b, 0x03, 0x04])], "renamed.docx"),
  ])) ?? "",
  /does not match its file extension/,
);
assert.match(
  (await validateRfqFileContents([
    new File([new Uint8Array([0x4d, 0x5a, 0x00, 0x01])], "renamed.csv"),
  ])) ?? "",
  /does not match its file extension/,
);
assert.match(
  (await validateRfqFileContents([new File([new Uint8Array([0xef, 0xbb, 0xbf])], "empty.csv")])) ??
    "",
  /does not match its file extension/,
);

assert.equal(
  createRfqReference(new Date("2026-07-26T08:00:00.000Z"), "12345678-abcd-4000-8000-123456789abc"),
  "AF-RFQ-20260726-12345678",
);

const submissionUuid = "12345678-abcd-4000-8000-123456789abc";
const alternateSubmissionUuid = "87654321-dcba-4000-8000-cba987654321";
const submissionToken = createRfqSubmissionToken(
  new Date("2026-08-02T08:00:00.000Z"),
  submissionUuid,
);
assert.equal(submissionToken, "20260802-12345678-abcd-4000-8000-123456789abc");
assert.equal(
  normalizeRfqSubmissionToken("20260802-12345678-ABCD-4000-8000-123456789ABC"),
  submissionToken,
);
assert.equal(normalizeRfqSubmissionToken("20260230-12345678-abcd-4000-8000-123456789abc"), null);
assert.equal(normalizeRfqSubmissionToken("not-a-submission-token"), null);
assert.equal(
  isRfqSubmissionTokenCurrent(submissionToken, new Date("2026-08-02T23:59:00.000Z")),
  true,
);
assert.equal(
  isRfqSubmissionTokenCurrent(submissionToken, new Date("2026-08-03T00:01:00.000Z")),
  true,
);
assert.equal(
  isRfqSubmissionTokenCurrent(submissionToken, new Date("2026-08-04T00:01:00.000Z")),
  false,
);
assert.equal(createRfqReferenceFromSubmissionToken(submissionToken), "AF-RFQ-20260802-12345678");
assert.equal(rfqEmailIdempotencyWindowHours, 24);
assert.equal(
  createRfqEmailIdempotencyKey("sales", submissionToken),
  `arcfort-rfq-sales/${submissionToken}`,
);
assert.equal(
  createRfqEmailIdempotencyKey("buyer", submissionToken),
  `arcfort-rfq-buyer/${submissionToken}`,
);
assert.notEqual(
  createRfqEmailIdempotencyKey("sales", submissionToken),
  createRfqEmailIdempotencyKey("buyer", submissionToken),
);
assert.ok(createRfqEmailIdempotencyKey("sales", submissionToken).length <= 256);

const firstSubmissionAttempt = getOrCreateRfqSubmissionAttempt(
  null,
  "unchanged-form",
  new Date("2026-08-02T08:00:00.000Z"),
  submissionUuid,
);
const retriedSubmissionAttempt = getOrCreateRfqSubmissionAttempt(
  firstSubmissionAttempt,
  "unchanged-form",
  new Date("2026-08-02T08:01:00.000Z"),
  alternateSubmissionUuid,
);
const changedSubmissionAttempt = getOrCreateRfqSubmissionAttempt(
  firstSubmissionAttempt,
  "changed-form",
  new Date("2026-08-02T08:01:00.000Z"),
  alternateSubmissionUuid,
);
const expiredSubmissionAttempt = getOrCreateRfqSubmissionAttempt(
  firstSubmissionAttempt,
  "unchanged-form",
  new Date("2026-08-04T08:01:00.000Z"),
  alternateSubmissionUuid,
);
assert.equal(retriedSubmissionAttempt.token, firstSubmissionAttempt.token);
assert.notEqual(changedSubmissionAttempt.token, firstSubmissionAttempt.token);
assert.equal(changedSubmissionAttempt.fingerprint, "changed-form");
assert.notEqual(expiredSubmissionAttempt.token, firstSubmissionAttempt.token);

assert.equal(normalizeSupabaseUrl("https://project.supabase.co///"), "https://project.supabase.co");
assert.equal(
  buildRfqStorageObjectUrl(
    "https://project.supabase.co/",
    "rfq attachments",
    "af-rfq-20260802/1-drawing #1.pdf",
  ),
  "https://project.supabase.co/storage/v1/object/rfq%20attachments/af-rfq-20260802/1-drawing%20%231.pdf",
);
assert.equal(
  buildRfqStorageUpsertUrl("https://project.supabase.co/", "rfq inquiries"),
  "https://project.supabase.co/rest/v1/rfq%20inquiries?on_conflict=reference",
);
assert.equal(rfqStorageConflictColumn, "reference");
assert.equal(rfqStorageInsertPreference, "resolution=ignore-duplicates,return=minimal");
assert.equal(rfqStorageObjectUpsertHeader, "true");

const productionUrl = "https://www.arcfortweld.com";

assert.equal(
  isTrustedRfqRequest({
    requestUrl: `${productionUrl}/api/rfq`,
    requestHost: "www.arcfortweld.com",
    origin: productionUrl,
    fetchSite: "same-origin",
    productionUrl,
  }),
  true,
);
assert.equal(
  isTrustedRfqRequest({
    requestUrl: "https://arcfort-preview.vercel.app/api/rfq",
    requestHost: "arcfort-preview.vercel.app",
    origin: "https://arcfort-preview.vercel.app",
    fetchSite: "same-origin",
    productionUrl,
  }),
  true,
);
assert.equal(
  isTrustedRfqRequest({
    requestUrl: `${productionUrl}/api/rfq`,
    requestHost: "www.arcfortweld.com",
    origin: null,
    fetchSite: null,
    productionUrl,
  }),
  true,
);
assert.equal(
  isTrustedRfqRequest({
    requestUrl: `${productionUrl}/api/rfq`,
    requestHost: "www.arcfortweld.com",
    origin: "https://untrusted.example",
    fetchSite: "cross-site",
    productionUrl,
  }),
  false,
);
assert.equal(
  isTrustedRfqRequest({
    requestUrl: `${productionUrl}/api/rfq`,
    requestHost: "www.arcfortweld.com",
    origin: "not-a-valid-origin",
    fetchSite: null,
    productionUrl,
  }),
  false,
);
assert.equal(
  isTrustedRfqRequest({
    requestUrl: "http://localhost:3104/api/rfq",
    requestHost: "127.0.0.1:3104",
    origin: "http://127.0.0.1:3104",
    fetchSite: "same-origin",
    productionUrl,
  }),
  true,
);

const testRateLimiter = createFixedWindowRateLimiter({
  limit: 2,
  windowMs: 1000,
  maxEntries: 2,
});
const firstAttempt = testRateLimiter.check("buyer-a", 1000);
const secondAttempt = testRateLimiter.check("buyer-a", 1100);
const blockedAttempt = testRateLimiter.check("buyer-a", 1200);
const resetAttempt = testRateLimiter.check("buyer-a", 2000);

assert.deepEqual(
  {
    allowed: firstAttempt.allowed,
    remaining: firstAttempt.remaining,
    resetAt: firstAttempt.resetAt,
  },
  {
    allowed: true,
    remaining: 1,
    resetAt: 2000,
  },
);
assert.equal(secondAttempt.allowed, true);
assert.equal(secondAttempt.remaining, 0);
assert.equal(blockedAttempt.allowed, false);
assert.equal(blockedAttempt.retryAfterSeconds, 1);
assert.equal(resetAttempt.allowed, true);
assert.equal(resetAttempt.remaining, 1);
assert.equal(resetAttempt.resetAt, 3000);

const rateLimitHeaders = getRfqRateLimitHeaders(blockedAttempt);
assert.equal(rateLimitHeaders["X-RateLimit-Limit"], "2");
assert.equal(rateLimitHeaders["X-RateLimit-Remaining"], "0");
assert.equal(rateLimitHeaders["X-RateLimit-Reset"], "2");
assert.equal(rateLimitHeaders["X-RateLimit-Policy"], "2;w=1");

const forwardedHeaders = new Headers({
  "x-vercel-forwarded-for": "203.0.113.25",
  "user-agent": "Test Browser",
});
assert.equal(
  getRfqRateLimitClientKey(forwardedHeaders),
  getRfqRateLimitClientKey(forwardedHeaders),
);
assert.notEqual(
  getRfqRateLimitClientKey(forwardedHeaders),
  getRfqRateLimitClientKey(
    new Headers({
      "x-vercel-forwarded-for": "203.0.113.26",
      "user-agent": "Test Browser",
    }),
  ),
);

const identityFiles = [
  new File([new Uint8Array([0xff, 0xd8, 0xff, 0x01])], "正面.jpg", { type: "image/jpeg" }),
  new File([new Uint8Array([0xff, 0xd8, 0xff, 0x02])], "背面.jpg", { type: "image/jpeg" }),
  new File(["%PDF-1.7\nfirst drawing"], "drawing.pdf", { type: "application/pdf" }),
  new File(["%PDF-1.7\nsecond drawing"], "drawing.pdf", { type: "application/pdf" }),
];
assert.equal(validateRfqFiles(identityFiles), null);
assert.equal(await validateRfqFileContents(identityFiles), null);
const identityMetadata = buildRfqAttachmentMetadata(identityFiles);
const identityEmailAttachments = await buildRfqEmailAttachments(identityFiles);
assert.equal(new Set(identityMetadata.map((file) => file.name)).size, identityFiles.length);
assert.deepEqual(
  identityMetadata.map((file) => file.originalName),
  identityFiles.map((file) => file.name),
);
assert.deepEqual(
  identityMetadata.map((file) => file.name),
  ["1-attachment.jpg", "2-attachment.jpg", "3-drawing.pdf", "4-drawing.pdf"],
);
for (const [index, attachment] of identityEmailAttachments.entries()) {
  assert.equal(attachment.filename, identityMetadata[index].name);
  assert.deepEqual(
    Buffer.from(attachment.content, "base64"),
    Buffer.from(await identityFiles[index].arrayBuffer()),
  );
}
assert.deepEqual(buildRfqAttachmentMetadata(identityFiles), identityMetadata);

const longFiles = [
  new File(["%PDF-1.7\nA"], `${"same-prefix-".repeat(30)}A.pdf`),
  new File(["%PDF-1.7\nB"], `${"same-prefix-".repeat(30)}B.PDF`),
];
assert.equal(validateRfqFiles(longFiles), null);
assert.equal(await validateRfqFileContents(longFiles), null);
const longMetadata = buildRfqAttachmentMetadata(longFiles);
assert.notEqual(longMetadata[0].name, longMetadata[1].name);
for (const attachment of longMetadata) {
  assert.ok(attachment.name.length <= 120);
  assert.match(attachment.name, /^[a-zA-Z0-9._-]+\.pdf$/);
  assert.ok(Array.from(attachment.originalName ?? "").length <= 255);
  assert.match(attachment.originalName ?? "", /…/);
}
assert.match(longMetadata[0].originalName ?? "", /A\.pdf$/);
assert.match(longMetadata[1].originalName ?? "", /B\.PDF$/);

const safeDisplayMetadata = buildRfqAttachmentMetadata([
  { name: "C:\\private\\正面\r\n\u202e\u2028.jpg", size: 4, type: "" },
  { name: "/private/path/背面.jpg", size: 4, type: "image/jpeg" },
]);
assert.equal(safeDisplayMetadata[0].originalName, "正面----.jpg");
assert.equal(safeDisplayMetadata[1].originalName, "背面.jpg");
assert.equal(safeDisplayMetadata[0].type, "application/octet-stream");
assert.doesNotMatch(JSON.stringify(safeDisplayMetadata), /private|\\\\/);

console.log("RFQ constraint, attachment identity and reference tests passed.");
