import Link from "next/link";
import { ProductName } from "@/components/content/ProductName";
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
    <article className="group row-span-2 grid min-w-0 grid-rows-subgrid gap-y-0 overflow-hidden rounded-md border border-arc-line bg-white transition hover:border-slate-300 hover:shadow-industrial">
      <div
        className={`flex min-w-0 flex-col justify-between gap-2 border-b border-t-[3px] border-arc-line border-t-arc-blue bg-arc-frost ${
          denseMobile ? "px-2 py-3 sm:p-5" : "p-5"
        }`}
      >
        <h3
          className={`break-words font-display font-black text-arc-midnight ${
            denseMobile
              ? "text-base leading-tight sm:text-xl sm:leading-tight"
              : "text-xl leading-tight"
          }`}
        >
          <Link href={href} className="transition hover:text-arc-blue">
            <ProductName product={product} />
          </Link>
        </h3>
        <dl className="flex min-w-0 flex-wrap items-baseline gap-x-2 text-sm">
          <dt
            className={`text-xs font-semibold text-slate-600 ${denseMobile ? "sr-only sm:not-sr-only" : ""}`}
          >
            SKU
          </dt>
          <dd className="min-w-0 break-words font-mono font-bold tracking-tight text-arc-midnight">
            {product.sku}
          </dd>
        </dl>
      </div>

      <div className="flex min-w-0 flex-col">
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
          <p className="break-words text-xs font-bold text-arc-blue">{productContext}</p>
          {selectionCue ? (
            <dl
              className={`mt-2 min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs ${
                denseMobile ? "hidden sm:flex" : "flex"
              }`}
            >
              <dt className="font-semibold text-slate-600">{selectionCue.label}</dt>
              <dd className="min-w-0 break-words font-bold text-arc-midnight">
                {selectionCue.value}
              </dd>
              {selectionCue.note ? (
                <dd className="basis-full leading-5 text-slate-600">{selectionCue.note}</dd>
              ) : null}
            </dl>
          ) : null}

          <div className="mt-auto pt-3">
            <div
              data-nosnippet
              data-snippet-region="product-card-actions"
              className="flex min-h-12 items-end justify-between gap-1 border-t border-arc-line pt-3"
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
      </div>
    </article>
  );
}
