import { getProductImageHold } from "@/lib/content/product-image-holds";

// Ask buyers about their existing part. None of these prompts supply a specification.
const photoGuides = new Map([
  [
    "AF-MIG-MS-0032",
    {
      title: "Match your torch switch",
      cue: "Mounting points and wire ends",
      steps: [
        ["Switch body", "Show the front and back of the switch."],
        ["Mounting points", "Show how the switch sits in the torch handle."],
        ["Wire ends", "Include the leads and connector, if present."],
      ],
      alternative: "A drawing or the torch handle model can also help.",
    },
  ],
  [
    "AF-CON-SE-0040",
    {
      title: "Match your spot electrode",
      cue: "Contact face and shank",
      steps: [
        ["Contact face", "Show the tip straight on so its outline is visible."],
        ["Side profile", "Show the full electrode, including the shank."],
        ["Holder reference", "Include a holder marking or a packaging label if available."],
      ],
      alternative: "A drawing or the holder reference can also help.",
    },
  ],
]);

function PhotoIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-6 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    >
      <path d="M3 6.5h4L9 4h6l2 2.5h4a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7.5a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

export function getPhotoGuide(sku: string, path?: string) {
  if (!path || !getProductImageHold(path)) return undefined;
  return photoGuides.get(sku);
}

export function ProductPhotoGuide({
  guide,
  compact = false,
}: {
  guide: NonNullable<ReturnType<typeof getPhotoGuide>>;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <div
        data-nosnippet
        data-snippet-region="product-visual"
        className="flex min-h-36 flex-col items-center justify-center border-b border-arc-line bg-white px-2 py-5 text-center text-arc-blue sm:min-h-52"
      >
        <PhotoIcon />
        <p className="mt-2 text-sm font-bold">Photo guide</p>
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
      <div className="bg-arc-frost p-4 sm:p-6">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-arc-blue">
          <PhotoIcon /> Photo guide
        </p>
        <h2 className="mt-2 font-display text-xl font-black leading-tight text-arc-midnight sm:text-2xl">
          {guide.title}
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Attach any of these views to your quote request.
        </p>
      </div>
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
