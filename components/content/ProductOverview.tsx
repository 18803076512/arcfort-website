import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { ContactTipReferences } from "@/components/content/ContactTipReferences";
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
import type { Product, ProductCategory, SpecRow } from "@/lib/content/schemas";
import { siteConfig } from "@/lib/content/site";
import { productInquiryHref } from "@/lib/content/product-identification-rfq";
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
  rfqPrompt: string;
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
  rfqPrompt,
  rfqListItem,
  productEmailHref,
  whatsappProductHref,
}: ProductOverviewProps) {
  const productIdentity = [getProductProcessLabel(product), getProductFamilyLabel(product)].filter(
    (value, index, values) => value && values.indexOf(value) === index,
  );
  const catalogPage = product.catalogUrl?.match(
    /^\/downloads\/renqiu-ailesen-welding-catalog\.pdf#page=([1-9]\d*)$/,
  )?.[1];
  const compareTips = Boolean(getContactTipReference(product));

  const specifications = (
    <div className={guided ? "mb-5" : "mt-7"}>
      <h2 className="font-display text-xl font-black text-arc-midnight">Key specifications</h2>
      {keySpecifications.length > 0 ? (
        <dl className="mt-3 border-t border-arc-line">
          {keySpecifications.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 border-b border-arc-line py-3 sm:grid-cols-[9rem_1fr] sm:gap-5"
            >
              <dt className="text-sm font-semibold text-slate-500">{row.label}</dt>
              <dd className="break-words text-sm font-bold leading-6 text-arc-midnight">
                {row.value}
                {row.note ? (
                  <span className="mt-1 block font-normal leading-5 text-slate-600">
                    {row.note}
                  </span>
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
    <section className="bg-white pb-8 pt-4 sm:pb-12 sm:pt-6 lg:pb-16">
      <Container>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: category.title, href: `/products/${category.slug}` },
            { label: product.title },
          ]}
        />

        <div className="mt-5 grid gap-5 lg:mt-7 lg:grid-cols-[1fr_1fr] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-12 lg:gap-y-6 xl:gap-x-16">
          <div className="min-w-0 lg:col-start-2 lg:row-start-1">
            <dl className="flex items-center gap-3 text-sm before:h-0.5 before:w-6 before:bg-arc-signal">
              <dt className="sr-only">Model / SKU</dt>
              <dd className="break-words font-mono font-bold tracking-wide text-arc-deep">
                {product.sku}
              </dd>
            </dl>
            <h1 className="mt-3 break-words font-display text-[2rem] font-black leading-[1.08] tracking-[-0.035em] text-arc-midnight sm:text-[2.75rem] xl:text-5xl">
              <ProductName product={product} />
            </h1>
            <div
              data-hide-sticky-contact-when-visible
              className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 lg:mt-5"
            >
              <ButtonLink href={productInquiryHref(rfqPrompt)}>Request a Quote</ButtonLink>
              <a
                href={guided ? "#product-fit-check" : "#product-specifications"}
                className="inline-flex min-h-11 items-center text-sm font-bold text-arc-blue underline underline-offset-4 hover:text-arc-copper"
              >
                {guided ? "Check your part" : "Specifications"}
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:row-span-2">
            <ProductGallery product={product} rfqPrompt={rfqPrompt} />
            {catalogPage && (
              <div
                data-nosnippet
                className="mt-2 border-l-2 border-arc-blue bg-arc-frost px-3 pb-3 sm:px-4"
              >
                <a
                  href={product.catalogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-arc-blue underline-offset-4 hover:underline"
                >
                  View catalog illustrations · PDF page {catalogPage}
                  <span aria-hidden="true">&rarr;</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <p className="text-xs leading-5 text-slate-600">
                  Family reference only. Confirm the exact variant and fit before ordering.
                </p>
              </div>
            )}
          </div>

          <div className="min-w-0 lg:col-start-2 lg:row-start-2">
            {compareTips && (
              <div className="mb-6" data-nosnippet>
                <ContactTipReferences
                  categorySlug={product.categorySlug}
                  currentSku={product.sku}
                />
              </div>
            )}
            <p className="max-w-2xl text-base leading-7 text-slate-600 lg:text-lg lg:leading-8">
              {product.shortDescription}
            </p>
            {guided && <div className="mt-6">{specifications}</div>}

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
