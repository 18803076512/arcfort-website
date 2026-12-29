import type { AnalyticsEventParams } from "./analytics-events";

const downloadAssets: Record<string, { eventName: string; assetKey: string }> = {
  "/downloads/arcfort-distributor-rfq-workbook.xlsx": {
    eventName: "buyer_tool_download_click",
    assetKey: "distributor_rfq_workbook",
  },
  "/downloads/arcfort-distributor-sourcing-guide.pdf": {
    eventName: "buyer_tool_download_click",
    assetKey: "distributor_sourcing_guide",
  },
  "/downloads/renqiu-ailesen-welding-catalog.pdf": {
    eventName: "catalog_download_click",
    assetKey: "welding_catalog",
  },
  "/downloads/arcfort-public-product-list.csv": {
    eventName: "buyer_tool_download_click",
    assetKey: "public_product_list",
  },
  "/downloads/arcfort-rfq-template.csv": {
    eventName: "buyer_tool_download_click",
    assetKey: "rfq_template",
  },
  "/downloads/arcfort-oem-project-brief.xlsx": {
    eventName: "buyer_tool_download_click",
    assetKey: "oem_project_brief",
  },
  "/downloads/arcfort-tig-torch-switch-identification.csv": {
    eventName: "buyer_tool_download_click",
    assetKey: "tig_torch_switch_identification",
  },
  "/downloads/arcfort-plasma-consumables-rfq.xlsx": {
    eventName: "buyer_tool_download_click",
    assetKey: "plasma_consumables_rfq_workbook",
  },
  "/downloads/arcfort-welding-machine-rfq.xlsx": {
    eventName: "buyer_tool_download_click",
    assetKey: "welding_machine_rfq_workbook",
  },
};

const builderDestinations: Record<string, string> = {
  "/distributor-supply#distributor-rfq-builder": "distributor",
  "/oem-service#oem-rfq-builder": "oem",
  "/products/mig-mag-torch-parts#category-rfq-builder": "mig",
  "/products/tig-torch-parts#category-rfq-builder": "tig",
  "/products/plasma-cutting-consumables#category-rfq-builder": "plasma",
  "/products/welding-machines#category-rfq-builder": "machine_category",
  "/guides/welding-machine-sourcing-checklist#machine-guide-rfq-builder": "machine_guide",
};

const embeddedRfqDestinations: Record<string, string> = {
  "/distributor-supply#distributor-rfq": "embedded_distributor_rfq",
  "/distributor-supply#distributor-rfq-form": "embedded_distributor_rfq",
  "/contact#contact-inquiry-form": "embedded_contact_rfq",
};

const whatsappHosts = new Set([
  "wa.me",
  "whatsapp.com",
  "www.whatsapp.com",
  "api.whatsapp.com",
  "web.whatsapp.com",
]);

type TrackedLinkEvent = {
  eventName: string;
  params: AnalyticsEventParams;
};

// Catalog links use one normalized line, even when a buyer pastes a list.
// Keep measurement independent of how the form handles a saved list or edited draft.
export function getCatalogAnalyticsPath(fromCatalogSearch: boolean, product: string) {
  return fromCatalogSearch && product.trim() && !/[\r\n\u2028\u2029]/.test(product)
    ? "no_match"
    : undefined;
}

// Match the resolved target, but keep the href, query, fragment and buyer text out of the event.
export function getTrackedLinkEvent(
  href: string,
  page: Pick<Location, "href" | "origin">,
): TrackedLinkEvent | null {
  let url: URL;
  try {
    url = new URL(href, page.href);
  } catch {
    return null;
  }

  if (url.username || url.password) return null;

  if (url.protocol === "mailto:") {
    return {
      eventName: "contact_email_click",
      params: { contact_method: "email" },
    };
  }

  if (
    (url.protocol === "https:" && whatsappHosts.has(url.host)) ||
    (url.protocol === "whatsapp:" && url.host === "send")
  ) {
    return {
      eventName: "contact_whatsapp_click",
      params: { contact_method: "whatsapp" },
    };
  }

  if (url.origin !== page.origin) return null;

  const target = url.pathname + url.hash;
  const builder = builderDestinations[target];
  if (builder) {
    return {
      eventName: "rfq_builder_link_click",
      params: { destination: builder },
    };
  }

  const embedded = embeddedRfqDestinations[target];
  // Updating the selected items or jumping within /rfq is not a new visit to the form.
  if (embedded || (url.pathname === "/rfq" && !/^(?:[?#]|$)/.test(href.trim()))) {
    const sources = url.searchParams.getAll("from");
    const products = url.searchParams.getAll("product");
    const catalogPath = getCatalogAnalyticsPath(
      url.pathname === "/rfq" && sources.length === 1 && sources[0] === "catalog-search",
      products.length === 1 ? products[0] : "",
    );
    return {
      eventName: "rfq_link_click",
      params: {
        destination: embedded ?? "rfq_page",
        ...(catalogPath ? { catalog_path: catalogPath } : {}),
      },
    };
  }

  const download = downloadAssets[url.pathname];
  if (download) {
    return {
      eventName: download.eventName,
      params: {
        asset_key: download.assetKey,
        file_type: url.pathname.split(".").at(-1) ?? "file",
      },
    };
  }

  return null;
}
