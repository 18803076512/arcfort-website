import Image from "next/image";
import Link from "next/link";
import { ProductCatalogTracker } from "@/components/analytics/ProductCatalogTracker";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { ContactTipReferences } from "@/components/content/ContactTipReferences";
import { FaqSection } from "@/components/content/FaqSection";
import { ProductGrid } from "@/components/content/ProductGrid";
import { RfqCta } from "@/components/content/RfqCta";
import { StructuredData } from "@/components/content/StructuredData";
import { getSystemPreview } from "@/lib/content/product-previews";
import { ProductSystemCard } from "@/components/home/ProductSystemCard";
import { ProductFinderForm } from "@/components/products/ProductFinderForm";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homepageProductSystems } from "@/content/homepage";
import { getAllProductCategories } from "@/lib/content/categories";
import { breadcrumbJsonLd, collectionPageJsonLd, faqJsonLd } from "@/lib/content/jsonld";
import { getProductFitCheck } from "@/lib/content/product-fit-check";
import {
  getProductImageDisclosureLabel,
  getProductImageEvidenceState,
} from "@/lib/content/product-image-evidence";
import { getDisplayEligibleProductImageAssets } from "@/lib/content/product-images";
import { getContactTipReference } from "@/lib/content/product-presentation";
import {
  getProductCatalogPage,
  hasProductCatalogParameters,
  isTigSwitchQuery,
  type ProductCatalogSearchParams,
} from "@/lib/content/product-search";
import { getAllProducts } from "@/lib/content/products";
import { buildMetadata } from "@/lib/content/seo";
import { buildEmailHref, buildWhatsAppHref, siteConfig } from "@/lib/content/site";

type ProductsPageProps = {
  searchParams: Promise<ProductCatalogSearchParams>;
};

const productListMessage =
  "Hello ArcFort Weld, I would like to send a welding and cutting product list for quotation.\n\nProduct categories:\nQuantity by item:\nDestination country:\nDrawing, model or sample references:\nPackaging requirements:";

const productListEmailHref = buildEmailHref({
  subject: "Welding and cutting product list inquiry",
  message: productListMessage,
});

const productListWhatsAppHref = buildWhatsAppHref({ message: productListMessage });

const procurementSteps = [
  {
    step: "01",
    title: "Identify the product",
    description:
      "Use the product name, SKU, torch or machine model, and an existing part reference where available.",
  },
  {
    step: "02",
    title: "Confirm the technical fit",
    description:
      "Share dimensions, thread, material, drawings, sample photos or an approved reference part.",
  },
  {
    step: "03",
    title: "Define the order",
    description:
      "Add quantity by item, packaging or OEM requirements, destination country and delivery target.",
  },
] as const;

const buyerServiceLinks = [
  { href: "/products/welding-machines", label: "Welding Machines" },
  {
    href: "/guides/welding-machine-sourcing-checklist",
    label: "Machine Sourcing Checklist",
  },
  { href: "/oem-service", label: "OEM / ODM" },
  { href: "/quality-control", label: "Quality Control" },
  { href: "/shipping-payment", label: "Shipping & Payment" },
  { href: "/downloads", label: "Catalogs & RFQ Tools" },
] as const;

const productCenterFaq = [
  {
    question: "What product reference should I provide for a welding or cutting inquiry?",
    answer:
      "Provide the product or component name, ArcFort SKU when available, torch or machine model, and any existing part number. A clear photo, drawing or reference part helps the team review items that use different market terminology.",
  },
  {
    question: "Can I request several product categories in one RFQ?",
    answer:
      "Yes. Distributors and importers can send mixed product lists covering MIG/MAG torch parts, TIG torch parts, plasma cutting consumables, welding consumables, machines and accessories. Include quantity by item and the destination country.",
  },
  {
    question: "How does ArcFort Weld confirm product compatibility?",
    answer:
      "Compatibility is reviewed from the torch or machine model, existing part number, drawing, approved sample or clear product photos. Similar product names do not by themselves confirm fit.",
  },
  {
    question: "Are OEM packaging and small trial orders available?",
    answer:
      "Small trial orders are accepted for selected standard products. Logo, private label and customized packaging can be discussed after the product list, artwork, quantities and packing requirements are confirmed.",
  },
] as const;

