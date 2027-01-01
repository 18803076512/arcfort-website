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

// Keep the three cable outlines aligned so the buyer can compare the ends.
function CableEnd({ fitted }: { fitted: boolean }) {
  return fitted ? (
    <>
      <path fill="#dae8ef" d="M28 21h21l7 4v8l-7 4H28Z" />
      <path d="M34 21v16m13-14v12" />
      <path fill="#f9dbc6" className="stroke-arc-copper" d="M12 25h16v8H12Z" />
    </>
  ) : (
    <>
      <path fill="#e1eaf1" d="M26 24h30v10H26z" />
      <path className="stroke-arc-copper" d="M13 27h12m-12 4h12" />
    </>
  );
}

function Cable({ ends }: { ends: 0 | 1 | 2 }) {
  return (
    <>
      <path fill="#dae8ef" d="M56 24h27a20 20 0 0 1 0 40H56V54h27a10 10 0 0 0 0-20H56" />
      <CableEnd fitted={ends > 0} />
      <g transform="translate(0 30)">
        <CableEnd fitted={ends === 2} />
      </g>
    </>
  );
}

function ConnectorPlug() {
  return (
    <>
      <path fill="#dae8ef" d="M14 29h13l8-8h41v38H35l-8-8H14Z" />
      <path d="M27 29v22m10-22v22m8-22v22m8-22v22m12-30v38" />
      <path fill="#f9dbc6" className="stroke-arc-copper" d="M76 33h28v14H76ZM86 33v-6h7v6" />
    </>
  );
}

function ConnectorSocket() {
  return (
    <>
      <path fill="#dae8ef" d="M36 16h39l15 13h14v22H90L75 64H36Z" />
      <path d="M90 29v22M65 26v28m9-26v24" />
      <ellipse fill="white" cx="36" cy="40" rx="18" ry="24" />
      <path className="stroke-arc-copper" fill="#f9dbc6" d="M32 28v-5h8v5a10 13 0 1 1-8 0Z" />
    </>
  );
}

function DriveRoll({ y }: { y: number }) {
  return (
    <g transform={`translate(60 ${y})`}>
      <circle r="14" fill="white" />
      <circle r="6" fill="#dae8ef" />
    </g>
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
      {cue === "cable" && <Cable ends={0} />}
      {cue === "one-end" && <Cable ends={1} />}
      {cue === "two-ends" && <Cable ends={2} />}
      {cue === "pin" && <ConnectorPlug />}
      {cue === "socket" && <ConnectorSocket />}
      {cue === "pair" && (
        <>
          <g transform="translate(1 5) scale(.54)">
            <ConnectorPlug />
          </g>
          <g transform="translate(55 30) scale(.54)">
            <ConnectorSocket />
          </g>
        </>
      )}
      {cue === "torch" && (
        <g transform="rotate(22 60 40)">
          <path d="M92 42h9q12 0 13-10m-22 17h9q18 0 20-17" />
          <path fill="#dae8ef" d="M22 29h15v11h11l7-5h39v20H55l-7-5H22Z" />
          <path fill="white" d="M25 29V13h9v16" />
          <path d="M61 41h24m-24 8h24M29 72v5" />
          <path className="stroke-arc-copper" fill="#f9dbc6" d="M20 50h19l-4 22H24Z" />
        </g>
      )}
      {cue === "head-parts" && (
        <g transform="rotate(13 60 40)">
          <path fill="#dae8ef" d="M23 21h21v10l-5 5v22H28V36l-5-5Z" />
          <path d="M23 27h21M28 48h11m-11 5h11" />
          <path fill="#dae8ef" d="M86 17h9v27l5 5v10H81V49l5-5Z" />
          <path d="M86 44h9m-4-27v17" />
          <path className="stroke-arc-copper" fill="#f9dbc6" d="M49 20h25v17l-5 23H54l-5-23Z" />
          <ellipse cx="61.5" cy="20" rx="12.5" ry="4" fill="white" className="stroke-arc-copper" />
          <path d="M50 35h23" className="stroke-arc-copper" />
        </g>
      )}
      {cue === "hose" && (
        <>
          <path fill="#dae8ef" d="M10 54c38 0 27-36 65-36h4v9h-4c-32 0-21 36-65 36Z" />
          <path
            d="M13 69c43 0 35-24 66-24v8c-24 0-20 24-66 24Z"
            fill="#dae8ef"
            transform="translate(0 -4)"
          />
          <path
            fill="#f9dbc6"
            className="stroke-arc-copper"
            d="M79 15h14v15H79ZM93 18h14v9H93ZM79 37h19v16H79ZM98 41h11v8H98Z"
          />
          <path d="M84 16v13m8 9v14" className="stroke-arc-copper" />
        </>
      )}
      {cue === "drive" && (
        <>
          <path fill="#dae8ef" d="M28 12h64v56H28Z" />
          <path fill="white" d="M14 34h19v12H14Zm73 0h19v12H87Z" />
          <DriveRoll y={24} />
          <DriveRoll y={56} />
          <path d="M6 40h108" strokeWidth="3" className="stroke-arc-copper" />
        </>
      )}
      {cue === "shaft" && (
        <g transform="rotate(-16 60 40)">
          <path fill="#dae8ef" d="M26 15h9v50h-9a13 25 0 0 1 0-50Z" />
          <ellipse cx="35" cy="40" rx="13" ry="25" fill="white" />
          <path d="M34 22h1m-1 36h1" strokeWidth="4" />
          <path fill="#dae8ef" d="M35 28h55v24H35a6 12 0 0 1 0-24Z" />
          <path d="M43 34h38" />
          <ellipse cx="90" cy="40" rx="6" ry="12" fill="white" />
          <path
            className="stroke-arc-copper"
            fill="#f9dbc6"
            d="M90 35h14a3 5 0 0 1 0 10H90a3 5 0 0 1 0-10Z"
          />
        </g>
      )}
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
