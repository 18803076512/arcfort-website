import Link from "next/link";
import {
  getContactTipCatalogLength,
  getContactTipReference,
} from "@/lib/content/product-presentation";
import { getProductsByCategory } from "@/lib/content/products";

type ContactTipReferencesProps = {
  categorySlug: string;
  currentSku?: string;
};

export function ContactTipReferences({ categorySlug, currentSku }: ContactTipReferencesProps) {
  const references = getProductsByCategory(categorySlug).flatMap((item) => {
    const reference = getContactTipReference(item);
    return reference ? [{ item, label: reference.label }] : [];
  });

  if (
    references.length < 2 ||
    (currentSku && !references.some(({ item }) => item.sku === currentSku))
  ) {
    return null;
  }

  return (
    <nav aria-label="Compare contact tip catalog references">
      {currentSku && (
        <h2 className="mb-3 font-display text-lg font-bold text-arc-midnight">
          Compare catalog references
        </h2>
      )}
      <ul
        className={
          currentSku
            ? "divide-y divide-arc-line border-y border-arc-line"
            : "grid grid-cols-3 gap-2 text-center"
        }
      >
        {references.map(({ item, label }) => {
          const current = item.sku === currentSku;
          const length = getContactTipCatalogLength(item);
          return (
            <li
              key={item.sku}
              className={
                currentSku
                  ? `relative grid min-h-11 grid-cols-[1fr_1.2fr_2.875rem] items-center gap-1.5 px-2 text-sm sm:gap-2 sm:px-4 sm:py-1 ${
                      current
                        ? "bg-sky-50 text-arc-midnight shadow-[inset_3px_0_0] shadow-arc-blue"
                        : "text-arc-blue hover:bg-arc-frost"
                    }`
                  : ""
              }
            >
              {current ? (
                <span aria-current="page" className="font-bold">
                  {label}
                </span>
              ) : (
                <Link
                  href={`/products/${item.categorySlug}/${item.slug}`}
                  prefetch={false}
                  aria-label={item.title}
                  aria-describedby={currentSku ? `compare-${item.sku}` : undefined}
                  className={
                    currentSku
                      ? "inline-flex min-h-11 scroll-mt-24 scroll-mb-24 items-center font-bold underline underline-offset-4 after:absolute after:inset-0"
                      : "flex min-h-11 items-center justify-center rounded-control border border-arc-blue px-1 text-sm font-bold text-arc-blue transition hover:bg-arc-blue hover:text-white"
                  }
                >
                  {label}
                </Link>
              )}
              {currentSku && (
                <>
                  <span id={`compare-${item.sku}`} className="font-mono text-xs text-slate-600">
                    {item.sku}
                    {length && (
                      <span className="block font-sans text-xs leading-4 text-slate-600">
                        Length ref. {length}
                      </span>
                    )}
                  </span>
                  {current ? (
                    <span aria-hidden="true" className="text-right text-xs font-bold text-arc-blue">
                      Current
                    </span>
                  ) : (
                    <span aria-hidden="true" className="w-11 text-right text-lg">
                      &rarr;
                    </span>
                  )}
                </>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-sm leading-5 text-slate-600">
        {currentSku
          ? "Lengths are catalog references. Check your tip length and holder before ordering."
          : "Confirm tip length and torch fit separately for each reference."}
      </p>
    </nav>
  );
}
