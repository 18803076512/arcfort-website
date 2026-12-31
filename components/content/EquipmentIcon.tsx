// A category pictogram only. Never present this as a product or RFQ image.
export function EquipmentIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 80"
      className="size-full p-1 text-arc-blue"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M32 19v-6a3 3 0 0 1 3-3h22a3 3 0 0 1 3 3v6" />
      <rect x="12" y="19" width="68" height="43" rx="5" fill="currentColor" fillOpacity=".045" />
      <path d="M55 19v43M20 62v5h11v-5m30 0v5h11v-5M63 44h9m-9 6h9" />
      <circle cx="33" cy="40" r="13" />
      <circle cx="33" cy="40" r="4" />
      <path d="M33 53h17m13-22h9" className="text-arc-copper" />
    </svg>
  );
}
