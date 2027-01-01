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

const partChoices = {
  "AF-MIG-MS-0032": {
    question: "the switch alone, just the leads or plug, or a switch with wiring",
    options: [
      { cue: "body", label: "Switch only", detail: "Switch shape and mounting points:" },
      {
        cue: "plug",
        label: "Leads or plug",
        detail: "Leads, plug or both, and connector reference:",
      },
      { cue: "wired", label: "Wired switch", detail: "Lead length and connector type, if known:" },
    ],
  },
  "AF-CON-SE-0040": {
    question: "an electrode cap, a straight electrode or another type of electrode",
    options: [
      { cue: "cap", label: "Electrode cap", detail: "Contact face and cap opening:" },
      {
        cue: "straight",
        label: "Straight electrode",
        detail: "Overall length and holder connection:",
      },
      { cue: "other", label: "Other shape", detail: "Electrode shape or drawing reference:" },
    ],
  },
} as const;

function getPartChoices(sku: string) {
  return Object.hasOwn(partChoices, sku) ? partChoices[sku as keyof typeof partChoices] : undefined;
}

export function getRequestedPartChoices(sku: string) {
  return getPartChoices(sku)?.question;
}

export function getPartOptions(sku: string) {
  return getPartChoices(sku)?.options;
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
