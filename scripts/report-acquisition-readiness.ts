#!/usr/bin/env node

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { format } from "prettier";
import { applications } from "../content/applications.ts";
import { productCategories } from "../content/categories.ts";
import { guides } from "../content/guides.ts";
import { siteConfig } from "../lib/content/site.ts";
import { compatibilityRelationships } from "../lib/data/compatibility-relationships.ts";
import { productSeriesComponentFacts } from "../lib/data/product-series-component-facts.ts";
import { productTechnicalFacts } from "../lib/data/product-technical-facts.ts";
import { productSeries } from "../lib/data/product-series.ts";
import { productSeriesEvidence } from "../lib/data/product-series-evidence.ts";
import {
  resolveValidationInputPath,
  validateCsvFile,
  type ProductImportRow,
} from "./product-import-utils.ts";
import {
  validateProductImageAssets,
  type ProductImageAssetValidation,
} from "./product-image-asset-utils.ts";
import { assessProductMainImageEvidence } from "./product-image-readiness-utils.ts";
import {
  formatRfqCheckedOutcome,
  validateRfqInboxEvidence,
  type RfqInboxEvidence,
} from "./rfq-inbox-evidence.ts";
import { validateProductSeriesComponentEvidence } from "./product-series-component-utils.ts";
import {
  formatSearchConsoleFreshness,
  formatSearchConsoleReviewSchedule,
  isValidIsoEvidenceDate,
} from "./search-console-freshness.ts";

type EvidenceState = boolean | null;

type AcquisitionEvidence = {
  asOf: string;
  production: {
    url: string;
    deploymentVerified: boolean;
    sitemapUrlCount: number;
    indexNowLastAccepted: string;
    liveSeoAuditChecked: string;
    securityHeadersChecked: string;
  };
  rfq: RfqInboxEvidence & {
    statusChecked: string;
    productionReady: boolean;
    deliveryMode: string;
    salesEmailReady: boolean;
    buyerConfirmationReady: boolean;
    attachmentDeliveryReady: boolean;
    providerAcceptanceVerified: string;
    supabaseStorageReady: boolean;
  };
  searchConsole: {
    property: string;
    exported: string;
    dataStart: string;
    dataEnd: string;
    clicks: number;
    impressions: number;
    ctr: number;
    nextComparableReviewOnOrAfter: string;
    sitemapSubmissionConfirmed: EvidenceState;
  };
  analytics: {
    ga4RealtimeConfirmed: EvidenceState;
    rfqConversionEventConfirmed: EvidenceState;
  };
  securityOperations: {
    resendCredentialRotatedAfterExternalExposure: EvidenceState;
    emailAuthenticationChecked: string;
    dkimRecordPresent: boolean;
    spfRecordPresent: boolean;
    mailFromMxRecordPresent: boolean;
    dmarcStatusConfirmed: EvidenceState;
    supplierImageUsageRightsConfirmed: EvidenceState;
  };
};

const evidencePath = path.resolve("docs/operations/acquisition-production-evidence.json");
const outputPath = path.resolve("docs/acquisition-readiness-report.md");
const errors: string[] = [];

function evidenceLabel(value: EvidenceState, trueLabel: string, falseLabel: string) {
  if (value === true) {
    return trueLabel;
  }

  if (value === false) {
    return falseLabel;
  }

  return "Needs external confirmation";
}

function formatRfqReportOutcome(
  value: EvidenceState,
  checkedAt: string | null,
  subject: "mailbox" | "attachment" = "mailbox",
) {
  return value === null
    ? "Incomplete timestamped record"
    : formatRfqCheckedOutcome(value, checkedAt, subject);
}

