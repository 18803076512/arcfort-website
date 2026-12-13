import { statSync } from "node:fs";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { BuyerPathList } from "@/components/content/BuyerPathList";
import { DownloadCard } from "@/components/content/DownloadCard";
import { FaqSection } from "@/components/content/FaqSection";
import { PageSectionNav } from "@/components/content/PageSectionNav";
import { RfqCta } from "@/components/content/RfqCta";
import { StructuredData } from "@/components/content/StructuredData";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { breadcrumbJsonLd, collectionPageJsonLd, faqJsonLd } from "@/lib/content/jsonld";
import { buildMetadata } from "@/lib/content/seo";
import { siteConfig } from "@/lib/content/site";

const documentTypes = [
  {
    title: "Product Catalog Request",
    description:
      "Send the product category, target market and item list so suitable catalog references can be reviewed for the quotation.",
  },
  {
    title: "Product Data Sheet Request",
    description:
      "Send the product model, reference part, drawing or sample evidence when exact technical data is required.",
  },
  {
    title: "OEM Packaging Information",
    description:
      "Provide the product list, quantity, logo, label and carton requirements for private-label review.",
  },
  {
    title: "Custom RFQ Product List",
    description:
      "Upload an Excel, CSV, PDF or Word product list when the public worksheets do not match the project.",
  },
] as const;

const catalogFiles = [
  {
    title: "Renqiu Ailesen Welding Catalog",
    type: "PDF",
    href: "/downloads/renqiu-ailesen-welding-catalog.pdf",
    description:
      "Review MIG/MAG, TIG, MMA, plasma cutting and welding accessory product references from the company catalog.",
    note: "Final quotation details are confirmed by model, sample, drawing, quantity and destination.",
  },
  {
    title: "ArcFort Weld Distributor Sourcing Guide",
    type: "PDF",
    href: "/downloads/arcfort-distributor-sourcing-guide.pdf",
    description:
      "Review ArcFort Weld product families, sourcing workflow, confirmed trade terms and distributor RFQ preparation.",
    note: "Use the checklist to prepare references, quantities, drawings, packaging and destination details.",
  },
] as const;

const rfqFiles = [
  {
    title: "RFQ Product List Worksheet",
    type: "CSV",
    href: "/downloads/arcfort-rfq-template.csv",
    description:
      "Organize product name, reference part, quantity, material, packaging and destination details.",
    note: "Complete the worksheet and upload it through the RFQ form for structured review.",
  },
  {
    title: "Public Product List",
    type: "CSV",
    href: "/downloads/arcfort-public-product-list.csv",
    description:
      "Download the current ArcFort Weld list with SKU, category, product URL and RFQ preparation notes.",
    note: "Use this file to shortlist products before adding quantity, model and packaging details.",
  },
  {
    title: "Distributor Mixed-Product RFQ Workbook",
    type: "XLSX",
    href: "/downloads/arcfort-distributor-rfq-workbook.xlsx",
    description:
      "Prepare buyer profile, mixed SKU lines, trial and repeat quantities, packing requirements, evidence references and supplier-review status.",
    note: "Use one row per product or variant and leave unverified technical details for written confirmation.",
  },
  {
    title: "TIG Torch Switch Identification Worksheet",
    type: "CSV",
    href: "/downloads/arcfort-tig-torch-switch-identification.csv",
    description:
      "Organize TIG torch, handle switch, control lead, connector and welding machine evidence before requesting a compatible replacement.",
    note: "Complete only documented fields and attach clear photos of the handle and both cable ends.",
  },
  {
    title: "Welding Machine RFQ Workbook",
    type: "XLSX",
    href: "/downloads/arcfort-welding-machine-rfq.xlsx",
    description:
      "Record welding process, destination electrical input, documented machine requirements, accessories, market documents and approval checkpoints.",
    note: "Separate buyer requirements from supplier-confirmed data and include supporting nameplate or specification references.",
  },
  {
    title: "Plasma Consumables RFQ Workbook",
    type: "XLSX",
    href: "/downloads/arcfort-plasma-consumables-rfq.xlsx",
    description:
      "Record plasma torch models, consumable stack line items, quantities, evidence files, compatibility review and packing requirements.",
    note: "Use one row per electrode, nozzle, swirl ring, retaining cap, shield, spacer or kit.",
  },
  {
    title: "OEM Welding Project Brief",
    type: "XLSX",
    href: "/downloads/arcfort-oem-project-brief.xlsx",
    description:
      "Define product lines, buyer references, logo, labels, private packaging, evidence files and commercial requirements.",
    note: "Complete one row for each product or variant and attach the available drawing or product photo.",
  },
] as const;

