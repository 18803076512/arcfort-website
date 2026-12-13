import Link from "next/link";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { ProductGallery } from "@/components/content/ProductGallery";
import { ProductName } from "@/components/content/ProductName";
import { AddToRfqButton } from "@/components/rfq/AddToRfqButton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import {
  getContactTipReference,
  getProductFamilyLabel,
  getProductProcessLabel,
} from "@/lib/content/product-presentation";
import { getProductsByCategory } from "@/lib/content/products";
import type { Product, ProductCategory, SpecRow } from "@/lib/content/schemas";
import { siteConfig } from "@/lib/content/site";
import type { RfqListItem } from "@/lib/rfq-list";

type ProductOverviewProps = {
  guided: boolean;
  product: Product;
  category: ProductCategory;
  keySpecifications: SpecRow[];
  technicalDetailsToConfirm: string[];
  technicalDataStatus: string;
  compatibilityStatus: string;
  confirmationPrompt: string;
  rfqHref: string;
  rfqListItem: RfqListItem;
  productEmailHref: string;
  whatsappProductHref: string;
};

export function ProductOverview({
  guided,
  product,
  category,
  keySpecifications,
  technicalDetailsToConfirm,
  technicalDataStatus,
  compatibilityStatus,
  confirmationPrompt,
  rfqHref,
  rfqListItem,
  productEmailHref,
  whatsappProductHref,
}: ProductOverviewProps) {
  const productIdentity = [getProductProcessLabel(product), getProductFamilyLabel(product)].filter(
    (value, index, values) => value && values.indexOf(value) === index,
  );
  const references = getContactTipReference(product)
    ? getProductsByCategory(product.categorySlug).flatMap((item) => {
        const reference = getContactTipReference(item);
        return reference ? [{ item, label: reference.label }] : [];
      })
    : [];
  const compareTips = references.length > 1;
  const showEarlyQuote = guided || compareTips;

  const specifications = (
    <div className={guided ? "mb-5 mt-0 lg:mt-5" : "mt-7"}>
      <h2 className="font-display text-xl font-black text-arc-midnight">Key specifications</h2>
      {keySpecifications.length > 0 ? (
        <dl className="mt-4 border-t border-arc-line">
          {keySpecifications.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 border-b border-arc-line py-3 sm:grid-cols-[9rem_1fr] sm:gap-5"
            >
              <dt className="text-sm font-semibold text-slate-500">{row.label}</dt>
              <dd className="break-words text-sm font-bold leading-6 text-arc-midnight">
                {row.value}
                {row.note ? (
                  <span className="ml-2 font-normal text-slate-500">{row.note}</span>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Exact technical values are reviewed against the requested model, drawing or sample before
          quotation.
        </p>
      )}
    </div>
  );

  return (
    <section
      className={
        showEarlyQuote ? "bg-white py-4 sm:py-8 lg:py-10" : "bg-white py-8 sm:py-12 lg:py-16"
      }
    >
      <Container>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: category.title, href: `/products/${category.slug}` },
            { label: product.title },
          ]}
        />

        <div className="mt-6 grid gap-6 lg:mt-7 lg:grid-cols-[1.02fr_0.98fr] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-14 lg:gap-y-0">
          <div className="min-w-0 lg:col-start-2 lg:row-start-1">
            <p className="section-eyebrow">{category.title}</p>
            <h1 className="mt-3 break-words font-display text-4xl font-black leading-[1.1] text-arc-midnight sm:text-5xl">
              <ProductName product={product} />
            </h1>
            <dl
              className={
                showEarlyQuote
                  ? "mt-3 border-l-4 border-arc-bright bg-arc-midnight px-4 py-2.5 text-sm"
                  : "mt-3 text-sm"
              }
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <dt
                  className={
                    showEarlyQuote ? "font-semibold text-slate-200" : "font-semibold text-slate-500"
                  }
                >
                  Model / SKU
                </dt>
                <dd
                  className={
                    showEarlyQuote
                      ? "break-words font-mono text-base font-bold text-white"
                      : "break-words font-bold text-arc-midnight"
                  }
                >
                  {product.sku}
                </dd>
              </div>
            </dl>
            {showEarlyQuote && (
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
                <ButtonLink href={rfqHref}>Request a Quote</ButtonLink>
                {guided && (
                  <a
                    href="#product-fit-check"
                    className="inline-flex min-h-11 items-center font-bold text-arc-blue underline"
                  >
                    Check your part
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:row-span-2">
            <ProductGallery product={product} />
          </div>

          <div className="min-w-0 lg:col-start-2 lg:row-start-2">
            {compareTips && (
              <nav aria-label="Compare contact tip catalog references" className="mb-5 lg:mt-5">
                <p className="text-sm font-bold text-arc-midnight">Compare catalog references</p>
                <ul className="mt-2 grid grid-cols-3 gap-2 text-center text-sm font-bold">
                  {references.map(({ item, label }) => (
                    <li key={item.sku}>
                      {item.sku === product.sku ? (
                        <span
                          aria-current="page"
                          className="flex min-h-11 items-center justify-center rounded-control bg-arc-midnight text-white"
                        >
                          {label}
                        </span>
                      ) : (
                        <Link
                          href={`/products/${item.categorySlug}/${item.slug}`}
                          aria-label={item.title}
                          className="flex min-h-11 items-center justify-center rounded-control border border-arc-blue text-arc-blue underline underline-offset-4 hover:bg-arc-frost"
                        >
                          {label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-sm leading-5 text-slate-600">
                  Confirm tip length and torch fit separately for each reference.
                </p>
              </nav>
            )}
            {guided && specifications}
            <p className="max-w-2xl text-lg leading-8 text-slate-600 lg:mt-5">
              {product.shortDescription}
            </p>

            <dl className="mt-6 grid border-y border-arc-line sm:grid-cols-2 sm:divide-x sm:divide-arc-line">
              <div className="py-4 sm:pr-5">
                <dt className="text-sm font-semibold text-slate-500">Series / Family</dt>
                <dd className="mt-1 font-bold text-arc-midnight">{productIdentity.join(" / ")}</dd>
              </div>
              <div className="border-t border-arc-line py-4 sm:border-t-0 sm:pl-5">
                <dt className="text-sm font-semibold text-slate-500">Supply</dt>
                <dd className="mt-1 font-bold text-arc-midnight">Distributor & OEM inquiry</dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {!showEarlyQuote && (
                <ButtonLink href={rfqHref} className="w-full sm:w-auto">
                  Request a Quote
                </ButtonLink>
              )}
              <AddToRfqButton item={rfqListItem} />
              <a
                href={whatsappProductHref}
                className="button-base button-secondary w-full sm:w-auto"
              >
                Contact Sales
              </a>
            </div>

            <div className="mt-5 text-sm leading-6 text-slate-600">
              <p>For model checks, send a drawing, sample or clear product photo.</p>
              <a
                href={productEmailHref}
                className="mt-1 inline-flex break-all font-bold text-arc-blue transition hover:text-arc-copper"
              >
                {siteConfig.email}
              </a>
            </div>

            {!guided && specifications}

            {technicalDetailsToConfirm.length > 0 ? (
              <details className="mt-5 border-y border-arc-line py-4">
                <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 text-sm font-bold text-arc-blue">
                  Technical details available upon request
                  <span aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">{confirmationPrompt}</p>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Fields to review: {technicalDetailsToConfirm.join(", ")}.
                </p>
              </details>
            ) : null}

            <dl className="mt-7 border-l-2 border-arc-midnight bg-arc-frost px-5 py-4 text-sm">
              <div className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-5">
                <dt className="font-semibold text-slate-600">Technical data</dt>
                <dd className="font-bold text-arc-midnight">{technicalDataStatus}</dd>
              </div>
              <div className="mt-3 grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-5">
                <dt className="font-semibold text-slate-600">Compatibility</dt>
                <dd className="font-bold text-arc-midnight">{compatibilityStatus}</dd>
              </div>
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