function validateEvidence(evidence: AcquisitionEvidence) {
  errors.push(...validateRfqInboxEvidence(evidence.rfq, evidence.asOf));
  const dates = [
    evidence.asOf,
    evidence.production.indexNowLastAccepted,
    evidence.production.liveSeoAuditChecked,
    evidence.production.securityHeadersChecked,
    evidence.rfq.statusChecked,
    evidence.rfq.providerAcceptanceVerified,
    evidence.searchConsole.exported,
    evidence.searchConsole.dataStart,
    evidence.searchConsole.dataEnd,
    evidence.searchConsole.nextComparableReviewOnOrAfter,
    evidence.securityOperations.emailAuthenticationChecked,
  ];

  if (dates.some((value) => !isValidIsoEvidenceDate(value))) {
    errors.push("Production evidence contains an invalid ISO date.");
  }

  if (evidence.production.sitemapUrlCount <= 0) {
    errors.push("Production sitemap URL count must be greater than zero.");
  }

  if (evidence.searchConsole.clicks < 0 || evidence.searchConsole.impressions <= 0) {
    errors.push("Search Console clicks and impressions must contain a valid measured baseline.");
  } else {
    const calculatedCtr = evidence.searchConsole.clicks / evidence.searchConsole.impressions;

    if (Math.abs(calculatedCtr - evidence.searchConsole.ctr) > 0.0005) {
      errors.push("Search Console CTR does not match the recorded clicks and impressions.");
    }
  }
}

function formatProductRows(rows: ProductImportRow[]) {
  return rows.length === 0
    ? "No products in this state."
    : [
        "| SKU | Product | Category | Required evidence |",
        "| --- | --- | --- | --- |",
        ...rows.map(
          (row) =>
            `| ${row.sku} | ${row.name} | ${row.category} | Reviewed own or legally usable supplier photo for the exact product |`,
        ),
      ].join("\n");
}

function formatCoverage(rows: ProductImportRow[]) {
  return [
    "| Product category | Active products | Buyer guides | Applications |",
    "| --- | ---: | ---: | ---: |",
    ...productCategories.map((category) => {
      const productCount = rows.filter(
        (row) => row.status === "active" && row.category_slug === category.slug,
      ).length;
      const guideCount = guides.filter((guide) =>
        guide.categorySlugs.includes(category.slug),
      ).length;
      const applicationCount = applications.filter((application) =>
        application.relatedCategorySlugs.includes(category.slug),
      ).length;

      if (productCount === 0) {
        errors.push(`${category.title} has no active product records.`);
      }

      if (guideCount === 0) {
        errors.push(`${category.title} has no buyer-guide coverage.`);
      }

      if (applicationCount === 0) {
        errors.push(`${category.title} has no application-page coverage.`);
      }

      return `| ${category.title} | ${productCount} | ${guideCount} | ${applicationCount} |`;
    }),
  ].join("\n");
}

