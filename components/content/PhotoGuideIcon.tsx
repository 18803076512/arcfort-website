// Original UI pictograms for framing a buyer's photo. They never enter the asset registry.
const frames = {
  switch: [
    "M43 36h59v24H43zM51 43h8v10h-8zM86 43h8v10h-8zM102 46h8c12 0 9-16 22-16M102 51h9c12 0 11-13 21-13M66 42h13m-13 6h13M34 48h9",
    "M46 36v-7l43-9 4 6-29 10z",
  ],
  electrode: [
    "M35 30h39v31H35L25 52V39zM46 30v31M74 35h12v21H74M85 45h8M101 45a16 16 0 1 0 32 0 16 16 0 1 0-32 0Z",
    "M25 39v13M110 45a7 7 0 1 0 14 0 7 7 0 1 0-14 0Z",
  ],
  mig: [
    "M25 45l14-14 9 9-14 14zM41 33l7-7q10-9 23 2l10 9-7 7-11-10q-5-4-10 1l-7 6M81 37l10 1 30 22-10 12-33-23-4-5zM119 63l11 7m-14-3 9 6M94 46l17 12",
    "M80 51l-4 6 16 9 5-4zM25 45l9 9",
  ],
  tig: [
    "M44 38l8-17 12 6-9 17zM53 22l4-8 11 5-4 8M59 37l15 8 4-3 42 17-6 14-41-18-3-5-14-6M87 51l22 9M118 62l14 4m-15 2 13 5",
    "M43 36l14 7-13 22-11-5zM39 63l-3 7",
  ],
  feeder: [
    "M31 60V23h96v37h-14M49 60h46M36 66h85M95 30h22v10H95zM42 41a10 10 0 1 0 20 0 10 10 0 1 0-20 0ZM68 41a10 10 0 1 0 20 0 10 10 0 1 0-20 0ZM52 39v4m26-4v4M37 60h8m55 0h8",
    "M23 52h113M52 57v3m26-3v3",
  ],
  stud: [
    "M52 23h55q5 0 5 5v16H52zM61 23v21M81 44l8 25h19l-6-25M93 69v5M64 44v8h10l3-8M61 26v-6H34v5M61 41v8H34v-5M86 30h17m-15 6h15",
    "M52 28H37v11h15M37 34H24",
  ],
  wire: [
    "M48 27h55v35H48zM48 22v46h-9q-9-23 0-46zM48 34h55M48 40h55M48 46h55M48 52h55M48 58h55M111 22H99q-13 23 0 46h12M96 46a15 23 0 1 0 30 0 15 23 0 1 0-30 0Z",
    "M106 46a5 8 0 1 0 10 0 5 8 0 1 0-10 0ZM84 31Q79 15 46 15H24",
  ],
  holder: [
    "M49 41h26l49 14-5 16-53-16-17-3zM76 42l-5 15M85 51l26 8M62 41l6-11 40 6 1-7-45-10-20 8M122 62l13 4M61 46h2",
    "M49 41l-18-1-4 7 22 5M44 27l-12-2-4 7 22 6 8-4M36 41l-2 4m9-4-2 4",
  ],
  cable: [
    "M51 28h57q20 0 20 17t-20 17H49q-16 0-16-14t16-14h55q13 0 13 11t-13 11H78M51 21h57q27 0 27 24t-27 24H49q-23 0-23-21t23-21M78 49h26q6 0 6-4t-6-4H49q-8 0-8 7t8 7h7",
    "M50 18H31v13h19zM77 46H58v13h19zM30 22h-8v5h8M57 50h-8v5h8",
  ],
  connector: [
    "M45 33h37l12 6v12l-12 6H45zM53 33v24M60 40h19m-19 5h19m-19 5h19M94 41h6m-6 8h6M106 45a15 15 0 1 0 30 0 15 15 0 1 0-30 0Z",
    "M45 39H24v12h21M34 39v-5h5v5M118 39v-4h6v4a7 7 0 1 1-6 0Z",
  ],
  chuck: [
    "M48 28h26v34H48L35 54V36zM74 34h25v22H74M99 38h29v14H99M106 38v14m6-14v14m6-14v14M62 28v34",
    "M35 41h21m-21 8h21M24 36v18m0-9h11",
  ],
  roll: [
    "M56 45a23 23 0 1 0 46 0 23 23 0 1 0-46 0ZM62 45a17 17 0 1 0 34 0 17 17 0 1 0-34 0ZM107 25h13v16l-4 4 4 4v16h-13zM46 26H34v38h12",
    "M75 38v-4h8v4a8 8 0 1 1-8 0ZM120 41l-4 4 4 4M124 45h12",
  ],
  flowmeter: [
    "M40 35a16 16 0 1 0 32 0 16 16 0 1 0-32 0ZM55 36l8-7M51 51v6H37v10h52V57H61v-6M90 53h23v14H90M95 53V19h13v34M92 19h19v-5H92zM44 57v10",
    "M96 27h6m-6 7h4m-4 7h6m-6 7h4M37 59H25v6h12M113 57h16v6h-16",
  ],
} as const;

export type PhotoCue = keyof typeof frames;

export function PhotoGuideIcon({ cue, compact }: { cue: PhotoCue; compact?: boolean }) {
  const [outline, focus] = frames[cue];
  return (
    <svg
      aria-hidden="true"
      data-photo-cue={cue}
      viewBox="0 0 160 90"
      className={compact ? "h-20 max-w-full" : "h-auto w-full"}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        className="text-arc-blue"
        opacity=".4"
        strokeWidth="1.5"
        d="M5 21V5h16m118 0h16v16m0 48v16h-16M21 85H5V69"
      />
      <path className="text-arc-midnight" d={outline} />
      <path className="text-arc-copper" strokeWidth="3" d={focus} />
    </svg>
  );
}
