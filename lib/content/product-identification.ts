import { getProductSelectionChecklist } from "./product-copy-profiles.ts";

// Keep these questions tied to the product even after a photo is replaced.
// Options describe the buyer's part, not a list of available variants.
const partChoices = {
  "AF-CON-EH-0010": {
    question: "the holder alone, a holder with a cable or a holder with a cable and plug",
    options: [
      { cue: "holder", label: "Holder only", detail: "Cable entry style and existing cable size:" },
      {
        cue: "holder-lead",
        label: "With cable",
        detail: "Cable cross-section and required length:",
      },
      {
        cue: "holder-plug",
        label: "With cable & plug",
        detail: "Cable length, cross-section and plug reference:",
      },
    ],
  },
  "AF-CON-WW-0012": {
    question: "wire on a spool, in a coil or in another pack format",
    options: [
      { cue: "spool", label: "Spool", detail: "Spool bore and net wire weight per spool:" },
      { cue: "coil", label: "Coil", detail: "Coil inside diameter and net weight per coil:" },
      {
        cue: "other-pack",
        label: "Other pack",
        detail: "Pack format, dimensions and net wire weight:",
      },
    ],
    field: "Wire packaging",
  },
  "AF-MIG-MT-0031": {
    question: "a complete MIG/MAG torch, front-end parts or a cable assembly",
    options: [
      {
        cue: "mig-torch",
        label: "Complete torch",
        detail: "Torch model and machine-end connector:",
      },
      {
        cue: "mig-front",
        label: "Front-end parts",
        detail: "Parts needed and torch neck reference:",
      },
      {
        cue: "mig-lead",
        label: "Cable assembly",
        detail: "Assembly length and fittings at each end:",
      },
    ],
  },
  "AF-MAC-WF-0033": {
    question: "a separate or integrated feeder, or help identifying the arrangement",
    options: [
      {
        cue: "separate",
        label: "Separate",
        detail: "Power source location and interconnection cable length:",
      },
      {
        cue: "integrated",
        label: "Integrated",
        detail: "Machine model and location of the feed mechanism:",
      },
      {
        cue: "identify-feeder",
        label: "Not sure",
        detail: "Equipment reference or photo showing the wire path:",
      },
    ],
    field: "Feeder arrangement",
    profileQuestion: "Separate or integrated feeder arrangement:",
  },
  "AF-MAC-SG-0037": {
    question: "the gun alone, a gun with a chuck or a gun with several accessories",
    options: [
      {
        cue: "stud-gun",
        label: "Gun only",
        detail: "Existing gun model and control plug reference:",
      },
      { cue: "gun-chuck", label: "Gun with chuck", detail: "Stud diameter and chuck connection:" },
      {
        cue: "gun-kit",
        label: "Gun kit",
        detail: "Accessories and quantities requested with each gun:",
      },
    ],
  },
  "AF-ACC-SA-0038": {
    question: "a stud chuck, a connector or another gun accessory",
    options: [
      { cue: "chuck", label: "Stud chuck", detail: "Stud size and how the chuck fits the gun:" },
      {
        cue: "stud-connector",
        label: "Connector",
        detail: "Connection points and dimensions at both ends:",
      },
      { cue: "other", label: "Other accessory", detail: "Accessory name and location on the gun:" },
    ],
  },
  "AF-ACC-FM-0043": {
    question: "the flowmeter alone, a meter with a hose or a meter with a regulator",
    options: [
      { cue: "flowmeter", label: "Meter only", detail: "Flow scale, units and existing fittings:" },
      { cue: "meter-hose", label: "With hose", detail: "Hose length, bore and end fittings:" },
      {
        cue: "meter-regulator",
        label: "With regulator",
        detail: "Gas source, inlet connection and required outlet pressure:",
      },
    ],
  },

  "AF-ACC-WC-0013": {
    question: "plain cable, cable with one fitted end or cable with both ends fitted",
    options: [
      { cue: "cable", label: "Cable only", detail: "Cut length per piece or length per reel:" },
      { cue: "one-end", label: "One fitted end", detail: "Fitting type and which end to fit:" },
      { cue: "two-ends", label: "Both ends fitted", detail: "End A, end B and finished length:" },
    ],
  },
  "AF-ACC-DC-0014": {
    question: "a plug, a socket or both halves of the connector",
    options: [
      { cue: "pin", label: "Plug", detail: "Pin diameter and locking lug position:" },
      { cue: "socket", label: "Socket", detail: "Cable or panel mount and socket opening:" },
      {
        cue: "pair",
        label: "Plug and socket",
        detail: "Mating faces and mounting method for each half:",
      },
    ],
  },
  "AF-TIG-TT-0035": {
    question: "a complete torch, torch head parts or a hose or lead",
    options: [
      { cue: "torch", label: "Complete torch", detail: "Handle controls and machine connection:" },
      {
        cue: "head-parts",
        label: "Head parts",
        detail: "Parts needed and any references on the existing head:",
      },
      { cue: "hose", label: "Hose or lead", detail: "Line function and fittings at each end:" },
    ],
  },
  "AF-ACC-FA-0041": {
    question: "a drive mechanism, a spool shaft or another feeder part",
    options: [
      { cue: "drive", label: "Drive mechanism", detail: "Drive type and mounting hole spacing:" },
      { cue: "shaft", label: "Spool shaft", detail: "Spool bore, shaft length and mounting face:" },
      {
        cue: "other",
        label: "Other part",
        detail: "Location on the feeder and part reference, if known:",
      },
    ],
  },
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

export function getPartChoices(sku: string) {
  return Object.hasOwn(partChoices, sku) ? partChoices[sku as keyof typeof partChoices] : undefined;
}

export function getProductIdentification(sku: string, name: string) {
  const choices = getPartChoices(sku);
  if (!choices) return undefined;
  const selection = getProductSelectionChecklist(name);
  if (!selection) return undefined;

  const firstStep = `Tell us whether you need ${choices.question}. `;
  return {
    confirmation: `${firstStep}Share what you know about the ${selection}. A drawing, photo or model reference can help us check the details.`,
    quotation: `${firstStep}Include the quantity per item, destination country and packing requirements. If available, send a drawing or photo and details of the ${selection}.`,
  };
}