function buildReport(
  rows: ProductImportRow[],
  evidence: AcquisitionEvidence,
  imageAssets: ProductImageAssetValidation,
) {
  const componentEvidence = validateProductSeriesComponentEvidence();
  if (componentEvidence.errors.length > 0) {
    errors.push(
      `${componentEvidence.errors.length} product-series component evidence validation error(s) must be resolved.`,
    );
  }
  const activeRows = rows.filter((row) => row.status === "active");
  const draftRows = rows.filter((row) => row.status === "draft");
  const mainImageEvidence = new Map(
    activeRows.map((row) => [row.sku, assessProductMainImageEvidence(row, imageAssets.rows)]),
  );
  const activeRowsWithRegisteredPublicMainImages = activeRows.filter(
    (row) => mainImageEvidence.get(row.sku)?.hasRegisteredPublicMainImage,
  );
  const activeRowsWithSearchEligibleExactMainImages = activeRows.filter(
    (row) => mainImageEvidence.get(row.sku)?.hasSearchEligibleExactMainImage,
  );
  const activeRowsUsingLegacyMainImages = activeRowsWithRegisteredPublicMainImages.filter(
    (row) => mainImageEvidence.get(row.sku)?.asset?.publication_status === "legacy_reference",
  );
  const activeRowsWithHeldMainImages = activeRows.filter(
    (row) => mainImageEvidence.get(row.sku)?.hasRegisteredHeldMainImage,
  );
  const missingMainImages = activeRows.filter((row) => {
    const record = mainImageEvidence.get(row.sku);
    return !record?.hasRegisteredPublicMainImage && !record?.hasRegisteredHeldMainImage;
  });
  const activeRowsWithUnknownSources = activeRows.filter((row) => row.source_type === "unknown");
  const confirmedDataRows = rows.filter((row) => row.data_status === "confirmed");
  const confirmedCompatibilityRows = rows.filter((row) => row.compatibility_status === "confirmed");
  const confirmedOemRows = rows.filter((row) => row.oem_status === "confirmed");
  const seriesEvidenceReviewCount = productSeriesEvidence.filter(
    (record) => record.publicationStatus === "evidence_review",
  ).length;
  const blockedSeriesEvidenceCount = productSeriesEvidence.filter(
    (record) => record.publicationStatus === "blocked",
  ).length;
  const seriesComponentConflictCount = productSeriesComponentFacts.filter(
    (fact) => fact.verificationStatus === "DATA_CONFLICT",
  ).length;
  const confirmedSeriesComponentCount = productSeriesComponentFacts.filter(
    (fact) => fact.verificationStatus === "CONFIRMED",
  ).length;
  const approvedSeriesComponentImageCount = componentEvidence.imageRows.filter(
    (row) => row.review_status === "approved",
  ).length;
  const confirmedRelationshipCount = compatibilityRelationships.filter(
    (relationship) => relationship.relationshipStatus === "confirmed",
  ).length;
  const referenceRelationshipCount = compatibilityRelationships.filter(
    (relationship) => relationship.relationshipStatus === "reference_only",
  ).length;
  const confirmedTechnicalFactCount = productTechnicalFacts.filter(
    (fact) => fact.verificationStatus === "CONFIRMED",
  ).length;
  const referenceTechnicalFactCount = productTechnicalFacts.filter(
    (fact) => fact.verificationStatus !== "CONFIRMED",
  ).length;
  const legacyImageAssetCount = imageAssets.rows.filter(
    (asset) => asset.publication_status === "legacy_reference",
  ).length;
  const searchEligibleImageAssetCount = imageAssets.rows.filter(
    (asset) => asset.publication_status === "search_eligible",
  ).length;
  const blockedImageAssetCount = imageAssets.rows.filter(
    (asset) => asset.publication_status === "blocked",
  ).length;
  const unknownSourceImageAssetCount = imageAssets.rows.filter(
    (asset) => asset.source_kind === "unknown",
  ).length;
  const approvedRightsImageAssetCount = imageAssets.rows.filter(
    (asset) => asset.usage_rights_status === "approved",
  ).length;
  const ctrPercent = `${(evidence.searchConsole.ctr * 100).toFixed(2)}%`;
  const searchMeasurement = formatSearchConsoleFreshness(
    evidence.asOf,
    evidence.searchConsole.dataEnd,
  );
  const searchReview = formatSearchConsoleReviewSchedule(
    evidence.asOf,
    evidence.searchConsole.dataEnd,
    evidence.searchConsole.nextComparableReviewOnOrAfter,
  );
  const bothInboxesConfirmed =
    evidence.rfq.salesMailboxPlacementConfirmed === true &&
    evidence.rfq.buyerMailboxPlacementConfirmed === true;
  const attachmentConfirmed = evidence.rfq.salesAttachmentPresentConfirmed === true;
  const missingMailbox =
    evidence.rfq.salesMailboxPlacementConfirmed === false ||
    evidence.rfq.buyerMailboxPlacementConfirmed === false;
  const rfqSummary = bothInboxesConfirmed
    ? attachmentConfirmed
      ? "a controlled RFQ was observed in both mailboxes with its sales attachment"
      : "a controlled RFQ was observed in both mailboxes, while sales-attachment receipt still needs resolution"
    : missingMailbox
      ? "at least one checked mailbox did not contain the controlled RFQ"
      : "the strict timestamped inbox-verification record is incomplete";
  const rfqNextControl = bothInboxesConfirmed
    ? attachmentConfirmed
      ? "Review qualified inquiry follow-up and future delivery health"
      : evidence.rfq.salesAttachmentPresentConfirmed === false
        ? "Investigate the missing test attachment in the sales message"
        : "Verify the controlled test attachment in the sales mailbox"
    : missingMailbox
      ? "Investigate the missing controlled message before another authorized test"
      : "Preserve recorded owner receipt and attachment observations; recover missing original timestamps, timezones and provider records where available";
  const rfqConfiguration = evidence.rfq.productionReady
    ? `The RFQ path reports configuration readiness in ${evidence.rfq.deliveryMode} delivery mode`
    : "The RFQ path is not configuration ready";
  const rfqChannelStatus = `Delivery mode: ${evidence.rfq.deliveryMode}; sales email ${evidence.rfq.salesEmailReady ? "configured" : "not configured"}, buyer confirmation ${evidence.rfq.buyerConfirmationReady ? "configured" : "not configured"}, attachment path ${evidence.rfq.attachmentDeliveryReady ? "configured" : "not configured"}`;

  if (missingMainImages.length > 0) {
    errors.push(
      `Missing registered main images in public or designated review storage for ${missingMainImages.map((row) => row.sku).join(", ")}.`,
    );
  }

  if (evidence.production.url !== siteConfig.url) {
    errors.push("Production evidence URL does not match siteConfig.url.");
  }

  return [
    "# Acquisition Readiness Report",
    "",
    `Production evidence checked through ${evidence.asOf}. Search Console, provider, mailbox and product evidence retain the separate dates and confirmation states shown below. This internal report separates repository facts, verified production behavior and business evidence that still requires external confirmation.`,
    "",
    "## Executive Status",
    "",
    `ArcFort Weld is live; its public routes passed the latest technical crawl audit, while current Google indexing remains unverified. ${rfqConfiguration}; ${rfqSummary}. The immediate evidence gates are to verify RFQ receipt and sales follow-up, sender identity and current native Search Console data; exact-product evidence remains required before product expansion.`,
    "",
    searchMeasurement,
    "",
    `- Production deployment verified: ${evidence.production.deploymentVerified ? "Yes" : "No"}`,
    `- Canonical production URL: ${evidence.production.url}`,
    `- Production sitemap URLs: ${evidence.production.sitemapUrlCount}`,
    `- Live SEO audit checked: ${evidence.production.liveSeoAuditChecked}`,
    `- Security headers checked: ${evidence.production.securityHeadersChecked}`,
    `- Active public products: ${activeRows.length}`,
    `- Draft products held from publication: ${draftRows.length}`,
    `- Product categories: ${productCategories.length}`,
    `- Governed product series: ${productSeries.length}`,
    `- Catalog product-series evidence records: ${productSeriesEvidence.length}`,
    `- Governed series-component facts: ${productSeriesComponentFacts.length}`,
    `- Governed series-component candidates: ${componentEvidence.confirmationRows.length}`,
    `- Governed compatibility relationships: ${compatibilityRelationships.length}`,
    `- Governed field-level technical facts: ${productTechnicalFacts.length}`,
    `- Governed product image assets: ${imageAssets.rows.length}`,
    `- Application pages: ${applications.length}`,
    `- Buyer guides: ${guides.length}`,
    `- RFQ configuration-ready status: ${evidence.rfq.productionReady ? "Yes" : "No"}`,
    `- Historical Search Console baseline (${evidence.searchConsole.dataStart} to ${evidence.searchConsole.dataEnd}): ${evidence.searchConsole.clicks} clicks / ${evidence.searchConsole.impressions} impressions / ${ctrPercent} CTR`,
    "",
    "## Acquisition Channels",
    "",
    "| Channel | Evidence | Current status | Next control |",
    "| --- | --- | --- | --- |",
    `| Organic search | Search Console export for ${evidence.searchConsole.dataStart} through ${evidence.searchConsole.dataEnd} | Historical: ${evidence.searchConsole.clicks} clicks and ${evidence.searchConsole.impressions} impressions recorded | ${searchReview} |`,
    `| Website RFQ | Production status and governed delivery checks | ${rfqChannelStatus} | ${rfqNextControl} |`,
    `| Email / WhatsApp | ${siteConfig.email} and ${siteConfig.whatsapp} are visible across major buyer paths | Direct fallback contacts available | Track non-PII click and qualified-inquiry outcomes |`,
    `| Product catalog | ${activeRows.length} active pages across ${productCategories.length} categories, ${productSeries.length} governed public series and ${productSeriesEvidence.length} catalog-series evidence records | ${activeRowsUsingLegacyMainImages.length} active products retain legacy-reference main images; ${activeRowsWithSearchEligibleExactMainImages.length} have search-eligible exact main images | Replace legacy references with rights-approved exact-product views, then verify product and series relationships |`,
    `| Distributor / OEM | Dedicated service pages, builders and buyer workbooks | Operational buyer preparation paths are published | Review completed workbooks and qualified RFQs, not page count |`,
    "",
    "## RFQ And Delivery Evidence",
    "",
    "RFQ strict records require the reference, applicable UTC times and reviewer attribution. Separate owner-reported receipt and attachment observations are retained in the [RFQ delivery knowledge record](../knowledge-base/sales/rfq-delivery-and-qualification.md).",
    "",
    `- Production status checked: ${evidence.rfq.statusChecked}`,
    `- Delivery mode: ${evidence.rfq.deliveryMode}`,
    `- Sales email configured: ${evidence.rfq.salesEmailReady ? "Yes" : "No"}`,
    `- Buyer confirmation configured: ${evidence.rfq.buyerConfirmationReady ? "Yes" : "No"}`,
    `- Attachment delivery configured: ${evidence.rfq.attachmentDeliveryReady ? "Yes" : "No"}`,
    `- Provider acceptance last verified: ${evidence.rfq.providerAcceptanceVerified}`,
    `- Sales-mailbox strict timestamped record: ${formatRfqReportOutcome(evidence.rfq.salesMailboxPlacementConfirmed, evidence.rfq.inboxVerification?.sales?.checkedAt ?? null)}`,
    `- Buyer-mailbox strict timestamped record: ${formatRfqReportOutcome(evidence.rfq.buyerMailboxPlacementConfirmed, evidence.rfq.inboxVerification?.buyer?.checkedAt ?? null)}`,
    `- Sales-attachment strict timestamped record: ${formatRfqReportOutcome(evidence.rfq.salesAttachmentPresentConfirmed, evidence.rfq.inboxVerification?.sales?.checkedAt ?? null, "attachment")}`,
    `- Optional Supabase inquiry storage: ${evidence.rfq.supabaseStorageReady ? "Configured" : "Not configured"}`,
    "",
    "## Product Evidence",
    "",
    `- Total product records: ${rows.length}`,
    `- Active products with registered public main-image files: ${activeRowsWithRegisteredPublicMainImages.length}`,
    `- Active products with registered main images held in review storage: ${activeRowsWithHeldMainImages.length}`,
    `- Main images withheld from display for review: ${activeRowsWithHeldMainImages.map((row) => row.sku).join(", ") || "None"}`,
    `- Active products missing a registered main image in its designated location: ${missingMainImages.length}`,
    `- Active products using retained legacy-reference main images: ${activeRowsUsingLegacyMainImages.length}`,
    `- Active products with search-eligible exact main images: ${activeRowsWithSearchEligibleExactMainImages.length}`,
    `- Active products still requiring exact main-image evidence: ${activeRows.length - activeRowsWithSearchEligibleExactMainImages.length}`,
    `- Active products whose structured source type is still \`unknown\`: ${activeRowsWithUnknownSources.length}`,
    `- Registered image assets: ${imageAssets.rows.length}`,
    `- Search-eligible exact image assets: ${searchEligibleImageAssetCount}`,
    `- Registered legacy reference image assets: ${legacyImageAssetCount}`,
    `- Blocked image assets: ${blockedImageAssetCount}`,
    `- Image assets with approved usage rights: ${approvedRightsImageAssetCount}`,
    `- Image assets with unknown source: ${unknownSourceImageAssetCount}`,
    `- Products with confirmed technical data status: ${confirmedDataRows.length}`,
    `- Products with confirmed compatibility status: ${confirmedCompatibilityRows.length}`,
    `- Products with confirmed OEM status: ${confirmedOemRows.length}`,
    `- Governed product-series records: ${productSeries.length}`,
    `- Governed series-to-product relationships: ${productSeries.reduce((total, series) => total + series.productReferences.length, 0)}`,
    `- Company-catalog series evidence records: ${productSeriesEvidence.length}`,
    `- Catalog series still in evidence review: ${seriesEvidenceReviewCount}`,
    `- Catalog series blocked by source conflict: ${blockedSeriesEvidenceCount}`,
    `- Series-component facts confirmed: ${confirmedSeriesComponentCount}`,
    `- Series-component data conflicts blocked: ${seriesComponentConflictCount}`,
    `- Series-component images approved: ${approvedSeriesComponentImageCount} of ${componentEvidence.imageRows.length}`,
    `- Compatibility relationships confirmed: ${confirmedRelationshipCount}`,
    `- Compatibility relationships retained as reference only: ${referenceRelationshipCount}`,
    `- Field-level technical facts confirmed: ${confirmedTechnicalFactCount}`,
    `- Field-level technical facts awaiting confirmation: ${referenceTechnicalFactCount}`,
    "",
    "Draft product pages remain excluded from static generation and sitemap publication until exact-product imagery is reviewed.",
    "",
    formatProductRows(draftRows),
    "",
    "## Content Coverage",
    "",
    formatCoverage(rows),
    "",
    "## Email Domain Authentication",
    "",
    `- Public DNS checked: ${evidence.securityOperations.emailAuthenticationChecked}`,
    `- DKIM public key: ${evidence.securityOperations.dkimRecordPresent ? "Present" : "Missing"}`,
    `- SPF for custom MAIL FROM: ${evidence.securityOperations.spfRecordPresent ? "Present" : "Missing"}`,
    `- Custom MAIL FROM MX: ${evidence.securityOperations.mailFromMxRecordPresent ? "Present" : "Missing"}`,
    `- DMARC: ${evidenceLabel(evidence.securityOperations.dmarcStatusConfirmed, "Present and valid", "Confirmed missing or invalid")}`,
    "",
    "The public sender records support the configured Resend/Amazon SES path. DMARC remains a separate DNS control and must not be described as configured until the record is published and rechecked.",
    "",
    "## External Confirmations",
    "",
    `- Search Console sitemap submission: ${evidenceLabel(evidence.searchConsole.sitemapSubmissionConfirmed, "Confirmed", "Not submitted")}`,
    `- GA4 Realtime page views: ${evidenceLabel(evidence.analytics.ga4RealtimeConfirmed, "Confirmed", "Not configured")}`,
    `- GA4 RFQ conversion event: ${evidenceLabel(evidence.analytics.rfqConversionEventConfirmed, "Confirmed", "Not configured")}`,
    `- Resend credential rotation after external exposure: ${evidenceLabel(evidence.securityOperations.resendCredentialRotatedAfterExternalExposure, "Confirmed", "Not rotated")}`,
    `- Supplier-image provenance and usage rights: ${evidenceLabel(evidence.securityOperations.supplierImageUsageRightsConfirmed, "Confirmed and documented", "Not confirmed")}`,
    "",
    "These items cannot be proven from public page content or repository files. Update the evidence JSON only after checking the relevant provider console, DNS record or mailbox.",
    "",
    "## Highest-Impact Next Actions",
    "",
    "Follow the [ecosystem execution plan](operations/website-ecosystem-execution-plan-2026-11-05.md). Account-dependent handoffs do not block independent repository fixes; an unchecked state is not a passed gate.",
    "",
    `1. Phase 0 — Keep an earlier unreferenced RFQ outcome unknown when its original evidence is unavailable and retain its handling decision. ${rfqNextControl}. Do not resend a received test merely to fill missing timing metadata.`,
    "2. Phase 0 — Confirm the exposed Resend credential's rotation in the provider account, recording only its state, never the key. Assess first-phase DMARC `p=none` with the domain owner; add DNS only after exact-action approval and rerun the email-domain audit. Aggregate reporting requires an approved controlled `rua` address.",
    `3. Phase 0 — ${searchReview} Obtain native property totals, queries and pages for comparable 28-day periods, sitemap status and exact redirect-error examples. Prioritize high-impression low-click existing URLs only after reviewing the current export.`,
    "4. Phase 0 — Use the existing owner-only RFQ ledger and Action Queue under the [confirmed sales arrangement](../knowledge-base/sales/sales-action-and-product-evidence-handoff-2026-11-15.md). Record actual events in UTC, qualification, first response, quote and outcome by RFQ reference, plus a specific next action and Beijing-time plan. Check deadlines manually when the reference clock is stale. Ledger readiness does not prove actual inbox checks, responses or sales results. Keep buyer identity and attachments out of Git and analytics.",
    "5. Phase 1 — Complete the 15AK intake and confirm material, dimensions, interfaces and fitment from drawings, samples or approved supplier/company records before upgrading product claims.",
    "6. Phase 1 — Work through `docs/product-image-asset-report.md`: confirm source and usage rights, replace migration-period references with exact-product images, and supply legally usable photos for three blocked draft SKUs. Do not publish their placeholders as product evidence.",
    "7. Phase 1 — Confirm consent-based GA4 Realtime and `rfq_submit_success` / lead events without buyer PII; browser events do not prove email delivery or qualified sales inquiries.",
    "8. Later gated expansion — Resolve the 602 page-identity conflict and the detailed 24KD/25AK/36KD/40KD/501D/602 component and image queues in `docs/product-series-component-evidence-report.md` before publishing another series.",
    "9. Later gated operations — Configure Supabase only if searchable inquiry history, attachment retention or multi-user sales operations are needed, after a separate deployment and access decision.",
    "",
    "## Update Workflow",
    "",
    "1. Update `docs/operations/acquisition-production-evidence.json` after a real provider, mailbox, DNS or analytics check.",
    "2. Update product CSV and reviewed product images through the existing SKU workflow.",
    "3. Run `npm run products:report`, `npm run series:components:validate`, `npm run series:components:report`, `npm run series:report`, `npm run compatibility:report`, `npm run technical:report`, `npm run images:assets:report`, `npm run acquisition:report` and `npm run goal:report`.",
    "4. Run the required SEO, lint, type, build, performance and security checks before deployment.",
    "",
  ].join("\n");
}

