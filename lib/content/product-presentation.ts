import { isLowSignalSpecificationValue } from "./display.ts";
import type { Product, SpecRow } from "@/lib/content/schemas";

const identitySpecificationLabels = new Set(["product name", "sku", "category", "image name"]);

// Navigation between existing catalog entries only. These are not interchangeable parts:
// CT0006 has a separate fit and evidence review from the other two.
const contactTipReferences = new Set(["AF-MIG-CT-0004", "AF-MIG-CT-0005", "AF-MIG-CT-0006"]);

export function getContactTipReference(product: Product) {
  if (!contactTipReferences.has(product.sku)) return null;

  // Keep both pieces verbatim from the published name. Never infer a size from a photo or spec.
  const parts = /^(MIG Contact Tip) (M6 \d+(?:\.\d+)?mm)$/.exec(product.title);
  return parts ? { name: parts[1], label: parts[2] } : null;
}

const fallbackFamilyByCategory: Record<string, string> = {
  "mig-mag-torch-parts": "Torch Parts",
  "tig-torch-parts": "Torch Parts",
  "plasma-cutting-consumables": "Cutting Consumables",
  "welding-consumables": "Welding Consumables",
  "welding-machines": "Welding Equipment",
  "welding-accessories": "Welding Accessories",
};

export function getProductFamilyLabel(product: Product) {
  const productFamily =
    product.kind === "welding-consumable" ? product.consumableFamily : product.equipmentFamily;

  if (productFamily.trim().toLowerCase() !== product.title.trim().toLowerCase()) {
    return productFamily;
  }

  return fallbackFamilyByCategory[product.categorySlug] ?? "Industrial Products";
}

export function getProductProcessLabel(product: Product) {
  return product.kind === "welding-consumable"
    ? product.process
    : product.supportedProcesses.join(", ");
}

export function getPublicSpecificationRows(product: Product) {
  return product.specifications.filter(
    (row) =>
      !identitySpecificationLabels.has(row.label.trim().toLowerCase()) &&
      row.value.trim().toLowerCase() !== "not applicable" &&
      !isLowSignalSpecificationValue(row.value),
  );
}

export function getProductCardSpecificationRows(product: Product): SpecRow[] {
  return getPublicSpecificationRows(product).slice(0, 2);
}

export function getProductOverviewSpecificationRows(product: Product): SpecRow[] {
  return getPublicSpecificationRows(product).slice(0, 4);
}

// Only repeat the published length. Two variants use governed rows, while
// the independent general tip has a scoped catalog reference in its Size row.
export function getContactTipCatalogLength(product: Product) {
  if (!getContactTipReference(product)) return undefined;
  const row = product.specifications.find(({ label }) => label === "Overall length reference");
  if (row) return row.value;
  if (product.sku !== "AF-MIG-CT-0006") return undefined;
  const size = product.specifications.find(({ label }) => label === "Size");
  return size?.value.match(/\bM6 x (\d+(?:\.\d+)? mm) general catalog reference\b/i)?.[1];
}
