#!/usr/bin/env node

import { createHash } from "node:crypto";
import { readCsvFile } from "./product-import-utils.ts";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { getProductImageHold, heldProductImagePaths } from "../lib/content/product-image-holds.ts";
import path from "node:path";
import {
  listProductImageKeys,
  publicImageDirectory,
  reviewImageDirectory,
} from "./product-image-storage.ts";
import { isSearchEligibleProductImageAsset } from "../lib/content/product-image-evidence.ts";
import { productImageAssets } from "../lib/data/product-image-assets.ts";
import { arcfortProducts } from "../lib/data/products.ts";

const buildRoot = path.resolve(".next", "server", "app");
const staticRoot = path.resolve(".next", "static");
const sitemapPath = path.join(buildRoot, "sitemap.xml.body");
const errors: string[] = [];
const productBySku = new Map(arcfortProducts.map((product) => [product.sku, product]));

function readRequiredFile(filePath: string) {
  if (!existsSync(filePath)) {
    errors.push(`Missing built file: ${path.relative(process.cwd(), filePath)}.`);
    return "";
  }

  return readFileSync(filePath, "utf8");
}

function getSearchImageMetaTags(html: string) {
  return Array.from(html.matchAll(/<meta\b[^>]*>/g), ([tag]) => tag).filter((tag) =>
    /(?:property|name)="(?:og:image|twitter:image)"/.test(tag),
  );
}

function getStructuredDataScripts(html: string) {
  return Array.from(
    html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
    (match) => match[1],
  );
}

const sitemap = readRequiredFile(sitemapPath);
// A recommendation or category card can reintroduce an image even if its own page is clean.
// Check published documents and RSC payloads, without treating server manifests as page content.
const publicDocuments = readdirSync(buildRoot, { recursive: true, encoding: "utf8" }).filter(
  (file) => /\.(?:html|rsc)$/.test(file) || file === "sitemap.xml.body",
);
// An import in a client component can ship the full review table without rendering it.
const browserAssets = readdirSync(staticRoot, { recursive: true, encoding: "utf8" }).filter(
  (file) => /\.(?:js|css)$/.test(file),
);
if (!browserAssets.some((file) => file.endsWith(".js"))) {
  errors.push("No client JavaScript found in .next/static.");
}
// A second filename can point to the same held bytes. Include the entire review
// inventory, including unassigned files and drafts, not just the main-image holds.
const reviewPaths = new Set([
  ...heldProductImagePaths,
  ...listProductImageKeys(reviewImageDirectory),
]);
// Check the compiled matcher that the platform receives, in addition to page markup.
const manifest = JSON.parse(readRequiredFile(path.resolve(".next/images-manifest.json")) || "{}");
const patterns: { pathname: string; search?: string }[] = manifest.images?.localPatterns ?? [];
const matchers = patterns.map((pattern) => new RegExp(pattern.pathname));
const acceptsImage = (key: string) => matchers.some((regex) => regex.test(key));
for (const key of listProductImageKeys(publicImageDirectory)) {
  if (!acceptsImage(key)) errors.push(`Image optimizer rejects display image: ${key}`);
}
for (const key of [...reviewPaths, "/images/products/unregistered-fixture.jpg"]) {
  if (acceptsImage(key)) errors.push(`Image optimizer permits non-display image: ${key}`);
}

// Research images have no verified SKU. Check both the remote links and copies
// of the reviewed bytes, including renamed files outside the product directory.
const { headers, dataRows } = readCsvFile("data/evidence/external-image-references.csv");
const referenceByDigest = new Map<string, string>();
const referenceTokens = new Map<string, string>();
if (!dataRows.length) errors.push("Missing external image references.");
for (const row of dataRows) {
  const value = (name: string) => row[headers.indexOf(name)]?.trim() ?? "";
  const id = value("reference_id");
  const digest = value("sha256");
  const name = value("file_name");
  const links = [value("source_url"), value("file_url")];
  if (
    !id ||
    !name ||
    !/^[0-9a-f]{64}$/.test(digest) ||
    links.some((link) => !link.startsWith("https://")) ||
    value("publication_status") !== "blocked" ||
    value("exact_sku") !== "unverified"
  ) {
    errors.push(`Invalid or unreviewed external image record: ${id}.`);
    continue;
  }
  referenceByDigest.set(digest, id);
  referenceTokens.set(name, id);
  // The document check normalizes escaped slashes. Ignore the protocol so it
  // also catches encoded image optimizer URLs and protocol-relative links.
  for (const link of links) {
    referenceTokens.set(link.slice("https://".length).replace(/\/$/, ""), id);
  }
}