const inputPath = resolveValidationInputPath(process.argv[2]);
const validation = validateCsvFile(inputPath);

if (validation.errors.length > 0) {
  console.error("Acquisition report failed because the product CSV has validation errors.");
  process.exit(1);
}

const evidence = JSON.parse(readFileSync(evidencePath, "utf8")) as AcquisitionEvidence;
const imageAssets = validateProductImageAssets();
validateEvidence(evidence);
if (imageAssets.errors.length > 0) {
  errors.push(
    `${imageAssets.errors.length} product image asset validation error(s) must be resolved.`,
  );
}
const report = buildReport(validation.rows, evidence, imageAssets);

if (errors.length > 0) {
  console.error(`Acquisition readiness errors (${errors.length})`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

mkdirSync(path.dirname(outputPath), { recursive: true });
writeFileSync(outputPath, await format(report, { parser: "markdown", printWidth: 100 }));

console.log(`Acquisition readiness report written to ${path.relative(process.cwd(), outputPath)}`);
console.log(`Active products: ${validation.rows.filter((row) => row.status === "active").length}`);
console.log(`Draft products: ${validation.rows.filter((row) => row.status === "draft").length}`);
console.log(`Categories: ${productCategories.length}`);
console.log(`Product series: ${productSeries.length}`);
console.log(`Catalog series evidence: ${productSeriesEvidence.length}`);
console.log(`Series-component facts: ${productSeriesComponentFacts.length}`);
console.log(
  `Series-component candidates: ${validateProductSeriesComponentEvidence().confirmationRows.length}`,
);
console.log(`Compatibility relationships: ${compatibilityRelationships.length}`);
console.log(`Field-level technical facts: ${productTechnicalFacts.length}`);
console.log(`Product image assets: ${imageAssets.rows.length}`);
console.log(`Applications: ${applications.length}`);
console.log(`Buyer guides: ${guides.length}`);
