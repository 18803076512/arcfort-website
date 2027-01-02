function ElectrodeHolder() {
  return (
    <>
      <path fill="#dae8ef" d="M9 31h19l8-8h9l5 4h35v15H48l-6-4H15Z" />
      <path fill="white" d="M8 21h17l12-7 30-5 2 7-27 6-10 8H8Z" />
      <path className="stroke-arc-copper" fill="#f9dbc6" d="M8 26h16v5H8Z" />
      <circle fill="white" cx="38" cy="30" r="4" />
      <path d="M49 27v15m8-8h20" />
    </>
  );
}

function HolderWithLead({ plug }: { plug: boolean }) {
  return (
    <>
      <path fill="#dae8ef" d="M85 30h6a18 18 0 0 1 0 36H12v-9h79a9 9 0 0 0 0-18h-6Z" />
      <ElectrodeHolder />
      {plug && (
        <>
          <path fill="#dae8ef" d="M24 51h22l7 6v9l-7 6H24Z" />
          <path d="M31 51v21m12-16v11" />
          <path className="stroke-arc-copper" fill="#f9dbc6" d="M8 57h16v9H8Z" />
        </>
      )}
    </>
  );
}

function Flowmeter() {
  return (
    <>
      <rect x="24" y="7" width="16" height="42" rx="4" fill="white" />
      <path d="M24 14h16m-15 7h5m-5 7h5" />
      <circle cx="32" cy="38" r="4" fill="#f9dbc6" className="stroke-arc-copper" />
      <path fill="#dae8ef" d="M14 51h38v9H14ZM27 60h10v11H27Z" />
      <rect x="21" y="47" width="22" height="17" rx="3" fill="#dae8ef" />
      <path fill="#f9dbc6" className="stroke-arc-copper" d="M7 48h9v15H7Z" />
    </>
  );
}

export const supplyDrawings = {
  holder: (
    <g transform="translate(60 40) rotate(16) scale(1.22) translate(-46 -29)">
      <ElectrodeHolder />
    </g>
  ),
  "holder-lead": <HolderWithLead plug={false} />,
  "holder-plug": <HolderWithLead plug />,
  spool: (
    <g transform="rotate(-8 60 40)">
      <ellipse cx="35" cy="40" rx="18" ry="29" fill="#dae8ef" />
      <g className="stroke-arc-copper">
        <path fill="#f9dbc6" d="M35 18h49v44H35a13 22 0 0 1 0-44Z" />
        <path d="M44 18a13 22 0 0 0 0 44m10-44a13 22 0 0 0 0 44m10-44a13 22 0 0 0 0 44" />
      </g>
      <ellipse cx="84" cy="40" rx="18" ry="29" fill="#dae8ef" />
      <ellipse cx="84" cy="40" rx="7" ry="11" fill="white" />
    </g>
  ),
  coil: (
    <g transform="rotate(-12 60 40)">
      <g className="stroke-arc-copper">
        <ellipse cx="55" cy="40" rx="40" ry="26" fill="#f9dbc6" />
        <ellipse cx="55" cy="40" rx="34" ry="21" />
        <ellipse cx="55" cy="40" rx="28" ry="16" />
        <ellipse cx="55" cy="40" rx="22" ry="11" fill="white" />
        <path d="M55 66q28 0 53-12" />
      </g>
      <path fill="white" d="M50 12h10v19H50Zm0 37h10v19H50Z" />
    </g>
  ),
  "other-pack": (
    <>
      <path fill="#dae8ef" d="M22 28 51 16l45 11v31L65 71 22 59Z" />
      <path fill="white" d="m22 28 43 10v33L22 59Z" />
      <path
        fill="#f2f7fa"
        d="M22 28 10 17 42 6l9 10m0 0 11-9 45 10-11 10M22 28 10 39l43 11 12-12 11 11 32-11-12-11-31 11Z"
      />
      <path className="stroke-arc-copper" fill="#f9dbc6" d="m34 29 20-8 30 7-20 7Z" />
    </>
  ),
  flowmeter: (
    <g transform="translate(28 0)">
      <Flowmeter />
    </g>
  ),
  "meter-hose": (
    <>
      <path
        fill="#dae8ef"
        d="M52 51h6c16 0 12-35 34-35a20 20 0 0 1 20 20v11a22 22 0 0 1-22 22H74v-9h16a13 13 0 0 0 13-13V36a11 11 0 0 0-11-11C78 25 82 60 58 60h-6Z"
      />
      <path fill="#f9dbc6" className="stroke-arc-copper" d="M62 58h15v13H62Z" />
      <Flowmeter />
    </>
  ),
  "meter-regulator": (
    <>
      <path fill="#dae8ef" d="M52 51h55v9H52ZM71 35h13v16H71Z" />
      <circle cx="77.5" cy="25" r="18" fill="white" />
      <path d="M65 25a12.5 12.5 0 0 1 25 0" />
      <path className="stroke-arc-copper" strokeWidth="3.5" d="m77.5 26 8-8" />
      <circle cx="77.5" cy="56" r="16" fill="#dae8ef" />
      <circle cx="77.5" cy="56" r="8" fill="white" />
      <Flowmeter />
    </>
  ),
};
