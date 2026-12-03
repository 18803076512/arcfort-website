type FitCheck = { title: string; body: string };
export type ProductFitCheck = {
  part: string;
  checks: readonly FitCheck[];
};

const contactTipChecks = [
  {
    title: "Identify the wire",
    body: "Send the wire diameter from the spool label or the specification you already use.",
  },
  {
    title: "Compare the existing tip",
    body: "Send a side photo next to a ruler and a close-up of the threaded end. Include the measured length and thread pitch if you have them.",
  },
  {
    title: "Identify the torch or holder",
    body: "Send the torch model or holder part number. If the marking is missing, include a clear photo of the mating holder.",
  },
] as const;

const contactTip: ProductFitCheck = { part: "contact tip", checks: contactTipChecks };

const profiles = new Map<string, ProductFitCheck>([
  ["AF-MIG-CT-0004", contactTip],
  ["AF-MIG-CT-0005", contactTip],
  [
    "AF-MIG-TH-0007",
    {
      part: "contact tip holder",
      checks: [
        {
          title: "Identify the installed holder",
          body: "Send the torch model and any holder marking or part number. Include the old contact tip reference if you have it.",
        },
        {
          title: "Photograph both ends",
          body: "Show the torch side and the contact tip side. Include thread size, pitch and direction if verified on the old part.",
        },
        {
          title: "Show how it seats",
          body: "Send a side photo beside a ruler or the existing drawing so the length and seating shape can be compared.",
        },
      ],
    },
  ],
  [
    "AF-MIG-GN-0008",
    {
      part: "gas nozzle",
      checks: [
        {
          title: "Identify the torch and nozzle",
          body: "Send the torch model and any marking on the removed nozzle, or a photo of the torch label if no number is visible.",
        },
        {
          title: "Compare the opening and profile",
          body: "Show the side and front views. Include the verified opening diameter and overall length, or a clear drawing if available.",
        },
        {
          title: "Show the attachment end",
          body: "Send a close-up of the rear end and its mating torch part. Record how your old nozzle attaches rather than assuming it from the family name.",
        },
      ],
    },
  ],
]);

export function getProductFitCheck(sku: string) {
  return profiles.get(sku);
}
