import Link from "next/link";
import { ProductVisual } from "@/components/content/ProductVisual";
import { AddToRfqButton } from "@/components/rfq/AddToRfqButton";
import {
  getProductCardSpecificationRows,
  getProductFamilyLabel,
  getProductProcessLabel,
} from "@/lib/content/product-presentation";
import type { Product, ProductCategory } from "@/lib/content/schemas";

export type ProductCardVariant = "catalog" | "featured" | "catalogCompact";

type ProductCardProps = {
  product: Product;
  category: ProductCategory;
  variant?: ProductCardVariant;
};

export function ProductCard({ product, category, variant = "catalog" }: ProductCardProps) {
  const denseMobile = variant === "featured" || variant === "catalogCompact";
  const href = `/products/${category.slug}/${product.slug}`;
  const [selectionCue] = getProductCardSpecificationRows(product);
  const productContext = [getProductProcessLabel(product), getProductFamilyLabel(product)]
    .filter((value, index, values) => value && values.indexOf(value) === index)
    .join(" / ");

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-md border border-arc-line bg-white transition hover:border-slate-300 hover:shadow-industrial">
      <Link href={href} aria-label={`View ${product.title}`} className="block">
        <ProductVisual
          sku={product.sku}
          slug={product.slug}
          label={product.imageLabel}
          mainImage={product.mainImage}
          imageStatus={product.imageStatus}
          compact
          denseMobile={variant === "featured"}
          imageSizes={
            variant === "catalogCompact"
              ? "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 46vw"
              : undefined
          }
        />
      </Link>

      <div className={`flex flex-1 flex-col ${denseMobile ? "p-3 sm:p-5" : "p-5"}`}>
        <p className="truncate text-xs font-bold text-arc-blue">{productContext}</p>
        <h3
          className={`mt-2 break-words font-display font-black leading-tight text-arc-midnight ${
            variant === "catalogCompact"
              ? "min-h-12 text-base sm:min-h-14 sm:text-xl sm:leading-tight"
              : denseMobile
                ? "min-h-12 text-base sm:text-xl"
                : "min-h-14 text-xl"
          }`}
        >
          <Link href={href} className="transition hover:text-arc-blue">
            {product.title}
          </Link>
        </h3>

        <dl className={variant === "catalogCompact" ? "my-3 rounded-control bg-arc-frost px-2 py-2" : "mt-3 border-t border-arc-line pt-3"}>
          <div
            className={`flex min-w-0 text-xs ${denseMobile ? "flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3" : "items-center justify-between gap-3"}`}
          >
            <dt className="shrink-0 font-semibold text-slate-600">SKU</dt>
            <dd
              className={`break-words font-bold leading-5 text-arc-midnight${variant === "catalogCompact" ? " font-mono text-sm sm:leading-5" : ""}`}
            >
              {product.sku}
            </dd>
          </div>
          {selectionCue ? (
            <div
              className={`mt-2 min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs ${denseMobile ? "hidden sm:flex" : "flex"}`}
            >
              <dt className="shrink-0 font-semibold text-slate-500">{selectionCue.label}</dt>
              <dd className="truncate font-bold text-arc-midnight">{selectionCue.value}</dd>
              {selectionCue.note ? (
                <dd className="basis-full leading-5 text-slate-500">{selectionCue.note}</dd>
              ) : null}
            </div>
          ) : null}
        </dl>

        <div
          data-nosnippet
          data-snippet-region="product-card-actions"
          className="mt-auto flex min-h-12 items-end justify-between gap-3 border-t border-arc-line pt-3"
        >
          <Link
            href={href}
            aria-label={`View Product: ${product.title}`}
            className={`inline-flex min-h-11 min-w-11 items-center text-sm font-bold text-arc-blue transition hover:text-arc-copper${variant === "catalogCompact" ? " underline underline-offset-4" : ""}`}
          >
            <span className={denseMobile ? "sm:hidden" : "hidden"}>View</span>
            <span className={denseMobile ? "hidden sm:inline" : "inline"}>View Product</span>
            <span className="ml-2" aria-hidden="true">
              &rarr;
            </span>
          </Link>
          <div className="transition [&_button]:min-h-11 [&_button]:min-w-11 lg:pointer-events-none lg:opacity-0 lg:group-hover:pointer-events-auto lg:group-hover:opacity-100 lg:group-focus-within:pointer-events-auto lg:group-focus-within:opacity-100">
            <AddToRfqButton
              variant="card"
              item={{
                sku: product.sku,
                name: product.title,
                category: category.title,
                categorySlug: category.slug,
                slug: product.slug,
              }}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
