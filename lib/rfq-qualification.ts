import type { RfqTextValues } from "./rfq-constraints.ts";

type RfqQualificationAttachment = {
  name: string;
};

export type RfqQuotationReadiness = {
  status: "ready_for_sales_review" | "technical_details_needed";
  label: "Ready for sales review" | "Technical details needed";
  confirmedSignals: string[];
  followUpItems: string[];
};

const technicalReferencePattern =
  /\b(?:model|part\s*(?:number|no\.?|reference)|sku|drawing(?:\s*(?:number|no\.?))?)\s*(?::|#|-)?\s*(?=[a-z0-9._/-]*\d)[a-z0-9._/-]+\b/i;
const dimensionalReferencePattern =
  /(?:\bM\d+\b|#\s*\d+\b|\b\d+(?:\.\d+)?\s*(?:mm|cm|inch|inches)\b|\b(?:MB|WP|PT|PK|CB)\s*-?\s*\d+\b)/i;
const packagingPattern =
  /\b(?:pack|packing|packaging|carton|bag|box|label|logo|private label|oem)\b/i;
const deliveryPattern =
  /\b(?:incoterm|fob|cif|cfr|exw|shipping|shipment|freight|air freight|sea freight|port|destination city)\b/i;

const quantityPlanPattern =
  /\b(?:trial|sample|initial|repeat|annual|monthly|quarterly|mixed)\s+(?:order|program)\b/i;
// Only a complete amount can establish a count. A pack size or a range
// embedded in a buyer note still needs a salesperson to interpret it.
const directQuantityPattern =
  /^\s*(?:~\s*|about\s+|around\s+|approx(?:imately)?\.?\s+)?([+−-]?\s*(?:(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?|\.\d+))\s*(?:pcs?|pieces?|units?|sets?|pairs?|kg|tonnes?|tons?|rolls?|cartons?|boxes?|containers?|pallets?)?\s*$/i;

function hasDirectQuantityEvidence(value: string) {
  // The RFQ form also suggests "500 pcs / mixed order".
  const parts = value.split("/").map((part) => part.trim());
  const planIndex = parts.findIndex((part) => part.match(quantityPlanPattern)?.[0] === part);
  const amountText = parts.length === 2 && planIndex >= 0 ? parts[1 - planIndex] : value;
  const count = directQuantityPattern.exec(amountText);
  if (count) {
    const amount = Number(count[1].replace(/[,\s]/g, "").replace("−", "-"));
    return Number.isFinite(amount) && amount > 0;
  }

  if (/\d/.test(value)) return false;

  if (/\b(?:moq|minimum order quantity)\b/i.test(value)) {
    return false;
  }

  return quantityPlanPattern.test(value);
}

// A saved line can cover its own catalog SKU, never a different part in the draft.
// Match the catalog's explicit SKU lines, leaving ordinary packing notes alone.
export function hasUnlistedCatalogSku(details: string, selectedSkus: string[]) {
  const listed = new Set(selectedSkus.map((sku) => sku.trim().toUpperCase()));
  for (const match of details.matchAll(/^[ \t]*SKU:[ \t]*(AF-[A-Z0-9]+(?:-[A-Z0-9]+)*)\b/gim)) {
    if (!listed.has(match[1].toUpperCase())) return true;
  }
  return false;
}

export const selectedLinePlan = "See selected product line quantities";

function hasBuyerQuantityEvidence(quantity: string, productText: string) {
  const trimmedQuantity = quantity.trim();

  if (trimmedQuantity !== selectedLinePlan) {
    return hasDirectQuantityEvidence(trimmedQuantity);
  }

  const [list, ...details] = productText.replace(/\r\n/g, "\n").split("\n\n");
  const selectedProductSection = /^Selected products:\n([\s\S]*)$/.exec(list)?.[1];
  const selectedLines = selectedProductSection
    ? selectedProductSection.split("\n").filter((line) => /^\d+\.\s/.test(line))
    : [];
  const selectedSkus = selectedLines.map(
    (line) => /^\d+\.\s+[^|]+\|\s*SKU:\s*([^|]+)/i.exec(line)?.[1] ?? "",
  );

  return (
    selectedLines.length > 0 &&
    !hasUnlistedCatalogSku(details.join("\n\n"), selectedSkus) &&
    selectedLines.every((line) => {
      const requestedQuantity = /\|\s*Requested quantity:\s*([^|]+)/i.exec(line)?.[1]?.trim();
      return requestedQuantity ? hasDirectQuantityEvidence(requestedQuantity) : false;
    })
  );
}

// Only route the two structured equipment templates. A part request may
// mention its welding machine without asking for a machine quotation.
const equipmentHeading =
  /^(?:Reference guide: Welding Machine Sourcing Checklist and RFQ Guide|Welding and cutting equipment RFQ)[ \t]*$/im;

export function isEquipmentRfq(details: string) {
  return equipmentHeading.test(details.trim());
}

// A process, weight or part quantity is not a number of complete systems.
const equipmentCount =
  /^(?:[1-9]\d{0,2}(?:,\d{3})+|0*[1-9]\d*)\s*(?:(?:trial|pilot|initial)\s+)?(?:units?|sets?|machines?|systems?)?$/i;

export function buildRfqQuotationReadiness(
  payload: Pick<RfqTextValues, "country" | "quantity" | "productRequirements" | "message">,
  attachments: RfqQualificationAttachment[],
): RfqQuotationReadiness {
  const productText = payload.productRequirements.trim();
  const combinedText = `${payload.productRequirements}\n${payload.message}`;
  const equipmentStart = productText.search(equipmentHeading);
  const equipment = equipmentStart >= 0;
  // In mixed inquiries, the catalog SKU and its quantity describe the saved part.
  const technicalText = equipment ? productText.slice(equipmentStart) : productText;
  const needsPartQuantities =
    equipment &&
    productText.startsWith("Selected products:") &&
    !hasBuyerQuantityEvidence(selectedLinePlan, productText);
  const hasOrderQuantity = equipment
    ? equipmentCount.test(payload.quantity.trim())
    : hasBuyerQuantityEvidence(payload.quantity, productText);
  const hasQuantity = hasOrderQuantity && !needsPartQuantities;
  const hasCountry = Boolean(payload.country.trim());
  const hasAttachment = attachments.length > 0;
  const hasTechnicalReference = technicalReferencePattern.test(technicalText);
  const hasDimensionalReference = dimensionalReferencePattern.test(technicalText);
  const hasProductEvidence = hasAttachment || hasTechnicalReference || hasDimensionalReference;
  const isReadyForSalesReview = hasQuantity && hasCountry && hasProductEvidence;
  const confirmedSignals = [
    hasQuantity ? "Quantity or order plan provided" : "",
    hasCountry ? "Destination country provided" : "",
    hasAttachment
      ? `${attachments.length} supporting file${attachments.length === 1 ? "" : "s"} attached`
      : "",
    hasTechnicalReference || hasDimensionalReference
      ? "Product reference or dimensional detail detected"
      : "",
  ].filter(Boolean);
  const followUpItems: string[] = [];

  if (!hasOrderQuantity) {
    followUpItems.push(
      equipment
        ? "Confirm how many machines or complete systems are needed."
        : "Confirm the required quantity or order plan for each requested item.",
    );
  }

  if (needsPartQuantities) {
    followUpItems.push("Confirm the quantity for each saved part separately from the equipment.");
  }

  if (!hasCountry) {
    followUpItems.push("Confirm the destination country for packing and delivery planning.");
  }

  if (equipment) {
    followUpItems.push(
      "Review the process, materials and size range in the request and message. Clarify any missing operating limits or throughput targets.",
      "Check the site power supply, scope of automation and required acceptance documents.",
    );
    if (!hasAttachment) {
      followUpItems.push("Ask for a representative drawing or project specification if available.");
    }
    followUpItems.push(
      "Verify the proposed configuration and its technical data sheet before confirming supply or lead time.",
    );
  } else if (!hasProductEvidence) {
    followUpItems.push(
      "Confirm the part number, torch or machine model, size, thread, or marked dimensions as applicable.",
    );
  }

  if (!equipment && !hasAttachment) {
    followUpItems.push(
      "Request a drawing, product list, or clear sample photos when compatibility cannot be verified from the written details.",
    );
  }

  if (!equipment && !packagingPattern.test(combinedText)) {
    followUpItems.push(
      "Confirm standard export packing or any logo, private-label, or carton requirement.",
    );
  }

  if (!deliveryPattern.test(combinedText)) {
    followUpItems.push(
      "Confirm the delivery destination and preferred shipping term before final freight calculation.",
    );
  }

  followUpItems.push(
    "Verify compatibility and unconfirmed specifications against buyer-supplied evidence before quoting.",
  );

  return {
    status: isReadyForSalesReview ? "ready_for_sales_review" : "technical_details_needed",
    label: isReadyForSalesReview ? "Ready for sales review" : "Technical details needed",
    confirmedSignals,
    followUpItems,
  };
}