const fileGroups = [
  { id: "catalogs", title: "Catalogs & guides", files: catalogFiles },
  { id: "rfq-files", title: "RFQ files & product list", files: rfqFiles },
] as const;

function downloadSize(href: string) {
  const { size } = statSync(`public${href}`);
  if (size < 1000) return `${size} B`;
  if (size < 1_000_000) return `${Math.round(size / 1000)} KB`;
  return `${(size / 1_000_000).toFixed(1)} MB`;
}

// Anchor jumps and keyboard focus both need room for the sticky navigation and contact bar.
const sectionOffset =
  "scroll-mt-[calc(var(--header-height)+3.5rem)] [&_:is(a,summary)]:scroll-mt-36 [&_:is(a,summary)]:scroll-mb-[calc(5rem+env(safe-area-inset-bottom))] md:[&_:is(a,summary)]:scroll-mb-2";

const sectionLinks = [
  { href: "#catalogs", label: "Catalogs" },
  { href: "#rfq-files", label: "RFQ files" },
  { href: "#document-requests", label: "Requests" },
  { href: "#download-faq", label: "FAQ" },
] as const;

const buyerShortcuts = [
  {
    href: "/products",
    title: "Browse Product Systems",
    description: "Review categories and published product records before building a shortlist.",
  },
  {
    href: "/rfq",
    title: "Upload a Completed File",
    description: "Send a workbook, product list, drawing or product photo through the RFQ form.",
  },
  {
    href: "/oem-service",
    title: "Prepare an OEM Project",
    description: "Define the base product, artwork, packaging and approval basis.",
  },
  {
    href: "/contact",
    title: "Contact Sales",
    description: "Use business email or WhatsApp when a file is too large for the website form.",
  },
] as const;

const faq = [
  {
    question: "Are public PDF catalogs available on the website?",
    answer:
      "Yes. Buyers can download the ArcFort Weld distributor sourcing guide and the Renqiu Ailesen welding catalog. Final product details are confirmed against the requested model, sample, drawing and quantity before quotation.",
  },
  {
    question: "Can ArcFort Weld provide exact product data sheets?",
    answer:
      "Exact data sheets require a confirmed product model, drawing, sample or reference part. Unverified specifications are not issued as final product data.",
  },
  {
    question: "What file types can buyers send for RFQ?",
    answer:
      "The RFQ form accepts PDF, Excel, CSV, Word, JPG and PNG files. Large files can also be sent by email or WhatsApp after initial contact.",
  },
  {
    question: "Which worksheet should a distributor use?",
    answer:
      "Use the Distributor Mixed-Product RFQ Workbook for multi-category product lists. Use a product-specific workbook when a machine, plasma consumable set or OEM project needs more focused fields.",
  },
] as const;

export const metadata = buildMetadata({
  title: "Download Center for Welding Product Buyers",
  description:
    "Download ArcFort Weld catalogs, product lists and RFQ workbooks for distributors, welding machines, plasma consumables and OEM sourcing.",
  path: "/downloads",
  keywords: [
    "welding product catalog",
    "distributor welding product RFQ workbook",
    "plasma consumables RFQ workbook",
    "welding machine RFQ workbook",
    "welding RFQ product list",
    "OEM welding project brief",
  ],
});

