import { PartInquiryChoices } from "@/components/content/PartInquiryChoices";
import type { PartInquiryLinks } from "@/lib/content/product-identification-rfq";
import { PhotoGuideIcon, type PhotoCue } from "@/components/content/PhotoGuideIcon";
import { getProductImageHold } from "@/lib/content/product-image-holds";

// Ask buyers about their existing part. None of these prompts supply a specification.
type Guide = {
  title: string;
  icon: PhotoCue;
  cue: string;
  steps: [string, string][];
  alternative: string;
};
const photoGuides = new Map<string, Guide>([
  [
    "AF-MIG-MS-0032",
    {
      icon: "switch",
      title: "Match your torch switch",
      cue: "Mounting points and wire ends",
      steps: [
        [
          "Switch body",
          "Show the front and back of the switch itself. A plug alone cannot identify it.",
        ],
        ["Mounting points", "Show how the switch sits in the torch handle."],
        ["Wire ends", "Include the leads and connector, if present."],
      ],
      alternative: "A drawing or the torch handle model can also help.",
    },
  ],
  [
    "AF-CON-SE-0040",
    {
      icon: "electrode",
      title: "Match your spot electrode",
      cue: "Contact face and shank",
      steps: [
        ["Contact face", "Show the tip straight on so its outline is visible."],
        ["Side profile", "Show the full cap or electrode and its connection to the holder."],
        ["Holder reference", "Include a holder marking or a packaging label if available."],
      ],
      alternative: "A drawing or the holder reference can also help.",
    },
  ],
  [
    "AF-MIG-MT-0031",
    {
      icon: "mig",
      title: "Match your MIG/MAG torch",
      cue: "Torch neck and connection",
      steps: [
        ["Torch head", "Show the neck shape and front end in profile."],
        ["Handle", "Include the trigger and cable entry in one view."],
        ["Machine end", "Show the plug face and any separate leads."],
      ],
      alternative: "The torch model and required cable length also help.",
    },
  ],
  [
    "AF-TIG-TT-0035",
    {
      icon: "tig",
      title: "Match your TIG torch",
      cue: "Torch head and hose ends",
      steps: [
        ["Torch head", "Show the cup and back cap in a side view."],
        ["Handle", "Include any switch or valve on the handle."],
        ["Hose ends", "Show the hose and power connections together."],
      ],
      alternative: "A torch reference and a connection drawing also help.",
    },
  ],
  [
    "AF-MAC-WF-0033",
    {
      icon: "feeder",
      title: "Match your wire feeder",
      cue: "Feed path and connectors",
      steps: [
        ["Feed path", "Show the wire path and drive rolls if visible."],
        ["Mounting", "Include the mounting base and its fixing points."],
        ["Connections", "Show the torch socket and control plug."],
      ],
      alternative: "The feeder model and wire diameter also help.",
    },
  ],
  [
    "AF-MAC-SG-0037",
    {
      icon: "stud",
      title: "Match your stud welding gun",
      cue: "Chuck and cable plug",
      steps: [
        ["Gun front", "Show the chuck and any supports around it."],
        ["Stud", "Include a side view of the stud you use."],
        ["Cable plug", "Show the plug face and its keying."],
      ],
      alternative: "The gun model and stud dimensions also help.",
    },
  ],
  [
    "AF-CON-WW-0012",
    {
      icon: "wire",
      title: "Match your welding wire",
      cue: "Wire and spool hub",
      steps: [
        ["Wire", "Show the wire end against a scale if available."],
        ["Spool", "Include a full side view and the center opening."],
        ["Packing", "Show how the spool or coil is packed."],
      ],
      alternative: "The wire designation, diameter and pack weight also help.",
    },
  ],
  [
    "AF-CON-EH-0010",
    {
      icon: "holder",
      title: "Match your electrode holder",
      cue: "Jaws and cable entry",
      steps: [
        ["Jaw face", "Show the grooves that grip the electrode."],
        ["Side profile", "Include the head, lever and grip together."],
        ["Cable entry", "Show the rear of the grip and the cable entry."],
      ],
      alternative: "The holder model or a drawing of the cable connection also helps.",
    },
  ],
  [
    "AF-ACC-WC-0013",
    {
      icon: "cable",
      title: "Match your welding cable",
      cue: "Cable ends and jacket",
      steps: [
        ["Cable assembly", "Show the cable and any fitted connectors together."],
        ["End fittings", "Include a close-up of each connection."],
        ["Cable size", "Give the jacket size marking if available."],
      ],
      alternative: "The conductor size and required cable length also help.",
    },
  ],
  [
    "AF-ACC-DC-0014",
    {
      icon: "connector",
      title: "Match your connector",
      cue: "Contact and locking slot",
      steps: [
        ["Contact face", "Show the plug or socket head-on."],
        ["Locking feature", "Show the pin or slot from the side."],
        ["Rear connection", "Include the cable entry or panel mounting side."],
      ],
      alternative: "A dimensioned drawing of the mating connector also helps.",
    },
  ],
  [
    "AF-ACC-SA-0038",
    {
      icon: "chuck",
      title: "Match your stud welding accessory",
      cue: "Stud and gun interface",
      steps: [
        ["Accessory", "Show the individual part you need replaced."],
        ["Gun interface", "Show where the part seats on the gun."],
        ["Stud end", "Include the contact area and the stud used with it."],
      ],
      alternative: "The gun model and the accessory reference also help.",
    },
  ],
  [
    "AF-ACC-FA-0041",
    {
      icon: "roll",
      title: "Match your wire feeder part",
      cue: "Mount and drive interface",
      steps: [
        ["Part location", "Show where the part sits on the feeder."],
        ["Mounting points", "Include the fixing holes or the mounting face."],
        ["Interface", "Show the drive connection or plug, if present."],
      ],
      alternative: "The feeder model and a part drawing also help.",
    },
  ],
  [
    "AF-ACC-FM-0043",
    {
      icon: "flowmeter",
      title: "Match your flowmeter",
      cue: "Scale and fittings",
      steps: [
        ["Scale", "Include the full scale and its units."],
        ["Inlet", "Show the supply fitting from the side."],
        ["Outlet", "Include the hose fitting and any adapter."],
      ],
      alternative: "The gas type, required range and connection sizes also help.",
    },
  ],
]);

