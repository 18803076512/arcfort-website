import { getProductSelectionChecklist } from "./product-copy-profiles.ts";

// Keep these questions tied to the product even after a photo is replaced.
// Options describe the buyer's part, not a list of available variants.
const identificationSkus = new Set([
  "AF-CON-EH-0010",
  "AF-CON-WW-0012",
  "AF-ACC-WC-0013",
  "AF-ACC-DC-0014",
  "AF-MIG-MT-0031",
  "AF-MIG-MS-0032",
  "AF-MAC-WF-0033",
  "AF-TIG-TT-0035",
  "AF-MAC-SG-0037",
  "AF-ACC-SA-0038",
  "AF-CON-SE-0040",
  "AF-ACC-FA-0041",
  "AF-ACC-FM-0043",
]);

const partChoices = new Map([
  ["AF-MIG-MS-0032", "the switch alone, just the leads or plug, or a switch with wiring"],
  ["AF-CON-SE-0040", "an electrode cap, a straight electrode or another type of electrode"],
]);

export function getRequestedPartChoices(sku: string) {
  return partChoices.get(sku);
}

export function getProductIdentification(sku: string, name: string) {
  if (!identificationSkus.has(sku)) return undefined;
  const selection = getProductSelectionChecklist(name);
  if (!selection) return undefined;

  const choices = getRequestedPartChoices(sku);
  const firstStep = choices ? `Tell us whether you need ${choices}. ` : "";
  return {
    confirmation: `${firstStep}Share what you know about the ${selection}. A drawing, photo or model reference can help us check the details.`,
    quotation: `${firstStep}Include the quantity per item, destination country and packing requirements. If available, send a drawing or photo and details of the ${selection}.`,
  };
}
