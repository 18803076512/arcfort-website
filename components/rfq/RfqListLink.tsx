"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRfqList } from "@/components/rfq/useRfqList";

type RfqListLinkProps = {
  label?: string;
  variant?: "header" | "menu" | "sticky" | "compact";
};

const variantClasses = {
  compact:
    "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-control bg-arc-signal px-2.5 text-sm font-bold text-white transition hover:bg-arc-copper min-[360px]:px-3.5",
  header:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded bg-arc-signal px-4 text-sm font-bold text-white transition hover:bg-arc-copper",
  menu: "flex min-h-12 items-center justify-between rounded bg-arc-signal px-4 text-sm font-bold text-white transition hover:bg-arc-copper",
  sticky:
    "inline-flex min-h-12 min-w-0 items-center justify-center gap-2 overflow-hidden bg-arc-signal px-2 text-center text-sm font-bold text-white transition hover:bg-arc-copper sm:px-3",
} as const;

const countClasses = {
  compact: "bg-white/15 text-white",
  header: "bg-white/15 text-white",
  menu: "bg-white/15 text-white",
  sticky: "bg-arc-midnight text-white",
} as const;

export function RfqListLink({ label = "RFQ List", variant = "header" }: RfqListLinkProps) {
  const items = useRfqList();
  const hasSelectedProducts = items.length > 0;
  const onQuotePage = usePathname() === "/rfq";
  // Native fragment navigation keeps the current catalog query and local form state.
  const QuoteLink = onQuotePage ? "a" : Link;
  const target = hasSelectedProducts ? "#selected-products" : "#rfq-form-title";

  return (
    <QuoteLink
      href={onQuotePage ? target : hasSelectedProducts ? "/rfq#selected-products" : "/rfq"}
      className={variantClasses[variant]}
      aria-label={
        hasSelectedProducts
          ? `${label}, ${items.length} selected product${items.length === 1 ? "" : "s"}`
          : label
      }
    >
      {variant === "compact" && (
        <svg
          aria-hidden="true"
          className="hidden size-4 min-[360px]:block"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="m1 4 2 2 3-4m2 2h11M1 10l2 2 3-4m2 2h11M1 16l2 2 3-4m2 2h11" />
        </svg>
      )}
      <span>{label}</span>
      {hasSelectedProducts ? (
        <span
          className={`inline-flex h-5 min-w-5 items-center justify-center px-1 text-[10px] font-black ${countClasses[variant]}`}
          aria-hidden="true"
          data-rfq-count
        >
          {items.length}
        </span>
      ) : null}
    </QuoteLink>
  );
}
