#!/usr/bin/env node

import { listProductImageKeys, publicImageDirectory } from "./product-image-storage.ts";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { products } from "../content/products.ts";
import { homepageProductSystems } from "../content/homepage.ts";
import { getDisplayEligibleProductImageAssets } from "../lib/content/product-images.ts";
import { getRfqPreviews, getSystemPreview } from "../lib/content/product-previews.ts";
import assert from "node:assert/strict";
import {
  getProductImageDisclosureLabel,
  getProductImageEvidenceState,
  isSearchEligibleProductImageAsset,
} from "../lib/content/product-image-evidence.ts";
import type { ProductImageAsset } from "../lib/content/schemas.ts";
import { productImageAssets } from "../lib/data/product-image-assets.ts";

const reviewedExactAsset: ProductImageAsset = {
  assetId: "img-test-main-01",
  sku: "AF-MIG-CT-TEST",
  productSlug: "test-product",
  role: "main",
  publicPath: "/images/products/test-product.jpg",
  altText: "Test product",
  sourceKind: "company_owned_photo",
  sourceReference: "Controlled product photography record TEST-001.",
  sourceFile: "test-product-original.jpg",
  sourceOwner: "Renqiu Ailesen Welding Technology Co., Ltd.",
  ownershipStatus: "company_owned",
  usageRightsStatus: "approved",
  contentMatchStatus: "exact_product",
  publicationStatus: "search_eligible",
  reviewedBy: "Product data reviewer",
  reviewedDate: "2026-08-29",
};

assert.equal(isSearchEligibleProductImageAsset(reviewedExactAsset), true);
assert.equal(getProductImageEvidenceState(reviewedExactAsset), "reviewed_exact_product");
assert.equal(
  getProductImageDisclosureLabel("reviewed_exact_product", "main"),
  "Main reviewed exact-product image",
);

assert.equal(
  isSearchEligibleProductImageAsset({ ...reviewedExactAsset, sourceOwner: undefined }),
  false,
  "A search image must have a source owner.",
);
assert.equal(
  isSearchEligibleProductImageAsset({
    ...reviewedExactAsset,
    publicationStatus: "legacy_reference",
  }),
  false,
  "A legacy reference must never enter search-image projection.",
);
assert.equal(
  isSearchEligibleProductImageAsset({
    ...reviewedExactAsset,
    contentMatchStatus: "product_family_reference",
  }),
  false,
  "A family reference must never enter search-image projection.",
);

const legacyAssets = productImageAssets.filter(
  (asset) => asset.publicationStatus === "legacy_reference",
);
const malformedSearchAssets = productImageAssets.filter(
  (asset) =>
    asset.publicationStatus === "search_eligible" && !isSearchEligibleProductImageAsset(asset),
);

for (const asset of legacyAssets) {
  assert.equal(getProductImageEvidenceState(asset), "product_family_reference");
  assert.equal(isSearchEligibleProductImageAsset(asset), false);
  assert.doesNotMatch(
    getProductImageDisclosureLabel(getProductImageEvidenceState(asset), asset.role),
    /reviewed exact-product/i,
  );
}

assert.equal(
  malformedSearchAssets.length,
  0,
  `Search-eligible registry rows failed the full evidence gate: ${malformedSearchAssets
    .map((asset) => asset.assetId)
    .join(", ")}`,
);

console.log("Product-image public presentation tests passed.");
console.log(`Legacy references checked: ${legacyAssets.length}`);
console.log(
  `Rights-approved exact search images: ${productImageAssets.filter(isSearchEligibleProductImageAsset).length}`,
);

// This review covers visible markings only. It grants no usage rights or product identity.
// Byte checks catch same-path replacements and reassignment of previously unseen images.
const checked: Record<string, string> = JSON.parse(
  readFileSync("data/evidence/product-image-visual-checks.json", "utf8"),
);
const displayed = products.flatMap(getDisplayEligibleProductImageAssets);
assert.deepEqual(displayed.map((asset) => asset.assetId).sort(), Object.keys(checked).sort());
assert.deepEqual(
  listProductImageKeys(publicImageDirectory),
  displayed.map((asset) => asset.publicPath).sort(),
  "Only reviewed display assets may be copied to public/images/products.",
);
for (const asset of displayed) {
  const digest = createHash("sha256")
    .update(readFileSync("public" + asset.publicPath))
    .digest("hex");
  assert.equal(
    digest,
    checked[asset.assetId],
    "Review markings on the changed image for " + asset.sku,
  );
}
const previews = getRfqPreviews();
const withheld = new Set([
  "AF-MIG-MS-0032",
  "AF-CON-SE-0040",
  "AF-MIG-MT-0031",
  "AF-TIG-TT-0035",
  "AF-MAC-WF-0033",
  "AF-MAC-SG-0037",
  "AF-CON-WW-0012",
  "AF-CON-EH-0010",
  "AF-ACC-WC-0013",
  "AF-ACC-DC-0014",
  "AF-ACC-SA-0038",
  "AF-ACC-FA-0041",
  "AF-ACC-FM-0043",
]);
assert.equal(new Set(previews.map(({ sku }) => sku)).size, products.length - withheld.size);
for (const product of products) {
  const preview = previews.find((item) => item.sku === product.sku);
  if (withheld.has(product.sku)) {
    assert.equal(preview, undefined);
    assert.equal(getDisplayEligibleProductImageAssets(product).length, 0);
    assert.equal(
      isSearchEligibleProductImageAsset({ ...reviewedExactAsset, publicPath: product.mainImage }),
      false,
    );
  } else {
    assert.ok(preview);
    assert.equal(preview.src, product.mainImage);
    assert.equal(preview.name, product.title);
    assert.deepEqual(Object.keys(preview).sort(), [
      "categorySlug",
      "label",
      "name",
      "sku",
      "slug",
      "src",
    ]);
  }
  assert.doesNotMatch(product.description, /small trial orders for standard items/i);
}
for (const group of homepageProductSystems) {
  const preview = getSystemPreview(group.categorySlug);
  if (group.categorySlug === "welding-machines") {
    assert.equal(preview, undefined, "Both equipment photos are on hold.");
    continue;
  }
  assert.ok(preview);
  assert.equal(preview.src, previews.find((item) => item.sku === group.representativeSku)?.src);
}
assert.equal(getSystemPreview("unknown"), undefined);
const links = new Map(products.map((product) => [product.sku, product.catalogUrl]));
assert.match(links.get("AF-MIG-CT-0004") ?? "", /#page=8$/);
assert.match(links.get("AF-MIG-CT-0005") ?? "", /#page=8$/);
assert.match(links.get("AF-MIG-CT-0006") ?? "", /#page=20$/);
assert.match(links.get("AF-CON-SE-0040") ?? "", /#page=58$/);
assert.doesNotMatch(links.get("AF-MIG-MS-0032") ?? "", /#page=/);
console.log(`Catalog thumbnails checked: ${previews.length}, held: ${withheld.size}.`);
