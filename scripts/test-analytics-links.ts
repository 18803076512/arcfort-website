import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { getCatalogAnalyticsPath, getTrackedLinkEvent } from "../lib/analytics-links.ts";

const home = new URL("https://www.arcfortweld.com/");
const builders = [
  ["/distributor-supply", "#distributor-rfq-builder", "distributor"],
  ["/oem-service", "#oem-rfq-builder", "oem"],
  ["/products/mig-mag-torch-parts", "#category-rfq-builder", "mig"],
  ["/products/tig-torch-parts", "#category-rfq-builder", "tig"],
  ["/products/plasma-cutting-consumables", "#category-rfq-builder", "plasma"],
  ["/products/welding-machines", "#category-rfq-builder", "machine_category"],
  ["/guides/welding-machine-sourcing-checklist", "#machine-guide-rfq-builder", "machine_guide"],
];

for (const [path, hash, destination] of builders) {
  const page = new URL(path + "?product=private#intro", home);
  const expected = { eventName: "rfq_builder_link_click", params: { destination } };
  assert.deepEqual(getTrackedLinkEvent(hash, page), expected);
  assert.deepEqual(getTrackedLinkEvent(path + hash, home), expected);
  assert.deepEqual(
    getTrackedLinkEvent(home.origin + path + "?utm_source=whatsapp" + hash, home),
    expected,
  );
  assert.equal(getTrackedLinkEvent(hash, home), null);
  assert.equal(getTrackedLinkEvent(hash + "-extra", page), null);
  assert.equal(getTrackedLinkEvent("https://example.org" + path + hash, home), null);
}

for (const [path, hash, destination] of [
  ["/distributor-supply", "#distributor-rfq", "embedded_distributor_rfq"],
  ["/distributor-supply", "#distributor-rfq-form", "embedded_distributor_rfq"],
  ["/contact", "#contact-inquiry-form", "embedded_contact_rfq"],
]) {
  const expected = { eventName: "rfq_link_click", params: { destination } };
  assert.deepEqual(getTrackedLinkEvent(hash, new URL(path, home)), expected);
  assert.deepEqual(getTrackedLinkEvent(path + hash, home), expected);
  assert.equal(getTrackedLinkEvent(hash, home), null);
}

const assets: Record<string, string> = {
  "arcfort-distributor-rfq-workbook.xlsx": "distributor_rfq_workbook",
  "arcfort-distributor-sourcing-guide.pdf": "distributor_sourcing_guide",
  "arcfort-oem-project-brief.xlsx": "oem_project_brief",
  "arcfort-plasma-consumables-rfq.xlsx": "plasma_consumables_rfq_workbook",
  "arcfort-public-product-list.csv": "public_product_list",
  "arcfort-rfq-template.csv": "rfq_template",
  "arcfort-tig-torch-switch-identification.csv": "tig_torch_switch_identification",
  "arcfort-welding-machine-rfq.xlsx": "welding_machine_rfq_workbook",
  "renqiu-ailesen-welding-catalog.pdf": "welding_catalog",
};

assert.deepEqual(
  readdirSync(new URL("../public/downloads/", import.meta.url)).sort(),
  Object.keys(assets).sort(),
  "Review measurement coverage when public downloads change.",
);
for (const [file, asset] of Object.entries(assets)) {
  const href = "/downloads/" + file + "?source=wa.me#private";
  assert.deepEqual(getTrackedLinkEvent(href, home), {
    eventName: asset === "welding_catalog" ? "catalog_download_click" : "buyer_tool_download_click",
    params: { asset_key: asset, file_type: file.split(".").at(-1) },
  });
  assert.equal(getTrackedLinkEvent("https://example.org" + href, home), null);
}

const catalog = new URL("/products?q=private", home);
const noMatchLink = "/rfq?product=private%20term%20%26%20other&from=catalog-search";
assert.deepEqual(getTrackedLinkEvent(noMatchLink, catalog), {
  eventName: "rfq_link_click",
  params: { destination: "rfq_page", catalog_path: "no_match" },
});
assert.equal(getTrackedLinkEvent("https://example.org" + noMatchLink, catalog), null);
assert.equal(getTrackedLinkEvent(noMatchLink.slice(4), new URL("/rfq", home)), null);
assert.equal(getCatalogAnalyticsPath(true, "TIG switch"), "no_match");
assert.equal(getCatalogAnalyticsPath(false, "TIG switch"), undefined);
assert.equal(getCatalogAnalyticsPath(true, "  "), undefined);
for (const separator of ["\n", "\r", "\r\n", "\u2028", "\u2029"]) {
  const product = "part A" + separator + "part B";
  const query = new URLSearchParams({ product, from: "catalog-search" });
  assert.equal(getCatalogAnalyticsPath(true, product), undefined);
  assert.deepEqual(getTrackedLinkEvent("/rfq?" + query, catalog), {
    eventName: "rfq_link_click",
    params: { destination: "rfq_page" },
  });
}

for (const href of [
  "/rfq",
  "/rfq#selected-products",
  "/rfq?product=whatsapp",
  "/rfq?product=wa.me",
  "/rfq?from=catalog-search",
  "/rfq?from=catalog-search&product=%20",
  "/rfq?from=other&product=private",
  "/rfq?product=Product%3A%20item%0ASKU%3A%20AF-MIG-CT-0004&from=catalog-search",
  noMatchLink + "&from=catalog-search",
  noMatchLink + "&product=other",
]) {
  assert.deepEqual(getTrackedLinkEvent(href, home), {
    eventName: "rfq_link_click",
    params: { destination: "rfq_page" },
  });
}
for (const href of ["#selected-products", "#rfq-form-title", "?product=whatsapp", ""]) {
  assert.equal(getTrackedLinkEvent(href, new URL("/rfq", home)), null);
}

assert.deepEqual(getTrackedLinkEvent("mailto:buyer@example.org?subject=whatsapp", home), {
  eventName: "contact_email_click",
  params: { contact_method: "email" },
});
for (const href of [
  "https://wa.me/123?text=private",
  "https://api.whatsapp.com/send?phone=123",
  "https://web.whatsapp.com/send?text=private",
  "whatsapp://send?phone=123&text=private",
]) {
  assert.deepEqual(getTrackedLinkEvent(href, home), {
    eventName: "contact_whatsapp_click",
    params: { contact_method: "whatsapp" },
  });
}
for (const href of [
  "/products?search=whatsapp",
  "/downloads/wa.me.csv",
  "https://wa.me.example.org/",
  "https://example.org/whatsapp",
  "https://wa.me@example.org/",
  "https://example.org@wa.me/",
  "https://wa.me:8080/",
  "http://wa.me/",
  "whatsapp://unsupported/",
  "https://example.org/rfq",
  "https://[invalid",
]) {
  assert.equal(getTrackedLinkEvent(href, home), null, href);
}

console.log("Verified RFQ builder links, direct forms, downloads and contact attribution.");
