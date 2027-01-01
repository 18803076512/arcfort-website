import { products } from "../../content/products.ts";
import { getProductBuyingProfile } from "./product-buying-profiles.ts";
import { getProductSelectionChecklist } from "./product-copy-profiles.ts";
import { getPartOptions, getRequestedPartChoices } from "./product-identification.ts";

// Identification questions only: these do not supply a specification or establish fit.
// CT0006 shares contact-tip questions, not 15AK membership or catalog dimensions.
const contactTipQuestions = [
  "Quantity per item and destination country:",
  "Installed torch model and current contact-tip / mating-holder reference:",
  "Existing tip: wire size, overall length, thread and pitch from drawing / sample:",
  "Drawing / sample reference, photos and material requirement:",
  "Standard packing or OEM requirements:",
] as const;

const questionsBySku = new Map<string, readonly string[]>([
  ["AF-MIG-CT-0004", contactTipQuestions],
  ["AF-MIG-CT-0005", contactTipQuestions],
  ["AF-MIG-CT-0006", contactTipQuestions],
  [
    "AF-MIG-TH-0007",
    [
      "Quantity per item and destination country:",
      "Installed torch model and current holder / contact-tip reference:",
      "Both connection ends: thread / pitch, handedness and seating geometry:",
      "Overall length, drawing / sample reference and photos of both ends:",
      "Standard packing or OEM requirements:",
    ],
  ],
  [
    "AF-MIG-GN-0008",
    [
      "Quantity per item and destination country:",
      "Installed torch model and current nozzle reference:",
      "Existing nozzle profile, opening and attachment interface:",
      "Overall length, drawing / sample reference and same-variant photos:",
      "Standard packing or OEM requirements:",
    ],
  ],
]);

export function productInquiryHref(prompt: string) {
  return `/rfq?product=${encodeURIComponent(prompt)}`;
}

function partQuestion(choices: string) {
  return `Part needed (${choices}):`;
}

// Only the dedicated links carry an answer. The general inquiry stays blank.
// If the product or prompt changes, fall back to the ordinary photo guide.
export function getPartInquiryLinks(sku: string, prompt: string) {
  const choices = getRequestedPartChoices(sku);
  const options = getPartOptions(sku);
  if (!choices || !options) return [];
  const lines = prompt.split("\n");
  const question = partQuestion(choices);
  const index = lines.indexOf(question);
  if (lines[1] !== `SKU: ${sku}` || index < 3 || index !== lines.lastIndexOf(question)) return [];
  return options.map(({ cue, label, detail }) => {
    const selected = [...lines];
    selected.splice(index, 1, `Part needed: ${label}`, detail);
    return { cue, label, href: productInquiryHref(selected.join("\n")) };
  });
}

export type PartInquiryLinks = ReturnType<typeof getPartInquiryLinks>;

export function getProductIdentificationRfqFields(sku: string) {
  // Resolve only published items. The full buying profiles have their own contact drafts.
  const product = products.find((item) => item.sku === sku);
  if (!product || getProductBuyingProfile(product.slug)) return undefined;

  const questions = questionsBySku.get(sku);
  if (questions) return questions;

  const selection = getProductSelectionChecklist(product.title);
  if (!selection) return undefined;

  const choices = getRequestedPartChoices(sku);
  return [
    "Quantity per item and destination country:",
    ...(choices ? [partQuestion(choices)] : []),
    `Your requirements (${selection}):`,
    "Model, drawing, sample photo or part reference:",
    "Standard packing or OEM requirements:",
  ] as const;
}
