import Link from "next/link";
import { Container } from "@/components/ui/Container";

// Keep anchors and keyboard focus clear of both sticky bars on the buyer brief pages.
export const briefSectionOffset =
  "scroll-mt-[calc(var(--header-height)+3.5rem)] [&_:is(a,input,select,textarea,button,summary)]:scroll-mt-36 [&_:is(a,input,select,textarea,button,summary)]:scroll-mb-[calc(5rem+env(safe-area-inset-bottom))] md:[&_:is(a,input,select,textarea,button,summary)]:scroll-mb-2";

type PageSectionNavItem = {
  href: `#${string}`;
  label: string;
  shortLabel?: string;
};

type PageSectionNavProps = {
  ariaLabel: string;
  items: readonly PageSectionNavItem[];
  compact?: boolean;
};

export function PageSectionNav({ ariaLabel, items, compact = false }: PageSectionNavProps) {
  return (
    <nav
      aria-label={ariaLabel}
      className="sticky top-[var(--header-height)] z-30 border-b border-arc-line bg-white/95 backdrop-blur"
    >
      <Container className={compact ? "" : "overflow-x-auto"}>
        <div
          data-nosnippet
          className={
            compact
              ? "flex flex-wrap justify-between gap-x-1 sm:justify-start sm:gap-x-8"
              : "flex min-w-max gap-7 py-4"
          }
        >
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.shortLabel ? item.label : undefined}
              className={`text-sm font-bold text-slate-600 transition hover:text-arc-blue ${
                compact ? "inline-flex min-h-12 min-w-11 items-center justify-center" : ""
              }`}
            >
              {item.shortLabel ? (
                <>
                  <span className="md:hidden">{item.shortLabel}</span>
                  <span className="hidden md:inline">{item.label}</span>
                </>
              ) : (
                item.label
              )}
            </Link>
          ))}
        </div>
      </Container>
    </nav>
  );
}
