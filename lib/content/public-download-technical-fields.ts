import {
  getProductTechnicalFacts,
  getProductTechnicalSpecificationProjection,
} from "./product-technical-facts.ts";

// These legacy worksheet labels assume a base metal without material evidence.
// Leave the internal source and independently qualified catalog references intact.
const unsupportedMaterialLabels = new Set([
  "copper material - specific grade to be confirmed",
  "copper or plated material - exact grade to be confirmed",
  "copper or brass material - exact grade to be confirmed",
]);

export function getPublicDownloadMaterial(material: string): string {
  return unsupportedMaterialLabels.has(material.trim().toLowerCase())
    ? "Available upon request"
    : material;
}

// Qualify only an exact bare reference. Descriptive source text may carry side roles or
// other confirmation guidance and must remain verbatim, including unmanaged products.
export function getPublicDownloadThread(productSlug: string, thread: string): string {
  const threadLabels = new Set(
    getProductTechnicalFacts(productSlug)
      .filter((fact) => fact.sourceField === "thread")
      .map((fact) => fact.label),
  );
  const matchingRows = getProductTechnicalSpecificationProjection(productSlug).rows.filter(
    (row) => threadLabels.has(row.label) && row.value === thread,
  );

  if (matchingRows.length !== 1 || !matchingRows[0].note) return thread;

  return `${thread}; ${matchingRows[0].note}`;
}