const productCenterMetadata = {
  title: "Welding & Cutting Product Catalog",
  description:
    "Source MIG/MAG and TIG torch parts, plasma cutter consumables, welding machines and accessories. Search ArcFort Weld products or send a mixed B2B RFQ.",
  path: "/products",
  keywords: [
    "welding products",
    "MIG/MAG torch parts",
    "TIG torch parts",
    "plasma cutting consumables",
  ],
} as const;

function buildCatalogHref({
  query,
  categorySlug,
  page,
}: {
  query: string;
  categorySlug: string;
  page: number;
}) {
  const params = new URLSearchParams();

  if (query) params.set("q", query);
  if (categorySlug) params.set("category", categorySlug);
  if (page > 1) params.set("page", String(page));

  const queryString = params.toString();
  return `${queryString ? `/products?${queryString}` : "/products"}#product-catalog`;
}

function getPaginationPages(currentPage: number, totalPages: number) {
  const pages = new Set([1, totalPages]);

  for (let page = currentPage - 2; page <= currentPage + 2; page += 1) {
    if (page >= 1 && page <= totalPages) pages.add(page);
  }

  return [...pages].sort((left, right) => left - right);
}

export async function generateMetadata({ searchParams }: ProductsPageProps) {
  const resolvedSearchParams = await searchParams;

  return buildMetadata({
    ...productCenterMetadata,
    noIndex: hasProductCatalogParameters(resolvedSearchParams),
  });
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const resolvedSearchParams = await searchParams;
  const categories = getAllProductCategories();
  const categoryMap = new Map(categories.map((category) => [category.slug, category]));
  const products = getAllProducts();
  const productsByCategory = new Map(
    categories.map((category) => [
      category.slug,
      products.filter((product) => product.categorySlug === category.slug),
    ]),
  );
  const catalog = getProductCatalogPage({
    products,
    categories,
    searchParams: resolvedSearchParams,
  });
  const paginationPages = getPaginationPages(catalog.currentPage, catalog.totalPages);
  const hasCatalogParameters = hasProductCatalogParameters(resolvedSearchParams);
  const match = catalog.query && catalog.totalMatches === 1 ? catalog.items[0]?.product : undefined;
  const tip = !hasCatalogParameters
    ? products.find((product) => product.sku === "AF-MIG-CT-0005")
    : match && getContactTipReference(match)
      ? match
      : undefined;
  const tipImage =
    tip && getDisplayEligibleProductImageAssets(tip).find((asset) => asset.role === "main");
  const tipCheck = tip && getProductFitCheck(tip.sku);
  const tigSwitch = isTigSwitchQuery(catalog.query);
  const catalogHint =
    catalog.searchHint === "measurement" || catalog.searchHint === "language"
      ? catalog.searchHint
      : tigSwitch
        ? "tig_switch"
        : "other";

  return (
    <>
      {hasCatalogParameters ? (
        <ProductCatalogTracker
          key={catalog.query}
          catalogHint={catalogHint}
          hasQuery={Boolean(catalog.query)}
          queryLength={catalog.query.length}
          categorySlug={catalog.categorySlug}
          resultCount={catalog.totalMatches}
          pageNumber={catalog.currentPage}
        />
      ) : null}
      <StructuredData
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ])}
      />
      <StructuredData
        data={collectionPageJsonLd({
          name: "ArcFort Weld Welding and Cutting Products",
          description:
            "MIG/MAG and TIG torch parts, plasma cutter consumables, welding machines, consumables and accessories for distributors, importers, repair workshops and OEM buyers.",
          path: "/products",
          image: siteConfig.defaultSeoImage,
          dateModified: siteConfig.productCenterLastModified,
          items: categories.map((category) => ({
            name: category.title,
            path: `/products/${category.slug}`,
          })),
        })}
      />
      <StructuredData data={faqJsonLd([...productCenterFaq])} />

      <div className="border-b border-arc-line bg-white py-3 sm:py-4">
        <Container>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products" }]} />
        </Container>
      </div>

      <section className="border-b border-arc-line bg-arc-frost lg:bg-gradient-to-r lg:from-white lg:to-arc-mist">
        <Container className="grid items-center gap-5 py-5 sm:py-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-12">
          <div
            className={
              tip ? "min-w-0" : "min-w-0 lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-3xl"
            }
          >
            <h1 className="text-balance font-display text-4xl font-black leading-tight text-arc-midnight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Welding &amp; cutting <span className="text-arc-blue">product catalog</span>
            </h1>
            <p className="mt-3 max-w-xl text-base leading-6 text-slate-700 sm:text-lg sm:leading-7">
              Find MIG/MAG and TIG torch parts, plasma consumables and welding equipment for
              distributor and OEM orders.
            </p>
            <section
              id="product-finder"
              aria-labelledby="product-finder-title"
              data-hide-sticky-contact-when-visible
              className="mt-4 scroll-mt-24 border-t border-arc-line pt-1 text-arc-midnight sm:mt-5"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-x-2">
                <h2
                  id="product-finder-title"
                  className="font-display text-base font-bold text-arc-midnight sm:text-lg"
                >
                  Product finder
                </h2>
                <a
                  href="#product-catalog"
                  className="inline-flex min-h-11 items-center text-sm font-bold text-arc-blue underline underline-offset-4 hover:text-arc-copper"
                >
                  View product catalog &rarr;
                </a>
              </div>
              <ProductFinderForm
                key={JSON.stringify([catalog.query, catalog.categorySlug])}
                categories={categories.map((category) => ({
                  slug: category.slug,
                  title: category.title,
                  count: productsByCategory.get(category.slug)?.length ?? 0,
                }))}
                categorySlug={catalog.categorySlug}
                hasParameters={hasCatalogParameters}
                productCount={products.length}
                query={catalog.query}
              />
            </section>
            <div className="mt-1 flex flex-wrap gap-x-5 text-sm font-bold text-arc-blue">
              <a
                href={productListEmailHref}
                className="inline-flex min-h-11 items-center hover:underline"
              >
                Email a product list
              </a>
              <a
                href={productListWhatsAppHref}
                className="inline-flex min-h-11 items-center hover:underline"
              >
                Send by WhatsApp
              </a>
            </div>
          </div>
          {tip ? (
            <section
              aria-labelledby="catalog-tip-title"
              data-nosnippet
              className="min-w-0 rounded-panel border border-arc-line bg-white"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-arc-line px-3 py-3 sm:px-6 sm:py-4">
                <h2
                  id="catalog-tip-title"
                  className="font-display text-lg font-bold text-arc-midnight sm:text-xl"
                >
                  {hasCatalogParameters ? tip.title : "Compare contact tips"}
                </h2>
                <span className="font-mono text-sm font-bold text-arc-blue">MIG / MAG</span>
              </div>
              {tipImage ? (
                <figure className="hidden border-b border-arc-line px-6 py-3 lg:block">
                  <div className="relative h-60">
                    <Image
                      src={tipImage.publicPath}
                      alt={tipImage.altText}
                      fill
                      sizes="(min-width: 1280px) 520px, (min-width: 1024px) 440px, 1px"
                      className="object-contain"
                    />
                  </div>
                  <figcaption className="text-sm text-slate-600">
                    {getProductImageDisclosureLabel(getProductImageEvidenceState(tipImage))}
                  </figcaption>
                </figure>
              ) : null}
              <div className="px-3 pb-2 pt-3 sm:px-6 sm:pt-5">
                <ContactTipReferences categorySlug={tip.categorySlug} />
                <Link
                  href={`/products/${tip.categorySlug}/${tip.slug}#${tipCheck ? "product-fit-check" : "product-specifications"}`}
                  className="inline-flex min-h-11 items-center text-sm font-bold text-arc-blue underline underline-offset-4 hover:text-arc-copper"
                >
                  {!hasCatalogParameters
                    ? `Compare an old 15AK contact tip (${tip.sku})`
                    : tipCheck
                      ? `Check fit for ${tip.sku}`
                      : `Review specifications for ${tip.sku}`}
                </Link>
              </div>
            </section>
          ) : null}
        </Container>
      </section>

      <Section
        id="product-categories"
        labelledBy="product-categories-title"
        className="scroll-mt-24 bg-white !py-6 sm:!py-8 lg:!py-10"
      >
        <Container>
          <h2
            id="product-categories-title"
            className="font-display text-2xl font-black text-arc-midnight lg:text-3xl"
          >
            Browse by process
          </h2>

          <div className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-3">
            {homepageProductSystems.map((system) => {
              const category = categoryMap.get(system.categorySlug);
              if (!category) return null;

              return (
                <ProductSystemCard
                  key={system.categorySlug}
                  href={`/products/${system.categorySlug}`}
                  title={system.systemName}
                  range={system.range}
                  preview={getSystemPreview(system.categorySlug)}
                  compact
                />
              );
            })}
          </div>
        </Container>
      </Section>

      <Section
        id="product-catalog"
        labelledBy="product-catalog-title"
        className="scroll-mt-24 border-y border-arc-line bg-arc-frost !py-6 lg:!py-10"
      >
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-x-4">
            <h2
              id="product-catalog-title"
              className="font-display text-2xl font-black text-arc-midnight lg:text-3xl"
            >
              Product catalog
            </h2>
            <a
              href="#product-finder"
              className="inline-flex min-h-11 items-center text-sm font-bold text-arc-blue underline underline-offset-4 hover:text-arc-copper"
            >
              Change Search
            </a>
          </div>
          <p className="max-w-3xl text-base leading-6 text-slate-700">
            Add products to your RFQ by SKU. Confirm fit with a model number, drawing, sample or
            photo.
          </p>

          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-arc-line pt-3 tabular-nums">
            <div>
              <p className="font-bold text-arc-midnight">
                {catalog.totalMatches === 0
                  ? "No matching products"
                  : `Showing ${catalog.startIndex}-${catalog.endIndex} of ${catalog.totalMatches} products`}
              </p>
              {catalog.query || catalog.selectedCategory ? (
                <p className="mt-1 text-sm text-slate-600 [overflow-wrap:anywhere]">
                  {catalog.query ? `Search: “${catalog.query}”` : "All product names"}
                  {catalog.selectedCategory
                    ? ` | Category: ${catalog.selectedCategory.title}`
                    : " | All categories"}
                </p>
              ) : null}
            </div>
            <p className="text-sm font-semibold text-slate-600">
              Page {catalog.currentPage} of {catalog.totalPages}
            </p>
          </div>

          {catalog.items.length > 0 ? (
            <ProductGrid items={catalog.items} variant="catalogCompact" className="mt-4" />
          ) : (
            <div className="mt-8 border-l-4 border-arc-signal bg-arc-frost p-6 sm:p-8">
              <h3 className="font-display text-2xl font-black text-arc-midnight">
                Send the product reference for review
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                The item may use another market name or may not be published yet. Send the SKU,
                drawing, current part photo, model reference and quantity for quotation review.
              </p>
              {catalog.searchHint === "measurement" ? (
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                  For a single size, enter up to two decimal places followed by mm, without thousands
                  separators. For a range or tolerance, send the original requirement for review.
                </p>
              ) : catalog.searchHint === "language" ? (
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                  Try the English part name or the full ArcFort code. You can keep the original
                  wording in your RFQ.
                </p>
              ) : null}
              {tigSwitch ? (
                <div className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
                  <p>
                    For a TIG switch, include the torch model, mounting position and a clear photo
                    of the connector face. Leave unknown wiring details blank.
                  </p>
                  <div className="flex flex-wrap gap-x-5">
                    <Link
                      href="/guides/tig-torch-switch-replacement-compatibility"
                      className="inline-flex min-h-11 items-center font-bold text-arc-blue underline underline-offset-4 hover:text-arc-copper"
                    >
                      Identify a TIG torch switch
                    </Link>
                    <a
                      href="/downloads/arcfort-tig-torch-switch-identification.csv"
                      download
                      className="inline-flex min-h-11 items-center font-bold text-arc-blue underline underline-offset-4 hover:text-arc-copper"
                    >
                      Download switch checklist (CSV)
                    </a>
                  </div>
                </div>
              ) : null}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <ButtonLink
                  href={`/rfq?product=${encodeURIComponent(
                    catalog.query || catalog.selectedCategory?.title || "Product reference",
                  )}&from=catalog-search`}
                  className="w-full sm:w-auto"
                >
                  Send Product RFQ
                </ButtonLink>
                <ButtonLink
                  href="/products#product-catalog"
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  View All Products
                </ButtonLink>
              </div>
            </div>
          )}

          {catalog.totalPages > 1 ? (
            <nav
              aria-label="Product catalog pagination"
              className="mt-10 flex flex-wrap items-center justify-center gap-2"
            >
              {catalog.currentPage > 1 ? (
                <Link
                  href={buildCatalogHref({
                    query: catalog.query,
                    categorySlug: catalog.categorySlug,
                    page: catalog.currentPage - 1,
                  })}
                  rel="prev"
                  className="button-base button-secondary min-h-11 px-4"
                >
                  Previous
                </Link>
              ) : null}

              {paginationPages.map((page, index) => [
                index > 0 && page - paginationPages[index - 1] > 1 ? (
                  <span
                    key={`gap-${page}`}
                    className="flex h-11 w-8 items-center justify-center text-slate-400"
                  >
                    ...
                  </span>
                ) : null,
                <Link
                  key={page}
                  href={buildCatalogHref({
                    query: catalog.query,
                    categorySlug: catalog.categorySlug,
                    page,
                  })}
                  aria-current={page === catalog.currentPage ? "page" : undefined}
                  aria-label={`Product page ${page}`}
                  className={
                    page === catalog.currentPage
                      ? "flex h-11 w-11 items-center justify-center bg-arc-midnight text-sm font-black text-white"
                      : "flex h-11 w-11 items-center justify-center border border-arc-line text-sm font-bold text-slate-700 hover:border-arc-blue hover:text-arc-blue"
                  }
                >
                  {page}
                </Link>,
              ])}

              {catalog.currentPage < catalog.totalPages ? (
                <Link
                  href={buildCatalogHref({
                    query: catalog.query,
                    categorySlug: catalog.categorySlug,
                    page: catalog.currentPage + 1,
                  })}
                  rel="next"
                  className="button-base button-secondary min-h-11 px-4"
                >
                  Next
                </Link>
              ) : null}
            </nav>
          ) : null}
        </Container>
      </Section>

      <Section labelledBy="rfq-preparation-title" className="border-b border-arc-line bg-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <SectionHeading
              id="rfq-preparation-title"
              eyebrow="RFQ Preparation"
              title="Provide enough detail for a useful quotation."
              description="Small fit differences matter in torch and cutting consumables. These three checks reduce avoidable product mismatches."
            />
            <ol className="border-t-2 border-arc-midnight">
              {procurementSteps.map((item) => (
                <li
                  key={item.step}
                  className="grid gap-3 border-b border-arc-line py-5 sm:grid-cols-[3rem_12rem_1fr] sm:items-start"
                >
                  <span className="font-display text-xl font-black text-arc-blue">{item.step}</span>
                  <h3 className="font-display text-lg font-black text-arc-midnight">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-6 text-slate-600">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
          <nav
            aria-label="Product sourcing support"
            className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-arc-line pt-6"
          >
            {buyerServiceLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-bold text-arc-blue hover:text-arc-copper"
              >
                {item.label} <span aria-hidden="true">&rarr;</span>
              </Link>
            ))}
          </nav>
        </Container>
      </Section>

      <Section labelledBy="product-faq-title" className="bg-white">
        <Container className="max-w-5xl">
          <FaqSection items={[...productCenterFaq]} title="Product Sourcing FAQ" />
        </Container>
      </Section>

      <Section className="bg-arc-frost">
        <Container>
          <RfqCta />
        </Container>
      </Section>
    </>
  );
}