export default function DownloadsPage() {
  const requestLinks = documentTypes.map((item) => ({
    href: `/rfq?product=${encodeURIComponent(
      `${item.title}\nRequested product category / model:\nDocument purpose:\nQuantity and destination:\nReference, drawing or sample available:`,
    )}`,
    title: item.title,
    description: item.description,
  }));

  return (
    <>
      <StructuredData
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Downloads", path: "/downloads" },
          ]),
          collectionPageJsonLd({
            name: "ArcFort Weld Download Center",
            description:
              "Catalog, product list, RFQ worksheet and OEM project brief downloads for welding and cutting product sourcing.",
            path: "/downloads",
            dateModified: siteConfig.downloadsLastModified,
            items: [...catalogFiles, ...rfqFiles].map((file) => ({
              name: file.title,
              path: file.href,
            })),
          }),
          faqJsonLd([...faq]),
        ]}
      />

      <section className="bg-arc-midnight text-white">
        <Container className="pb-5 pt-3 sm:pb-9 sm:pt-5 lg:pb-12">
          <Breadcrumbs inverse items={[{ label: "Home", href: "/" }, { label: "Downloads" }]} />
          <div className="mt-2 grid gap-2 sm:mt-3 sm:gap-6 lg:mt-6 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-12">
            <h1 className="text-balance font-display text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Welding catalogs and RFQ files
            </h1>
            <p className="text-sm leading-6 text-slate-200 sm:text-base lg:border-l-2 lg:border-sky-400 lg:pl-6">
              Use these references to shortlist products. Confirm dimensions, materials, fit and
              compliance against your model, drawing or sample.
            </p>
          </div>
        </Container>
      </section>

      <PageSectionNav ariaLabel="Download center sections" items={sectionLinks} compact />

      {fileGroups.map(({ id, title, files }) => (
        <Section
          key={id}
          id={id}
          labelledBy={`${id}-title`}
          className={`${sectionOffset} !py-3 sm:!py-8 lg:!py-10 ${id === "catalogs" ? "bg-white" : "bg-arc-frost"}`}
        >
          <Container className="grid items-start gap-2 sm:gap-3 lg:grid-cols-[1fr_2fr] lg:gap-10">
            <h2 id={`${id}-title`} className="font-display text-xl font-bold text-arc-midnight sm:text-3xl">
              {title}
            </h2>
            <div>
              {files.map((file) => (
                <DownloadCard key={file.href} {...file} fileSize={downloadSize(file.href)} />
              ))}
              {id === "rfq-files" ? (
                <ButtonLink href="/rfq" className="mt-5 w-full sm:w-auto">
                  Upload a Completed File
                </ButtonLink>
              ) : null}
            </div>
          </Container>
        </Section>
      ))}

      <Section id="document-requests" labelledBy="document-requests-title" className={`${sectionOffset} bg-white !pt-8 lg:!pt-12`}>
        <Container className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <SectionHeading
            id="document-requests-title"
            eyebrow="Product-Specific Documents"
            title="Request what the public library cannot confirm."
            description="Tell the sales team which product, market and quotation decision the document must support."
          />
          <BuyerPathList items={requestLinks} ariaLabel="Product document request options" />
        </Container>
      </Section>

      <Section className="bg-arc-midnight text-white">
        <Container className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <SectionHeading
            eyebrow="Next Buyer Step"
            title="Move from a working file to technical review."
            description="Shortlist the product family, prepare the available evidence and send one itemized inquiry."
            inverse
          />
          <BuyerPathList
            items={buyerShortcuts}
            inverse
            ariaLabel="Download center buyer shortcuts"
          />
        </Container>
      </Section>

      <Section id="download-faq" className={`${sectionOffset} bg-arc-frost !pt-8 lg:!pt-12`}>
        <Container className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <div>
            <FaqSection items={[...faq]} title="Download Center FAQ" />
          </div>
          <RfqCta
            title="Need a product-specific document?"
            description="Send the category, model, quantity, drawing or sample photo and explain which purchasing decision the document must support."
          />
        </Container>
      </Section>
    </>
  );
}
