import type { PartInquiryLinks } from "@/lib/content/product-identification-rfq";

// Original interface drawings to distinguish the scope of an inquiry. No
// measurements, catalog assets or inferred connection specifications.
function SwitchBody() {
  return (
    <>
      <path fill="white" d="M13 33 31 23h52v30L65 63H13Z" />
      <path fill="#dae8ef" d="M65 33 83 23v30L65 63Z" />
      <path fill="#f2f7fa" d="M13 33 31 23h52L65 33Z" />
      <path fill="#f9dbc6" className="stroke-arc-copper" d="M21 31v-6l38-12 5 5-30 13Z" />
      <path d="M30 48a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm26 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z" />
    </>
  );
}

function ChoiceDrawing({ cue }: { cue: PartInquiryLinks[number]["cue"] }) {
  return (
    <svg
      viewBox="0 0 120 80"
      aria-hidden="true"
      data-part-cue={cue}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      className="h-auto w-full max-w-36 text-arc-midnight"
    >
      {cue === "body" && (
        <g transform="translate(12 0)">
          <SwitchBody />
        </g>
      )}
      {cue === "wired" && (
        <>
          <g transform="translate(-3 7) scale(.82)">
            <SwitchBody />
          </g>
          <path d="M65 38c25 2 12-21 33-21h8m-41 29c34 3 19-20 37-20h4" />
          <path className="stroke-arc-copper" strokeWidth="3" d="M106 17h8m-8 9h8" />
        </>
      )}
      {cue === "plug" && (
        <>
          <path d="M14 55c21 0 12-28 38-28h9M14 65c29 0 20-28 39-28h8" />
          <path className="stroke-arc-copper" strokeWidth="3" d="M7 55h8M7 65h8" />
          <path fill="white" d="M53 22h35l15 10v23H68L53 45Z" />
          <path fill="#dae8ef" d="m53 22 15 10v23L53 45Z" />
          <path d="M68 32h35m-29 6h22v11H74Z" />
          <path fill="#f9dbc6" className="stroke-arc-copper" d="M63 19h17l9 6H72Z" />
        </>
      )}
      {cue === "cap" && (
        <g transform="rotate(-23 60 40)">
          <path fill="#e1eaf1" d="M28 31 45 19h35v42H45L28 49Z" />
          <path className="stroke-arc-copper" d="M28 31v18m17-30q-14 21 0 42" />
          <ellipse cx="80" cy="40" rx="12" ry="21" fill="#f3f7fa" />
          <ellipse cx="80" cy="40" rx="7" ry="14" fill="#9fb5c4" />
        </g>
      )}
      {cue === "straight" && (
        <g transform="rotate(-23 60 40)">
          <path fill="#e1eaf1" d="M12 34 26 26h73v28H26L12 46Z" />
          <path className="stroke-arc-copper" d="M12 34v12m14-20q-10 14 0 28m12-28q-10 14 0 28" />
          <ellipse cx="99" cy="40" rx="8" ry="14" fill="#f3f7fa" />
        </g>
      )}
      {cue === "other" && (
        <>
          <path d="M30 25V13h16m28 0h16v12m0 30v12H74m-28 0H30V55" />
          <path
            className="stroke-arc-copper"
            strokeWidth="4"
            d="M49 32a11 11 0 1 1 17 9q-6 3-6 8m0 8v1"
          />
        </>
      )}
    </svg>
  );
}

export function PartInquiryChoices({
  title,
  inquiries,
}: {
  title: string;
  inquiries: PartInquiryLinks;
}) {
  return (
    <div className="bg-arc-frost px-3 py-4 sm:p-5">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-arc-blue">
        Illustrated guide
      </p>
      <h2 className="mt-2 font-display text-xl font-black leading-tight text-arc-midnight sm:text-2xl">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-5 text-slate-700">
        Choose the part you need to start an editable quote request.
      </p>
      <div className="mt-4 grid grid-cols-3 gap-1.5 sm:gap-3">
        {inquiries.map(({ cue, label, href }) => (
          <a
            key={cue}
            data-part-inquiry={cue}
            href={href}
            className="group flex min-w-0 flex-col items-center border border-arc-line bg-white px-1 pb-2 pt-1.5 text-center text-xs font-bold leading-4 text-arc-deep transition-colors hover:border-arc-copper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-arc-deep sm:p-2 sm:text-sm"
          >
            <ChoiceDrawing cue={cue} />
            <span className="mt-1 flex min-h-9 grow items-center justify-center group-hover:underline">
              {label}
            </span>
            <span className="sr-only"> — Start a quote request</span>
            <span className="text-base text-arc-copper" aria-hidden="true">
              →
            </span>
          </a>
        ))}
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-600">
        Illustrations only. Confirm the exact part and fit before ordering.
      </p>
      <p className="mt-4 text-sm font-bold text-arc-midnight">Helpful photos of your part</p>
    </div>
  );
}