for (const root of [path.resolve("public"), staticRoot]) {
  for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const file = path.join(entry.parentPath, entry.name);
    const digest = createHash("sha256").update(readFileSync(file)).digest("hex");
    const id = referenceByDigest.get(digest);
    if (id) errors.push(`${path.relative(process.cwd(), file)} includes offline image ${id}.`);
  }
}

const withheldMedia = Array.from(reviewPaths, (key) => {
  const encoded = encodeURI(key);
  return {
    key,
    variants: [...new Set([key, encoded, encodeURI(encoded)])],
    reason: getProductImageHold(key),
  };
});
function checkWithheldMedia(root: string, file: string) {
  const document = readRequiredFile(path.join(root, file)).replace(
    /%252f|%2f|\\u002f|\\x2f|\\\//gi,
    "/",
  );
  // Source pages also contain File: and @ in their path. Normalize these
  // delimiters for single and nested URL encoding without changing hold notes.
  const referenceText = document.replace(/%(?:25)?3a/gi, ":").replace(/%(?:25)?40/g, "@");
  for (const [token, id] of referenceTokens) {
    if (referenceText.includes(token)) errors.push(`${file} cites offline image ${id}.`);
  }
  for (const { key: held, variants, reason } of withheldMedia) {
    if (variants.some((key) => document.includes(key)))
      errors.push(`${file} contains a withheld product image: ${held}`);
    if (reason && document.includes(reason)) {
      errors.push(`${file} contains a private review note for ${held}`);
    }
  }
}
for (const file of publicDocuments) checkWithheldMedia(buildRoot, file);
for (const file of browserAssets) checkWithheldMedia(staticRoot, file);

let publicAssetsChecked = 0;
let withheld = 0;
let publicReferenceAssetsChecked = 0;
let exactSearchAssetsChecked = 0;

for (const asset of productImageAssets) {
  const product = productBySku.get(asset.sku);

  if (!product || product.status !== "active") {
    continue;
  }

  const htmlPath = path.join(buildRoot, "products", product.categorySlug, `${product.slug}.html`);
  const html = readRequiredFile(htmlPath);

  if (!html) {
    continue;
  }

  if (getProductImageHold(asset.publicPath)) {
    withheld += 1;
    continue;
  }
  publicAssetsChecked += 1;
  const searchImageMeta = getSearchImageMetaTags(html).join("\n");
  const structuredData = getStructuredDataScripts(html).join("\n");
  const isSearchEligible = isSearchEligibleProductImageAsset(asset);

  if (isSearchEligible) {
    exactSearchAssetsChecked += 1;

    if (!searchImageMeta.includes(asset.publicPath)) {
      errors.push(`${asset.assetId} is search eligible but absent from product social metadata.`);
    }
    if (!structuredData.includes(asset.publicPath)) {
      errors.push(`${asset.assetId} is search eligible but absent from product structured data.`);
    }
    if (!sitemap.includes(asset.publicPath)) {
      errors.push(`${asset.assetId} is search eligible but absent from the image sitemap.`);
    }
    continue;
  }

  if (searchImageMeta.includes(asset.publicPath)) {
    errors.push(`${asset.assetId} is not search eligible but appears in product social metadata.`);
  }
  if (structuredData.includes(asset.publicPath)) {
    errors.push(`${asset.assetId} is not search eligible but appears in product structured data.`);
  }
  if (sitemap.includes(asset.publicPath)) {
    errors.push(`${asset.assetId} is not search eligible but appears in the image sitemap.`);
  }

  if (asset.publicationStatus === "legacy_reference") {
    publicReferenceAssetsChecked += 1;
    const expectedDisclosure =
      asset.role === "main"
        ? "Main product-family reference image"
        : `${asset.role.replaceAll("_", " ")} product-family reference image`;

    if (!html.toLowerCase().includes(expectedDisclosure.toLowerCase())) {
      errors.push(`${asset.assetId} is public without its product-family reference disclosure.`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Built product-image evidence audit failed (${errors.length}):`);
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Built product-image evidence audit passed.");
console.log(`Offline image references checked: ${referenceByDigest.size}`);
console.log(`Image keys checked for exclusion: ${reviewPaths.size}`);
console.log(`Built documents checked for withheld paths: ${publicDocuments.length}`);
console.log(
  `Browser JS and CSS files checked for withheld paths and notes: ${browserAssets.length}`,
);
console.log(`Withheld images excluded: ${withheld}`);
console.log(`Public image assets checked: ${publicAssetsChecked}`);
console.log(
  `Public legacy references disclosed and excluded from search: ${publicReferenceAssetsChecked}`,
);
console.log(`Rights-approved exact search images projected: ${exactSearchAssetsChecked}`);