export function getPhotoGuide(sku: string, path?: string) {
  if (!path || !getProductImageHold(path)) return undefined;
  return photoGuides.get(sku);
}

export function ProductPhotoGuide({
  guide,
  inquiries,
  compact = false,
}: {
  guide: NonNullable<ReturnType<typeof getPhotoGuide>>;
  compact?: boolean;
  inquiries?: PartInquiryLinks;
}) {
  if (compact) {
    return (
      <div
        data-nosnippet
        data-snippet-region="product-visual"
        className="flex min-h-36 flex-col items-center justify-center border-b border-arc-line bg-white px-2 py-3 text-center text-arc-blue sm:min-h-52"
      >
        <PhotoGuideIcon cue={guide.icon} compact />
        <p className="mt-1 text-sm font-bold">Illustrated guide</p>
        <p className="mt-1 max-w-48 text-xs leading-5 text-slate-600">{guide.cue}</p>
      </div>
    );
  }

  return (
    <div
      data-nosnippet
      data-snippet-region="product-visual"
      className="border border-arc-line border-t-[3px] border-t-arc-blue bg-white"
    >
      {inquiries?.length ? (
        <PartInquiryChoices title={guide.title} inquiries={inquiries} />
      ) : (
        <div className="bg-arc-frost p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 grow basis-40">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-arc-blue">
                Photo guide
              </p>
              <h2 className="mt-2 font-display text-xl font-black leading-tight text-arc-midnight sm:text-2xl">
                {guide.title}
              </h2>
            </div>
            <div className="mx-auto w-32 max-w-full text-center sm:w-40">
              <PhotoGuideIcon cue={guide.icon} />
              <p className="mt-1 text-xs leading-4 text-slate-600">Example illustration</p>
            </div>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Attach any of these views of your part to your quote request.
          </p>
        </div>
      )}
      <ol className="divide-y divide-arc-line px-4 sm:px-6">
        {guide.steps.map(([heading, detail], index) => (
          <li key={heading} className="flex gap-3 py-3 sm:py-4">
            <span aria-hidden="true" className="font-mono text-sm font-bold text-arc-copper">
              0{index + 1}
            </span>
            <div>
              <p className="text-sm font-bold text-arc-midnight">{heading}</p>
              <p className="mt-1 text-sm leading-5 text-slate-600">{detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="border-t border-arc-line bg-arc-frost px-4 py-3 text-sm leading-5 text-slate-700 sm:px-6">
        <strong>No photo?</strong> {guide.alternative}
      </p>
    </div>
  );
}
