function MigNozzle() {
  return (
    <g className="stroke-arc-copper">
      <path fill="#f9dbc6" d="M-10 0h20v12L7 23H-7l-3-11Z" />
      <path d="M-10 6h20" />
    </g>
  );
}

function StudGun() {
  return (
    <g>
      <path fill="#dae8ef" d="M80 61v6q0 7 8 7h19v-7H91q-3 0-3-3v-3Z" />
      <path fill="#dae8ef" d="M58 33h26l9 30H70Z" />
      <path d="M72 42h9m-7 7h9" />
      <path className="stroke-arc-copper" fill="#f9dbc6" d="M48 35h14l-4 10h-9Z" />
      <path fill="white" d="M42 12h51l9 6v17H42Z" />
      <path fill="#dae8ef" d="M32 10h13v27H32Z" />
      <path d="M18 13v-6h16v3M18 34v6h16v-3M70 20h22m-22 7h22" />
      <path className="stroke-arc-copper" fill="#f9dbc6" d="M15 18h17v11H15ZM7 23.5h8" />
    </g>
  );
}

function StudChuck() {
  return (
    <g>
      <path fill="#dae8ef" d="M50 27h31v5h23v16H81v5H50Z" />
      <path d="M81 32v16" />
      <path fill="#f9dbc6" className="stroke-arc-copper" d="M16 29 32 22h27v36H32l-16-7Z" />
      <path className="stroke-arc-copper" d="M16 35h22m-22 10h22m9-23v36" />
    </g>
  );
}

function StudConnector() {
  return (
    <g>
      <path className="stroke-arc-copper" fill="#f9dbc6" d="M80 28h25v24H80Z" />
      <path fill="#dae8ef" d="M26 18h46l12 9v26l-12 9H26Z" />
      <path d="M63 18v44m9-44v44" />
      <ellipse cx="26" cy="40" rx="12" ry="22" fill="white" />
      <ellipse cx="26" cy="40" rx="6" ry="13" fill="#9fb5c4" />
    </g>
  );
}

// Keep the spool, feed rolls and controls the same in both arrangements.
function WireFeeder({ separate }: { separate: boolean }) {
  return (
    <g>
      {separate ? (
        <>
          <path d="M58 52q9 20 18 0" strokeWidth="4" />
          <rect x="6" y="23" width="52" height="40" rx="3" fill="#f2f7fa" />
          <path d="M21 23v-7h22v7m41-5v-7h20v7" />
          <rect x="76" y="18" width="36" height="45" rx="3" fill="#dae8ef" />
        </>
      ) : (
        <>
          <rect x="12" y="18" width="100" height="45" rx="3" fill="#dae8ef" />
          <path d="M45 18v-7h34v7M76 18v45" />
        </>
      )}
      <g transform={separate ? "translate(23 43)" : "translate(34 40)"}>
        <circle r="12" fill="#f9dbc6" className="stroke-arc-copper" />
        <circle r="5" fill="white" />
        <circle cx="23" cy="-3" r="5" fill="white" />
        <circle cx="23" cy="11" r="5" fill="white" />
        <path className="stroke-arc-copper" d="M0 12q9 0 15-8h16" />
      </g>
      <rect x="83" y="25" width="22" height="11" fill="white" />
      <path d="M85 45h18m-18 8h18" />
    </g>
  );
}

const torchAngle = "translate(2 -2) scale(.96) rotate(30 60 40)";
const lead = "M40 16h43a24 24 0 0 1 0 48H30a14 14 0 0 1 0-28h30";

export const equipmentDrawings = {
  "mig-torch": (
    <>
      <g transform={torchAngle}>
        <path fill="white" d="M20 48v-1q0-16 16-16h16v10H36q-6 0-6 6v1Z" />
        <path d="M25 71v4" />
        <g transform="translate(25 48)">
          <MigNozzle />
        </g>
      </g>
      <g transform={torchAngle}>
        <path fill="#dae8ef" d="M98 32h5q7 0 10-8l6 4q-4 12-16 12h-5Z" />
        <path className="stroke-arc-copper" fill="#f9dbc6" d="M55 44v9h12l6-9Z" />
        <path fill="#dae8ef" d="M48 28h10l6-3h30l7 6v13l-6 5H77l-8-4H54l-6 4Z" />
        <path d="M66 32h24m-20 7h20" />
      </g>
    </>
  ),
  "mig-front": (
    <g transform="rotate(-12 60 40)">
      <g transform="translate(27 20) scale(1.6)" strokeWidth="1.6">
        <MigNozzle />
      </g>
      <path
        fill="#f9dbc6"
        className="stroke-arc-copper"
        d="M54 18h12v11l3 4v21l-4 8H55l-4-8V33l3-4Z"
      />
      <path className="stroke-arc-copper" d="M54 24h12m-12 5h12" />
      <path fill="#dae8ef" d="M85 17h14v16l5 6v21H80V39l5-6Z" />
      <path d="M85 33h14m-19 9h24m-24 9h24" />
    </g>
  ),
  "mig-lead": (
    <g>
      <path d={lead} strokeWidth="12" />
      <path d={lead} strokeWidth="7" stroke="#dae8ef" />
      <path fill="#dae8ef" d="M18 7h18l6 4v10l-6 4H18ZM53 28h19v16H53Z" />
      <path d="M25 7v18m7-18v18m28 3v16" />
      <path fill="#f9dbc6" className="stroke-arc-copper" d="M7 12h11v8H7ZM72 32h12v8H72Z" />
    </g>
  ),
  "stud-gun": <StudGun />,
  "gun-chuck": (
    <g>
      <g transform="translate(23 1) scale(.84)" strokeWidth="3">
        <StudGun />
      </g>
      <g transform="translate(-3 32) scale(.65) rotate(-12 60 40)" strokeWidth="3.8">
        <StudChuck />
      </g>
    </g>
  ),
  "gun-kit": (
    <g>
      <g transform="translate(33 1) scale(.74)" strokeWidth="3.25">
        <StudGun />
      </g>
      <g transform="translate(1 14) scale(.42) rotate(22 60 40)" strokeWidth="5">
        <StudChuck />
      </g>
      <g transform="translate(6 38) scale(.5) rotate(22 60 40)" strokeWidth="4.5">
        <StudConnector />
      </g>
    </g>
  ),
  chuck: (
    <g transform="rotate(-18 60 40)">
      <StudChuck />
    </g>
  ),
  "stud-connector": (
    <g transform="rotate(-18 60 40)">
      <StudConnector />
    </g>
  ),
  "identify-feeder": (
    <>
      <circle cx="50" cy="34" r="25" fill="#f2f7fa" />
      <path d="m69 51 23 18 6-8-24-17" fill="#dae8ef" />
      <circle cx="50" cy="34" r="18" fill="white" />
      <path
        className="stroke-arc-copper"
        strokeWidth="3.5"
        d="M43 29a7 7 0 1 1 10 6q-3 2-3 5m0 5v.5"
      />
    </>
  ),
  separate: <WireFeeder separate />,
  integrated: <WireFeeder separate={false} />,
};
