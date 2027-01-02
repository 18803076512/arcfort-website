import { getProductImageHold } from "../lib/content/product-image-holds.ts";
import { buildInquiryEmailHtml, buildInquiryEmailText } from "../lib/rfq-email.ts";
import { createRfqReferenceFromSubmissionToken } from "../lib/rfq-idempotency.ts";
import { emptySourceAttribution } from "../lib/source-attribution.ts";
import { buildRfqAttachmentMetadata } from "../lib/rfq-attachments.ts";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import type { Browser, Page } from "./console/browser-runtime/node_modules/playwright/index.js";
import { assertNoRuntimeEnvFiles, assertPortAvailable } from "./console/browser-server.ts";
import { getProductBuyingProfile } from "../lib/content/product-buying-profiles.ts";
import {
  getPartInquiryLinks,
  getProductIdentificationRfqFields,
} from "../lib/content/product-identification-rfq.ts";
import { arcfortProducts, type ArcfortProductData } from "../lib/data/products.ts";

const { chromium } = createRequire(import.meta.url)(
  "./console/browser-runtime/node_modules/playwright",
) as typeof import("./console/browser-runtime/node_modules/playwright/index.js");
const origin = "http://127.0.0.1:3984";
const serverReference = "AF-RFQ-20261104-ABCDEF12";
const pageErrors: string[] = [];
let postCount = 0;
let browser: Browser | undefined;

assertNoRuntimeEnvFiles(process.cwd());
await assertPortAvailable(3984);
const env: NodeJS.ProcessEnv = {
  NODE_ENV: "production",
  CI: "true",
  NEXT_TELEMETRY_DISABLED: "1",
  CONSOLE_ENABLED: "false",
};
for (const [key, value] of Object.entries(process.env)) {
  if (/^(PATH|SYSTEMROOT|WINDIR|TEMP|TMP|TMPDIR|HOME|USERPROFILE|COMSPEC|PATHEXT)$/i.test(key)) {
    env[key] = value;
  }
}
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "3984"],
  { env, windowsHide: true, stdio: "ignore" },
);
let exited = false;
const closed = new Promise<void>((resolve) => {
  const finish = () => {
    exited = true;
    resolve();
  };
  server.once("error", finish);
  server.once("close", finish);
});

async function verifyDownloadFocus(page: Page) {
  // Following the actual tab order catches controls hidden behind either sticky bar.
  await page.emulateMedia({ reducedMotion: "reduce" });
  const rows = page.locator("#catalogs :is(summary,a), #rfq-files :is(summary,a)");
  const count = await rows.count();
  await page.locator('a[href="#download-faq"]').focus();
  for (const key of ["Tab", "Shift+Tab"]) {
    for (let i = 0; i < (key === "Tab" ? count : count - 1); i++) {
      await page.keyboard.press(key);
      const current = rows.nth(key === "Tab" ? i : count - 2 - i);
      assert.ok(
        await current.evaluate((item) => {
          const rect = item.getBoundingClientRect();
          const center = document.elementFromPoint(
            rect.x + rect.width / 2,
            rect.y + rect.height / 2,
          );
          return document.activeElement === item && item.contains(center);
        }),
        `Download control obscured or skipped on ${key} at step ${i + 1}`,
      );
    }
  }
}

async function verifyHomepagePartSearch(browser: Browser) {
  const sku = "AF-MIG-CT-0005";
  for (const width of [390, 1440]) {
    const context = await browser.newContext({
      viewport: { width, height: 844 },
      serviceWorkers: "block",
    });
    try {
      await context.route("**/*", (route) => {
        const request = route.request();
        return new URL(request.url()).origin === origin &&
          ["GET", "HEAD"].includes(request.method())
          ? route.continue()
          : route.abort();
      });
      const page = await context.newPage();
      await page.goto(origin);
      if (width === 390) {
        const firstCategory = page.locator("#product-systems article a").first();
        await page.locator("[data-sticky-contact-bar]").waitFor({ state: "hidden" });
        assert.ok(
          await firstCategory.evaluate(
            (link) => link.getBoundingClientRect().bottom <= innerHeight,
          ),
        );
      }
      const hero = page.locator('section[aria-labelledby="home-hero-title"]');
      for (const path of ["/distributor-supply", "/oem-service"]) {
        const entry = hero.locator(`a[href="${path}"]`);
        assert.ok(await entry.isVisible(), `Visible homepage sourcing link: ${path}`);
        assert.ok(
          await entry.evaluate((link) => {
            const rect = link.getBoundingClientRect();
            const center = document.elementFromPoint(
              rect.left + rect.width / 2,
              rect.top + rect.height / 2,
            );
            return rect.height >= 44 && rect.bottom <= innerHeight && link.contains(center);
          }),
          `Usable homepage sourcing link: ${path}`,
        );
      }
      const search = page.getByRole("searchbox", { name: "Search by model, part name or SKU" });
      await search.fill(sku);
      await search.press("Tab");
      assert.equal(await page.locator(":focus").innerText(), "Search");
      await page.keyboard.press("Enter");
      // The home search is a native GET. Let the browser finish its document
      // and fragment navigation before focusing a link in the new document.
      await page.waitForURL(`${origin}/products?q=${sku}#product-catalog`, {
        waitUntil: "networkidle",
      });
      // This catalog is rendered per request, outside the static snippet audit.
      assert.equal(await page.locator("[data-nosnippet]:not(div,section,span)").count(), 0);
      const choices = page.getByRole("navigation", {
        name: "Compare contact tip catalog references",
      });
      assert.equal(await choices.locator("a").count(), 3);
      const results = page.locator("#product-catalog");
      const productLink = results.locator('a[href$="/mig-contact-tip-m6-1-0mm"]').first();
      await productLink.focus();
      assert.ok(await productLink.evaluate((link) => link === document.activeElement));
      await page.keyboard.press("Enter");
      await page.waitForURL(`${origin}/products/mig-mag-torch-parts/mig-contact-tip-m6-1-0mm`);
      await page.getByRole("link", { name: "Fit Check", exact: true }).click();
      assert.match(
        await page.locator("#product-fit-check").innerText(),
        /Three checks before quoting/,
      );
      await page.getByRole("link", { name: "Request a Quote", exact: true }).first().click();
      assert.ok((await page.locator("#productRequirements").inputValue()).includes(sku));
      await page.goto(origin);
      await search.fill("unlisted-part-xyz");
      await search.press("Enter");
      await results.getByText("No matching products", { exact: true }).waitFor();
      await results.getByRole("link", { name: "View All Products" }).click();
      await results.getByText("Showing 1-", { exact: false }).first().waitFor();
      await page.goto(origin);
      await page
        .locator("main")
        .getByRole("link", { name: "Browse Categories", exact: true })
        .first()
        .click();
      await page.waitForURL(`${origin}/#product-systems`);
      await page.waitForFunction(() => {
        const title = document.querySelector("#product-systems-title")?.getBoundingClientRect();
        const header = document.querySelector("header")?.getBoundingClientRect();
        return title && header && title.top >= header.bottom && title.bottom < innerHeight;
      });
      const categories = page.locator('#product-systems a[href^="/products/"]');
      const paths = await categories.evaluateAll((links) =>
        links.map((link) => link.getAttribute("href")),
      );
      assert.equal(paths.length, 6);
      assert.equal(new Set(paths).size, 6);
      await page.locator('#product-systems a[href="/products/tig-torch-parts"]').click();
      await page.waitForURL("**/products/tig-torch-parts");
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));

      await page.goto(`${origin}/downloads`);
      const files = page.locator("main a[download]");
      const downloads = await files.evaluateAll((links) =>
        links.map((link) => link.getAttribute("href")),
      );
      assert.equal(downloads.length, 9);
      assert.equal(new Set(downloads).size, 9);
      assert.equal(downloads[0], "/downloads/renqiu-ailesen-welding-catalog.pdf");
      const worksheet = page.locator("#rfq-files a[download]").first();
      assert.equal(await worksheet.getAttribute("href"), "/downloads/arcfort-rfq-template.csv");
      assert.ok(
        await worksheet.evaluate((link) => {
          const box = link.getBoundingClientRect();
          return (
            box.bottom <= innerHeight &&
            link.contains(document.elementFromPoint(box.left + box.width / 2, box.bottom - 1))
          );
        }),
      );
      await verifyDownloadFocus(page);
      await page.locator('a[href="#rfq-files"]').click();
      await page.waitForURL(`${origin}/downloads#rfq-files`);
      await page.waitForFunction(() => {
        const top = document
          .querySelector('a[href="#rfq-files"]')
          ?.closest("nav")
          ?.getBoundingClientRect();
        const title = document.querySelector("#rfq-files-title")?.getBoundingClientRect();
        const form = document.querySelector("#rfq-files a[download]")?.getBoundingClientRect();
        return top && title && form && title.top >= top.bottom && form.bottom < innerHeight;
      });
      const details = page.locator("#rfq-files details").first();
      await details.locator("summary").press("Enter");
      assert.ok(await details.locator("p").last().isVisible());
      assert.equal(await page.locator('#document-requests a[href^="/rfq?product="]').count(), 4);
    } finally {
      await context.close();
    }
  }
}

async function verifyHolderSearch(page: Page) {
  const results = page.locator("#product-catalog");
  for (const [query, matchesHolder] of [
    ["MIG tip adaptors", true],
    ["15AK tip adaptor", true],
    ["MB15 tip adaptor", true],
    ["TIG tip adaptor", false],
    ["1.2mm tip adaptor", false],
    ["gas diffuser adaptor", false],
  ] as const) {
    await page.goto(origin + "/products");
    await page.locator("#product-finder-search").fill(query);
    await page.getByRole("button", { name: "Search Products", exact: true }).click();
    await results
      .getByText(matchesHolder ? "Showing 1-1 of 1 products" : "No matching products", {
        exact: true,
      })
      .waitFor();
    if (matchesHolder) await results.getByText("AF-MIG-TH-0007", { exact: true }).waitFor();
  }
}

const tipSkus = ["AF-MIG-CT-0004", "AF-MIG-CT-0005", "AF-MIG-CT-0006"];
const tips = arcfortProducts.filter(({ sku }) => tipSkus.includes(sku));

async function verifyContactTipCards(page: Page) {
  assert.equal(tips.length, tipSkus.length);
  await page.goto(`${origin}/products?q=导电嘴#product-catalog`);
  const catalog = page.locator("#product-catalog");
  assert.equal(await page.locator("#catalog-tip-title").count(), 0);
  for (const tip of tips) {
    const card = catalog.locator("article").filter({
      has: page.getByText(tip.sku, { exact: true }),
    });
    const sku = card.getByText(tip.sku, { exact: true });
    const title = card.getByRole("heading", { level: 3, name: tip.name, exact: true });
    assert.equal(await sku.count(), 1, tip.sku);
    assert.equal(await card.locator("h3").count(), 1, tip.sku);
    for (const identity of [title, sku]) {
      assert.ok(await identity.isVisible(), tip.sku);
      assert.ok(
        await identity.evaluate((element) => {
          const figure = element.closest("article")?.querySelector("figure");
          return (
            figure && element.getBoundingClientRect().bottom <= figure.getBoundingClientRect().top
          );
        }),
        `${tip.sku} title and SKU must precede the reference image`,
      );
    }
    assert.equal(
      await title.locator("a").getAttribute("href"),
      `/products/${tip.categorySlug}/${tip.slug}`,
    );
    assert.ok(await card.locator("figcaption").isVisible(), tip.sku);
    assert.equal(await card.locator("figcaption").innerText(), "Family reference image");
  }
}

async function verifyContactTipNavigation(page: Page, product: ArcfortProductData) {
  const comparison = page.getByRole("navigation", {
    name: "Compare contact tip catalog references",
  });
  assert.equal(await comparison.locator("a").count(), 2);
  for (const tip of tips) {
    const current = tip.sku === product.sku;
    const item = current
      ? comparison.locator('[aria-current="page"]')
      : comparison.getByRole("link", { name: tip.name, exact: true });
    assert.ok(await item.isVisible(), tip.sku);
    assert.equal(await item.innerText(), tip.name.replace(/^MIG Contact Tip /, ""));
    if (!current) {
      assert.equal(await item.getAttribute("href"), `/products/${tip.categorySlug}/${tip.slug}`);
    }
  }
  const sections = page.getByRole("navigation", { name: `${product.name} page sections` });
  assert.ok(
    await sections.evaluate((nav) => {
      const bounds = nav.getBoundingClientRect();
      const links = Array.from(nav.querySelectorAll("a"));
      if (nav.scrollWidth > nav.clientWidth || links.length < 5) return false;
      return links.every((link) => {
        const rect = link.getBoundingClientRect();
        return (
          rect.left >= bounds.left &&
          rect.right <= bounds.right &&
          rect.height >= 44 &&
          link.tabIndex >= 0 &&
          document.getElementById(link.hash.slice(1))
        );
      });
    }),
    `${product.sku} section links must fit without scrolling and reach existing targets`,
  );
}

async function verifyUnmatchedSearchDraft(page: Page, saved: ArcfortProductData) {
  const key = "arcfort-rfq-products-v1";
  const readList = () => page.evaluate((k) => localStorage.getItem(k), key);
  const before = await readList();
  assert.ok(before && before.includes(saved.sku) && before.includes("10 pcs"));
  const query = "TIG torch switch";
  await page.goto(`${origin}/products?q=${encodeURIComponent(query)}#product-catalog`);
  await page
    .locator("#product-catalog")
    .getByRole("link", { name: "Send Product RFQ", exact: true })
    .click();
  await page.waitForURL(
    (url) => url.pathname === "/rfq" && url.searchParams.get("product") === query,
  );
  assert.equal(new URL(page.url()).searchParams.get("from"), "catalog-search");
  const include = page.locator("#include-saved-products");
  const line = page.locator(`#line-quantity-${saved.categorySlug}-${saved.slug}`);
  const requirements = page.locator("#productRequirements");
  const quantity = page.locator("#quantity");
  const submit = page.getByRole("button", { name: "Submit RFQ", exact: true });
  const another = page.getByRole("button", { name: "Submit Another RFQ", exact: true });
  const payload = () => page.evaluate(() => (window as IntegrityWindow).__rfqIntegrity?.payload);
  const fillContact = async () => {
    await page.locator("#name").fill("Synthetic Buyer");
    await page.locator("#company").fill("Synthetic Distributor");
    await page.locator("#email").fill("buyer@example.com");
    await page.locator("#country").fill("Canada");
  };
  const succeed = async () => {
    await page.evaluate(() => {
      (window as IntegrityWindow).__rfqIntegrity?.resolve?.(Response.json({ ok: true }));
    });
    await another.click();
    await include.waitFor();
    assert.equal(await include.isChecked(), false);
    assert.equal(await requirements.inputValue(), query);
    assert.equal(await quantity.inputValue(), "");
  };

  await include.waitFor();
  assert.equal(await include.isChecked(), false);
  assert.equal(await line.count(), 0);
  assert.equal(await requirements.inputValue(), query);
  assert.equal(await quantity.inputValue(), "");
  assert.equal(await quantity.getAttribute("aria-required"), "true");
  assert.equal(await readList(), before);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));

  const recordFormEvents = () =>
    page.evaluate(() => {
      const events: unknown[] = [];
      Reflect.set(window, "__catalogFormEvents", events);
      Reflect.set(window, "gtag", (cmd: string, name: string, params: unknown) => {
        if (
          cmd === "event" &&
          /^(rfq_form_|rfq_submit_|rfq_validation_|generate_lead)/.test(name)
        ) {
          events.push({ name, params });
        }
      });
      localStorage.setItem("arcfort_analytics_consent", "granted");
    });
  const readFormEvents = () =>
    page.evaluate(() => {
      localStorage.removeItem("arcfort_analytics_consent");
      return Reflect.get(window, "__catalogFormEvents") as {
        name: string;
        params: Record<string, unknown>;
      }[];
    });
  await recordFormEvents();

  // A saved quantity applies only to its own line, even after the buyer opts in.
  await installIntegrityMock(page);
  await fillContact();
  await include.check();
  assert.equal(await line.inputValue(), "10 pcs");
  await requirements.fill("");
  assert.equal(await quantity.getAttribute("aria-required"), "false");
  await requirements.fill(query);
  assert.equal(await quantity.getAttribute("aria-required"), "true");
  for (const invalid of ["", "See selected product line quantities"]) {
    await quantity.fill(invalid);
    await submit.click();
    await page.locator("#quantity-error").waitFor();
    assert.equal(await page.evaluate(() => (window as IntegrityWindow).__rfqIntegrity?.count), 0);
  }

  await quantity.fill("20 pcs");
  await submit.click();
  await page.waitForFunction(() => (window as IntegrityWindow).__rfqIntegrity?.count === 1);
  const combined = await payload();
  assert.ok(combined?.token);
  assert.equal(combined.quantity, "20 pcs");
  assert.ok(combined.requirements.includes(saved.sku));
  assert.ok(combined.requirements.includes("Requested quantity: 10 pcs"));
  assert.ok(combined.requirements.endsWith(query));
  await page.evaluate(() => {
    (window as IntegrityWindow).__rfqIntegrity?.resolve?.(
      Response.json({ ok: false, message: "Synthetic delivery failure." }, { status: 502 }),
    );
  });
  await page.getByRole("alert").getByText("Synthetic delivery failure.").waitFor();
  assert.ok((await page.locator("#rfq-fallback-details").inputValue()).includes(saved.sku));
  assert.equal(await readList(), before);

  // Retrying with the saved part removed must produce a new, search-only request.
  await include.uncheck();
  assert.equal(await page.locator("#rfq-fallback-details").count(), 0);
  assert.equal(await requirements.inputValue(), query);
  assert.equal(await quantity.inputValue(), "20 pcs");
  await submit.click();
  await page.waitForFunction(() => (window as IntegrityWindow).__rfqIntegrity?.count === 2);
  const single = await payload();
  assert.ok(single?.token);
  assert.notEqual(single.token, combined.token);
  assert.equal(single.requirements, query);
  assert.equal(single.quantity, "20 pcs");
  await succeed();
  assert.equal(await readList(), before);

  // A successful combined attempt must reset consent and preserve a newer shortlist.
  await fillContact();
  await include.check();
  await quantity.fill("25 pcs");
  await submit.click();
  await page.waitForFunction(() => (window as IntegrityWindow).__rfqIntegrity?.count === 3);
  const newer = before.replace("10 pcs", "30 pcs");
  const other = await page.context().newPage();
  try {
    await other.goto(`${origin}/products`);
    await other.evaluate(({ key, newer }) => localStorage.setItem(key, newer), { key, newer });
  } finally {
    await other.close();
  }
  await succeed();
  assert.equal(await readList(), newer);
  await include.check();
  assert.equal(await line.inputValue(), "30 pcs");

  const events = await readFormEvents();
  const counts: Record<string, number> = {};
  for (const { name, params } of events) {
    assert.equal(params.catalog_path, "no_match");
    assert.equal(params.form_placement, "rfq_page");
    assert.doesNotMatch(
      JSON.stringify(params),
      /TIG torch switch|Synthetic Buyer|Synthetic Distributor|buyer@example|Canada|10 pcs|20 pcs|25 pcs|catalog-search/i,
    );
    counts[name] = (counts[name] ?? 0) + 1;
  }
  assert.deepEqual(counts, {
    rfq_form_start: 1,
    rfq_validation_error: 2,
    rfq_submit_start: 3,
    rfq_submit_error: 1,
    rfq_submit_success: 2,
    generate_lead: 2,
  });

  // A hand-built multiline link still carries the draft but lacks the catalog analytics label.
  const manual = new URLSearchParams({ product: "part A\r\npart B", from: "catalog-search" });
  await page.goto(origin + "/rfq?" + manual);
  await include.waitFor();
  assert.equal(await include.isChecked(), false);
  assert.equal(await requirements.inputValue(), "part A\npart B");
  await recordFormEvents();
  await quantity.focus();
  const manualEvents = await readFormEvents();
  assert.deepEqual(
    manualEvents.map((event) => event.name),
    ["rfq_form_start"],
  );
  assert.ok(!("catalog_path" in manualEvents[0].params));
  assert.doesNotMatch(JSON.stringify(manualEvents), /part A|part B|catalog-search/);
  assert.equal(await readList(), newer);
}

async function verifySavedTipWithDifferentDraft(page: Page, saved: ArcfortProductData) {
  const direct = tips.find((tip) => tip.sku === "AF-MIG-CT-0006");
  assert.ok(direct);
  await page.goto(`${origin}/products/${saved.categorySlug}/${saved.slug}`);
  await page
    .getByRole("button", { name: `Add ${saved.name} to RFQ list` })
    .first()
    .click();
  await page
    .getByRole("navigation", { name: "Compare contact tip catalog references" })
    .getByRole("link", { name: direct.name, exact: true })
    .click();
  await page.waitForURL(`${origin}/products/${direct.categorySlug}/${direct.slug}`);
  await page.getByRole("link", { name: "Request a Quote", exact: true }).first().click();
  await page.waitForURL(/\/rfq\?product=/);
  const draftUrl = new URL(page.url());
  const draft = draftUrl.searchParams.get("product");
  assert.ok(draft && draft.includes(`SKU: ${direct.sku}`));
  const reference = page.locator("[data-rfq-product-reference]");
  const requirements = page.locator("#productRequirements");
  const quantity = page.locator("#quantity");
  const readiness = page.locator("#quotation-readiness-title");
  const include = page.locator("#include-saved-products");
  const line = page.locator(`#line-quantity-${saved.categorySlug}-${saved.slug}`);
  await line.fill("10 pcs");
  await page.locator("#country").fill("Canada");
  await page.locator("#message").fill("Keep this buyer note.");
  assert.equal(await include.isChecked(), true);
  assert.equal(await quantity.getAttribute("aria-required"), "true");
  assert.equal(await readiness.innerText(), "Technical details needed");

  await page.locator('header a[aria-label$="1 selected product"]:visible').click();
  await page.waitForURL((url) => url.hash === "#selected-products");
  assert.equal(new URL(page.url()).search, draftUrl.search);
  assert.equal(await page.locator("#message").inputValue(), "Keep this buyer note.");
  assert.equal(await requirements.inputValue(), draft);
  assert.ok((await reference.innerText()).includes(direct.sku));
  await requirements.fill("Please quote the saved item.");
  assert.equal(await reference.isVisible(), false);
  assert.equal(await quantity.getAttribute("aria-required"), "false");
  assert.equal(await readiness.innerText(), "Ready for sales review");

  await requirements.fill(draft);
  assert.ok(await reference.isVisible());
  assert.equal(await include.isChecked(), true);
  const readList = () => page.evaluate(() => localStorage.getItem("arcfort-rfq-products-v1"));
  const before = await readList();
  assert.ok(before?.includes(saved.sku));
  await include.uncheck();
  const activeLines = page.locator('#selected-products input[id^="line-"]:enabled:visible');
  assert.equal(await activeLines.count(), 0);
  assert.equal(await readList(), before);
  assert.equal(await requirements.inputValue(), draft);
  assert.equal(await quantity.getAttribute("aria-required"), "true");
  await include.check();
  assert.equal(await line.inputValue(), "10 pcs");

  // Exercise the real form serializer and response handling without contacting a provider.
  await installIntegrityMock(page);
  await page.locator("#name").fill("Synthetic Buyer");
  await page.locator("#company").fill("Synthetic Distributor");
  await page.locator("#email").fill("buyer@example.com");
  const submit = page.getByRole("button", { name: "Submit RFQ", exact: true });
  await submit.click();
  await page.locator("#quantity-error").waitFor();
  assert.equal(await page.evaluate(() => (window as IntegrityWindow).__rfqIntegrity?.count), 0);
  await include.uncheck();
  await quantity.fill("20 pcs");
  await submit.click();
  await page.waitForFunction(() => (window as IntegrityWindow).__rfqIntegrity?.count === 1);
  const sent = await page.evaluate(() => (window as IntegrityWindow).__rfqIntegrity?.payload);
  assert.equal(sent?.requirements, draft);
  assert.equal(sent?.quantity, "20 pcs");
  await page.evaluate(() => {
    (window as IntegrityWindow).__rfqIntegrity?.resolve?.(Response.json({ ok: true }));
  });
  await page.getByRole("button", { name: "Submit Another RFQ" }).waitFor();
  const submittedDetails = page.locator("[data-rfq-submitted-details]");
  assert.deepEqual(await submittedDetails.locator("p").allInnerTexts(), [
    "Country: Canada",
    "Quantity or order plan: 20 pcs",
  ]);
  assert.equal(await readList(), before, "Omitted items must remain saved after success.");

  // Another tab can see a saved list but cannot recover an in-memory builder draft.
  await page.goto(`${origin}/rfq?brief=09ab1638-b3d6-47f5-88bb-c2a7e03df00d`);
  await page.locator('[data-rfq-brief="missing"]').waitFor();
  await include.waitFor();
  assert.equal(await include.isChecked(), false);
  await page.locator("#name").fill("Synthetic Buyer");
  await page.locator("#company").fill("Synthetic Distributor");
  await page.locator("#email").fill("buyer@example.com");
  await page.locator("#country").fill("Canada");
  await submit.click();
  await page.locator("#quantity-error").waitFor();
  await page.locator("#productRequirements-error").waitFor();
  await include.check();
  assert.equal(await line.inputValue(), "10 pcs");
  await include.uncheck();
  assert.equal(await readList(), before, "Missing briefs must preserve the saved list.");
  for (const query of ["brief=", "brief=09ab1638-b3d6", "brief=a&brief=b"]) {
    await page.goto(`${origin}/rfq?${query}`);
    await page.locator('[data-rfq-brief="missing"]').waitFor();
    assert.equal(await include.isChecked(), false, query);
    assert.equal(await readList(), before, query);
  }
  await verifyUnmatchedSearchDraft(page, saved);
  await page.goto(`${origin}/rfq`);
  await page.getByRole("button", { name: "Clear List" }).click();
  await page.getByText("No products selected yet.").waitFor();
}

async function verifyProductIdentificationDrafts(browser: Browser) {
  const skus = [...tipSkus, "AF-MIG-TH-0007", "AF-MIG-GN-0008"];
  const partChoiceSkus = new Map([
    ["electrode-holder", "AF-CON-EH-0010"],
    ["welding-wire", "AF-CON-WW-0012"],
    ["mig-mag-welding-torch", "AF-MIG-MT-0031"],
    ["wire-feeder", "AF-MAC-WF-0033"],
    ["stud-welding-gun", "AF-MAC-SG-0037"],
    ["stud-welding-accessories", "AF-ACC-SA-0038"],
    ["co2-flowmeter", "AF-ACC-FM-0043"],

    ["mig-torch-switch", "AF-MIG-MS-0032"],
    ["spot-welding-electrode", "AF-CON-SE-0040"],
    ["tig-welding-torch", "AF-TIG-TT-0035"],
    ["wire-feeder-accessories", "AF-ACC-FA-0041"],
    ["dinse-connector", "AF-ACC-DC-0014"],
    ["welding-cable", "AF-ACC-WC-0013"],
  ]);
  const controls = [
    "robot-welding-torch",
    "tig-ceramic-cup-5",
    "plasma-nozzle",
    "welding-cable-connector",
    ...partChoiceSkus.keys(),
  ];
  const products = arcfortProducts.filter(
    (product) => skus.includes(product.sku) || controls.includes(product.slug),
  );
  assert.equal(products.length, skus.length + controls.length);
  const expectedFitCheckHeadings = new Map([
    ["AF-MIG-CT-0004", "Three checks before quoting this contact tip"],
    ["AF-MIG-CT-0005", "Three checks before quoting this contact tip"],
    ["AF-MIG-TH-0007", "Three checks before quoting this contact tip holder"],
    ["AF-MIG-GN-0008", "Three checks before quoting this gas nozzle"],
  ]);
  for (const width of [390, 1440]) {
    const context = await browser.newContext({
      serviceWorkers: "block",
      viewport: { width, height: 900 },
    });
    let blockedPosts = 0;
    await context.route("**/*", async (route) => {
      const request = route.request();
      if (new URL(request.url()).origin !== origin || !["GET", "HEAD"].includes(request.method())) {
        if (request.method() === "POST") blockedPosts++;
        return route.abort();
      }
      return route.continue();
    });
    const page = await context.newPage();
    page.on("pageerror", (error) => pageErrors.push(error.message));
    await verifyHolderSearch(page);
    await verifyContactTipCards(page);
    for (const product of products) {
      const fields =
        getProductBuyingProfile(product.slug)?.rfqFields ??
        getProductIdentificationRfqFields(product.sku);
      assert.ok(fields);
      const response = await page.goto(
        `${origin}/products/${product.categorySlug}/${product.slug}`,
        { waitUntil: "networkidle" },
      );
      assert.equal(response?.status(), 200);
      if (tipSkus.includes(product.sku)) await verifyContactTipNavigation(page, product);
      const fitCheck = page.locator("#product-fit-check");
      const expectedFitCheck = expectedFitCheckHeadings.get(product.sku);
      if (expectedFitCheck) {
        assert.equal(
          await fitCheck.getByRole("heading", { name: expectedFitCheck, exact: true }).count(),
          1,
        );
        const fitCheckLink = page.getByRole("link", { name: "Fit Check", exact: true });
        assert.equal(await fitCheckLink.getAttribute("href"), "#product-fit-check");
        await fitCheckLink.click();
        assert.equal(new URL(page.url()).hash, "#product-fit-check");
        assert.equal(await fitCheck.locator("ol > li").count(), 3);
        assert.match(await fitCheck.innerText(), /do not confirm fit/);
      } else {
        assert.equal(await fitCheck.count(), 0, "Fit-check pilot must remain on the exact SKU.");
      }
      const quoteLink = page.getByRole("link", { name: "Request a Quote", exact: true }).first();
      const href = await quoteLink.getAttribute("href");
      assert.ok(href);
      const draft = new URL(href, origin).searchParams.get("product");
      assert.ok(draft);
      assert.ok(draft.includes(`SKU: ${product.sku}`));
      const productReferenceSku = `SKU: ${product.sku}`;
      const options = page.locator("a[data-part-inquiry]");
      const requests = getPartInquiryLinks(product.sku, draft);
      const expectedSku = partChoiceSkus.get(product.slug);
      if (expectedSku) assert.equal(product.sku, expectedSku);
      assert.equal(requests.length, expectedSku ? 3 : 0, product.sku);
      assert.equal(await options.count(), requests.length);
      for (const [index, request] of requests.entries()) {
        const option = options.nth(index);
        assert.equal(await option.getAttribute("href"), request.href);
        assert.equal(await option.getAttribute("data-part-inquiry"), request.cue);
        assert.ok(await option.locator(`svg[data-part-cue="${request.cue}"]`).isVisible());
        const namedLink = page.getByRole("link", {
          name: `${request.label} — Start a quote request`,
          exact: true,
        });
        assert.equal(await namedLink.getAttribute("href"), request.href);
        const productUrl = page.url();
        await option.click();
        await page.waitForURL(/\/rfq\?product=/);
        const requirements = page.locator("#productRequirements");
        await page.locator("#productRequirements:enabled").waitFor();
        const selected = new URL(request.href, origin).searchParams.get("product");
        const field =
          product.slug === "wire-feeder"
            ? "Feeder arrangement"
            : product.slug === "welding-wire"
              ? "Wire packaging"
              : "Part needed";
        assert.ok(selected?.split("\n").includes(`${field}: ${request.label}`), product.sku);
        assert.equal(await requirements.inputValue(), selected);
        assert.ok(await requirements.isEditable());
        assert.equal(await page.locator("#quantity").inputValue(), "");
        assert.equal(await page.locator("#country").inputValue(), "");
        const card = page.locator("[data-rfq-product-reference]");
        await card.waitFor({ state: "visible" });
        assert.ok(await card.getByText(product.name, { exact: true }).isVisible());
        assert.ok(await card.getByText(productReferenceSku, { exact: true }).isVisible());
        assert.equal(await card.locator("[data-rfq-preview]").count(), 0);
        await page.goto(productUrl, { waitUntil: "networkidle" });
      }
      const webDrafts = (
        await page
          .locator('a[href^="/rfq?product="]:not([data-part-inquiry])')
          .evaluateAll((links) => links.map((link) => link.getAttribute("href") || ""))
      )
        .map((link) => new URL(link, origin).searchParams.get("product") ?? "")
        .filter((text) => text.includes(productReferenceSku));
      const emailDrafts = (
        await page
          .locator('a[href^="mailto:"][href*="body="]')
          .evaluateAll((links) => links.map((link) => link.getAttribute("href") || ""))
      )
        .map((link) => new URL(link).searchParams.get("body") ?? "")
        .filter((text) => text.includes(productReferenceSku));
      const chatDrafts = (
        await page
          .locator('a[href*="wa.me/"][href*="text="]')
          .evaluateAll((links) => links.map((link) => link.getAttribute("href") || ""))
      )
        .map((link) => new URL(link).searchParams.get("text") ?? "")
        .filter((text) => text.includes(productReferenceSku));
      assert.ok(
        webDrafts.length >= 2 && emailDrafts.length >= 2 && chatDrafts.length >= 2,
        "Cover the overview and lower product CTA.",
      );
      for (const text of webDrafts) assert.equal(text, draft);
      for (const text of [...webDrafts, ...emailDrafts]) {
        for (const field of fields)
          assert.ok(text.includes(field), `${product.sku} full draft missing ${field}`);
      }
      const chatFields = getProductBuyingProfile(product.slug) ? fields.slice(0, 4) : fields;
      for (const text of chatDrafts) {
        for (const field of chatFields)
          assert.ok(text.includes(field), `${product.sku} WhatsApp draft missing ${field}`);
      }
      const lowerChatHref = await page
        .locator('[data-snippet-region="rfq-cta"] a[href*="wa.me/"]')
        .getAttribute("href");
      assert.ok(lowerChatHref);
      const lowerChatDraft = new URL(lowerChatHref).searchParams.get("text") ?? "";
      for (const field of fields)
        assert.ok(
          lowerChatDraft.includes(field),
          `${product.sku} lower CTA must retain its full profile`,
        );
      if (product.sku === "AF-MIG-CT-0006") {
        assert.doesNotMatch(draft.split("\n").slice(3).join("\n"), /15AK|25\s*mm|27\s*mm/i);
      }
      await quoteLink.click();
      await page.waitForURL(/\/rfq\?product=/);
      await page.waitForLoadState("networkidle");
      const productReference = page.locator("[data-rfq-product-reference]");
      assert.equal(await productReference.isVisible(), true);
      const imageHeld = Boolean(getProductImageHold(product.mainImage));
      const preview = productReference.locator("[data-rfq-preview]");
      assert.equal(await preview.count(), imageHeld ? 0 : 1);
      if (!imageHeld) {
        const src = await preview.locator("img").getAttribute("src");
        assert.ok(src && decodeURIComponent(src).includes(product.mainImage));
        assert.equal(await preview.locator("figcaption").innerText(), "Family reference image");
      }
      assert.equal(await productReference.getByText(product.name, { exact: true }).count(), 1);
      assert.equal(
        await productReference.getByText(productReferenceSku, { exact: true }).count(),
        1,
      );
      assert.equal(await page.locator("#selected-products").isVisible(), false);
      assert.equal(await page.locator("#productRequirements").inputValue(), draft);
      assert.equal(await page.locator("#quantity").inputValue(), "");
      assert.equal(await page.locator("#country").inputValue(), "");
      assert.equal(await page.locator("#productRequirements").isEnabled(), true);
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        true,
      );
      if (product.sku === "AF-MIG-CT-0006" || product.sku === "AF-MIG-TH-0007") {
        await mkdir("outputs/product-identification-rfq-browser", { recursive: true });
        await page.screenshot({
          path: `outputs/product-identification-rfq-browser/${product.sku}-${width}.png`,
          fullPage: true,
        });
      }
      if (product.sku === "AF-MIG-CT-0005") {
        await page.goto(`${origin}/products/${product.categorySlug}/${product.slug}`);
        await page
          .getByRole("button", { name: `Add ${product.name} to RFQ list` })
          .first()
          .click();
        await page.getByRole("link", { name: "Request a Quote", exact: true }).first().click();
        await page.waitForURL(/\/rfq\?product=/);
        const selectedProducts = page.locator("#selected-products");
        await selectedProducts.waitFor({ state: "visible" });
        assert.equal(await page.locator("#selected-products-title + span").innerText(), "1");
        assert.equal(await productReference.isVisible(), true);
        assert.equal(await page.locator("#productRequirements").inputValue(), draft);
        assert.equal(await selectedProducts.locator("[data-rfq-preview] img").count(), 1);
        const embedded = await context.newPage();
        for (const path of ["/contact", "/distributor-supply"]) {
          await embedded.goto(`${origin}${path}`);
          const savedList = embedded.locator("#selected-products");
          const image = savedList.locator("[data-rfq-preview] img");
          await image.waitFor({ state: "visible" });
          assert.ok(
            decodeURIComponent((await image.getAttribute("src")) ?? "").includes(product.mainImage),
          );
          const reference = savedList.locator('input[id^="line-reference-"]');
          assert.equal(await reference.inputValue(), "");
          assert.doesNotMatch((await reference.getAttribute("placeholder")) ?? "", /\d/);
        }
        await embedded.close();
        await selectedProducts.getByRole("button", { name: "Clear List" }).click();
        await selectedProducts.waitFor({ state: "hidden" });
        assert.equal(await productReference.isVisible(), true);
        await verifySavedTipWithDifferentDraft(page, product);
      }
      console.log(`Product RFQ identification: ${product.sku} at ${width}px passed`);
    }
    assert.equal(blockedPosts, 0, "Reading draft/contact links must not initiate a POST.");
    await context.close();
  }
}

async function fillValidForm(page: Page) {
  await page.locator("#name").fill("Synthetic Buyer");
  await page.locator("#company").fill("Synthetic Distributor");
  await page.locator("#email").fill("buyer@example.com");
  await page.locator("#country").fill("United States");
  await page.locator("#quantity").fill("500 pcs");
  await page.locator("#productRequirements").fill("Synthetic M6 contact tips");
}

async function verifyPreHydrationGuard(browser: Browser) {
  for (const width of [390, 1440]) {
    const context = await browser.newContext({
      serviceWorkers: "block",
      viewport: { width, height: 900 },
    });
    let delayedModules = 0;
    let blockedPosts = 0;
    await context.route("**/*", async (route) => {
      const request = route.request();
      const url = new URL(request.url());
      if (url.origin !== origin || !["GET", "HEAD"].includes(request.method())) {
        if (request.method() === "POST") blockedPosts++;
        return route.abort();
      }
      if (decodeURIComponent(url.pathname).startsWith("/_next/static/chunks/app/(public)/")) {
        delayedModules++;
        await new Promise((resolve) => setTimeout(resolve, 2500));
      }
      return route.continue();
    });
    const page = await context.newPage();
    page.on("pageerror", (error) => pageErrors.push(error.message));
    assert.equal((await page.goto(`${origin}/rfq`, { waitUntil: "commit" }))?.status(), 200);
    await page.locator("#name").waitFor({ state: "visible" });
    assert.equal(
      await page.locator("#name").isDisabled(),
      true,
      `RFQ must not accept input before hydration at ${width}px; pre-hydration input is lost.`,
    );
    assert.equal(await page.locator("#email").isDisabled(), true);
    assert.equal(await page.getByRole("button", { name: "Submit RFQ" }).isDisabled(), true);
    assert.equal(await page.locator("#rfq-load-status").isVisible(), true);
    assert.equal(
      await page.locator('#rfq-load-status a[href="mailto:arcfortweld@outlook.com"]').count(),
      1,
    );
    assert.equal(await page.locator('#rfq-load-status a[href^="https://wa.me/"]').count(), 1);
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      true,
      `Pre-hydration RFQ layout overflows at ${width}px.`,
    );
    const beforeHydration = await page.evaluate(() => {
      const name = document.querySelector("#name");
      if (!name) throw new Error("RFQ name field is missing before hydration.");
      window.scrollTo({
        top: window.scrollY + name.getBoundingClientRect().top - 200,
        behavior: "instant",
      });
      return { nameY: name.getBoundingClientRect().top, scrollY: window.scrollY };
    });
    await page.waitForLoadState("networkidle");
    assert.ok(delayedModules > 0, "The browser must exercise delayed public RFQ modules.");
    assert.equal(await page.locator("#name").isEnabled(), true);
    assert.equal(await page.getByRole("button", { name: "Submit RFQ" }).isEnabled(), true);
    assert.ok((await page.locator("#rfq-load-status").innerText()).includes("Inquiry form ready."));
    const afterHydration = await page.evaluate(() => ({
      nameY: document.querySelector("#name")?.getBoundingClientRect().top,
      scrollY: window.scrollY,
    }));
    assert.ok(
      Math.abs((afterHydration.nameY ?? -1) - beforeHydration.nameY) < 1 &&
        Math.abs(afterHydration.scrollY - beforeHydration.scrollY) < 1,
      `RFQ hydration must not move the visible form at ${width}px: ${JSON.stringify({ beforeHydration, afterHydration })}`,
    );
    await fillValidForm(page);
    assert.equal(await page.locator("#name").inputValue(), "Synthetic Buyer");
    assert.equal(await page.locator("#company").inputValue(), "Synthetic Distributor");
    assert.equal(await page.locator("#email").inputValue(), "buyer@example.com");
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      true,
      `Hydrated RFQ layout overflows at ${width}px.`,
    );
    assert.equal(blockedPosts, 0, "No RFQ POST may leave the hydration regression.");
    await context.close();
  }

  const noScriptContext = await browser.newContext({ javaScriptEnabled: false });
  await noScriptContext.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== origin || !["GET", "HEAD"].includes(request.method())) {
      return route.abort();
    }
    return route.continue();
  });
  for (const path of ["/rfq", "/contact", "/distributor-supply"]) {
    const noScriptPage = await noScriptContext.newPage();
    assert.equal(
      (await noScriptPage.goto(`${origin}${path}`, { waitUntil: "networkidle" }))?.status(),
      200,
    );
    assert.equal(await noScriptPage.locator("#name").isDisabled(), true, path);
    assert.equal(
      await noScriptPage.locator("form[data-rfq-form-placement]").getAttribute("aria-busy"),
      "false",
      path,
    );
    assert.equal(await noScriptPage.locator("#rfq-load-status").isVisible(), true, path);
    assert.ok(
      (await noScriptPage.locator("#rfq-load-status").innerText()).includes(
        "If the fields do not become available",
      ),
      path,
    );
    assert.equal(
      await noScriptPage
        .locator('#rfq-load-status a[href="mailto:arcfortweld@outlook.com"]')
        .count(),
      1,
      path,
    );
    assert.equal(
      await noScriptPage.locator('#rfq-load-status a[href^="https://wa.me/"]').count(),
      1,
      path,
    );
    await noScriptPage.close();
  }
  await noScriptContext.close();
}

async function verifyRfqListHydrationGuard(browser: Browser) {
  const paths = [
    {
      path: "/products/mig-mag-torch-parts/mig-contact-tip-m6-0-8mm",
      selector: 'button[title="Preparing RFQ list"]',
      fallback: 'a[href^="/rfq"]',
    },
    {
      path: "/products/mig-mag-torch-parts",
      selector: 'article button[title="Preparing RFQ list"]',
      fallback: 'article a[href^="/products/"]',
    },
  ] as const;

  for (const width of [390, 1440]) {
    for (const { path, selector, fallback } of paths) {
      console.log(`RFQ list hydration: ${path} at ${width}px`);
      const context = await browser.newContext({
        serviceWorkers: "block",
        viewport: { width, height: 900 },
      });
      let delayedModules = 0;
      let blockedPosts = 0;
      await context.route("**/*", async (route) => {
        const request = route.request();
        const url = new URL(request.url());
        if (url.origin !== origin || !["GET", "HEAD"].includes(request.method())) {
          if (request.method() === "POST") blockedPosts++;
          return route.abort();
        }
        if (url.pathname.startsWith("/_next/static/chunks/")) {
          delayedModules++;
          await new Promise((resolve) => setTimeout(resolve, 2500));
        }
        return route.continue();
      });
      const page = await context.newPage();
      page.on("pageerror", (error) => pageErrors.push(error.message));
      assert.equal((await page.goto(`${origin}${path}`, { waitUntil: "commit" }))?.status(), 200);
      const button = page.locator(selector).first();
      await button.waitFor({ state: "visible" });
      assert.equal(await button.isDisabled(), true, `${path} at ${width}px`);
      const itemName = (await button.getAttribute("aria-label"))?.replace(
        /^Preparing RFQ list for /,
        "",
      );
      assert.ok(itemName, `${path} must identify the pending product`);
      assert.ok((await page.locator(fallback).count()) > 0, `${path} fallback link`);
      const readyButton = page.getByRole("button", { name: `Add ${itemName} to RFQ list` }).first();
      await readyButton.waitFor({ state: "attached" });
      assert.ok(delayedModules > 0, `${path} must exercise delayed scripts`);
      assert.equal(await readyButton.isEnabled(), true, `${path} ready at ${width}px`);
      await readyButton.evaluate((element) => element.scrollIntoView({ block: "center" }));
      if (path === "/products/mig-mag-torch-parts") {
        await page.locator("article").filter({ has: readyButton }).first().hover();
      }
      await readyButton.click();
      assert.equal(
        await page
          .getByRole("button", { name: `Remove ${itemName} from RFQ list` })
          .first()
          .getAttribute("aria-pressed"),
        "true",
      );
      assert.ok((await page.locator("[data-rfq-count]").count()) > 0, `${path} list count`);
      if (width === 390) {
        await page.setViewportSize({ width: 320, height: 700 });
        const clear = await page.evaluate(() => {
          document.documentElement.style.fontSize = "125%";
          const brand = document.querySelector('header a[aria-label="ArcFort Weld homepage"]');
          const mark = brand?.querySelector("[data-brand-mark]")?.getBoundingClientRect();
          const count = document.querySelector('header a[aria-label^="RFQ,"] [data-rfq-count]');
          const action = count?.closest("a")?.getBoundingClientRect();
          return (
            brand &&
            mark &&
            mark.width >= 32 &&
            action &&
            action.width >= 44 &&
            brand.getBoundingClientRect().right <= action.left &&
            action.right <= innerWidth &&
            count?.textContent === "1"
          );
        });
        assert.ok(clear, "At 125% text size the logo and RFQ count must fit side by side.");
        await page.setViewportSize({ width, height: 900 });
      }
      await page.goto(`${origin}/rfq`, { waitUntil: "networkidle" });
      assert.equal(await page.locator("#selected-products-title + span").innerText(), "1");
      assert.ok((await page.locator("#selected-products").innerText()).includes(itemName));
      assert.equal(blockedPosts, 0, "RFQ list regression must not submit an RFQ.");
      await context.close();
    }
  }
}

async function verifyMobileBriefAccess(browser: Browser) {
  const pages = [
    {
      path: "/distributor-supply",
      anchor: "#distributor-rfq-builder",
      first: "#distributor-buyer-profile",
    },
    {
      path: "/oem-service",
      anchor: "#oem-rfq-builder",
      first: '#oem-rfq-builder input[type="checkbox"]',
    },
  ];
  for (const viewport of [
    { width: 320, height: 700 },
    { width: 390, height: 844 },
  ]) {
    const context = await browser.newContext({
      viewport,
      serviceWorkers: "block",
      reducedMotion: "reduce",
    });
    try {
      await context.route("**/*", (route) => {
        const request = route.request();
        return request.method() === "GET" && new URL(request.url()).origin === origin
          ? route.continue()
          : route.abort();
      });
      const page = await context.newPage();
      const waitUntilClear = (selector: string) =>
        page.waitForFunction((target) => {
          const node = document.querySelector(target);
          if (!node) return false;
          const box = node.getBoundingClientRect();
          return [box.top + 2, box.bottom - 2].every((y) =>
            node.contains(document.elementFromPoint(box.left + box.width / 2, y)),
          );
        }, selector);
      for (const { path, anchor, first } of pages) {
        await page.goto(origin + path);
        await page.locator(first).first().and(page.locator(":enabled")).waitFor();
        const hero = `main section a[href="${anchor}"]`;
        await waitUntilClear(hero);
        await page.locator(hero).first().click();
        await page.waitForURL(origin + path + anchor);
        await waitUntilClear(first);
        const links = page.locator('nav[aria-label$="page sections"] a');
        assert.equal(await links.count(), 5);
        assert.ok(
          await links.evaluateAll((items) =>
            items.every((item) => {
              const box = item.getBoundingClientRect();
              return box.left >= 0 && box.right <= innerWidth && box.height >= 44;
            }),
          ),
        );
        if (path === "/distributor-supply") {
          await page.locator('nav a[href="#distributor-rfq"]').click();
          await page.waitForURL(origin + path + "#distributor-rfq");
          await waitUntilClear("#distributor-rfq #name");
        }
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        const downloadsFit = await page.evaluate(() => {
          document.documentElement.style.fontSize = "125%";
          const links = Array.from(document.querySelectorAll("main a[download]"));
          return (
            links.length > 0 &&
            links.every((link) => {
              const box = link.getBoundingClientRect();
              const parent = link.parentElement!.getBoundingClientRect();
              return (
                box.width > 0 &&
                box.left >= Math.max(parent.left, 0) - 1 &&
                box.right <= Math.min(parent.right, innerWidth) + 1 &&
                link.scrollWidth <= link.clientWidth + 1
              );
            })
          );
        });
        assert.ok(downloadsFit, `Keep ${path} downloads readable at 125% text size.`);
        console.log(`Mobile brief access: ${path} at ${viewport.width}px passed.`);
      }
    } finally {
      await context.close();
    }
  }
}

async function verifyBuilderHydrationGuard(browser: Browser) {
  const cases = [
    { path: "/distributor-supply", selector: "#distributor-trial-quantity" },
    { path: "/oem-service", selector: "#oem-destination", select: true },
    { path: "/products/mig-mag-torch-parts", selector: "#mig-required-quantity" },
    { path: "/products/tig-torch-parts", selector: "#tig-required-quantity" },
    { path: "/products/plasma-cutting-consumables", selector: "#plasma-required-quantity" },
    { path: "/products/welding-machines", selector: "#machine-quantity" },
    { path: "/guides/welding-machine-sourcing-checklist", selector: "#machine-quantity" },
  ] as const;

  for (const { path, selector, ...options } of cases) {
    const context = await browser.newContext({
      serviceWorkers: "block",
      viewport: { width: 390, height: 900 },
    });
    // Exercise the secure fallback on every builder even in modern Chromium.
    await context.addInitScript(() => {
      Object.defineProperty(globalThis.crypto, "randomUUID", { value: undefined });
    });
    let delayedModules = 0;
    let blockedPosts = 0;
    await context.route("**/*", async (route) => {
      const request = route.request();
      const url = new URL(request.url());
      if (url.origin !== origin || !["GET", "HEAD"].includes(request.method())) {
        if (request.method() === "POST") blockedPosts++;
        return route.abort();
      }
      if (url.pathname.startsWith("/_next/static/chunks/")) {
        delayedModules++;
        await new Promise((resolve) => setTimeout(resolve, 2500));
      }
      return route.continue();
    });
    const page = await context.newPage();
    page.on("pageerror", (error) => pageErrors.push(error.message));
    assert.equal((await page.goto(`${origin}${path}`, { waitUntil: "commit" }))?.status(), 200);
    const input = page.locator(selector);
    const form = input.locator("xpath=ancestor::form[1]");
    await input.waitFor({ state: "visible" });
    assert.equal(await input.isDisabled(), true, `${path} pre-hydration input`);
    assert.equal(await form.locator('button[type="submit"]').isDisabled(), true, path);
    assert.ok((await form.getByRole("status").innerText()).includes("Preparing RFQ builder."));
    assert.equal(
      await form.getByRole("link", { name: "Open direct RFQ form" }).getAttribute("href"),
      "/rfq",
    );
    // The builder can be ready while unrelated catalog requests are still running.
    await form.getByRole("status").filter({ hasText: "RFQ builder ready." }).waitFor({
      state: "visible",
    });
    assert.ok(delayedModules > 0, `${path} must exercise delayed scripts`);
    assert.equal(await page.evaluate(() => typeof globalThis.crypto.randomUUID), "undefined");
    assert.equal(await input.isEnabled(), true, `${path} hydrated input`);
    assert.equal(await form.locator('button[type="submit"]').isEnabled(), true, path);
    assert.ok((await form.getByRole("status").innerText()).includes("RFQ builder ready."));
    const expected =
      "select" in options
        ? await input.locator("option").nth(1).getAttribute("value")
        : "Synthetic 500";
    assert.ok(expected, `${path} expected synthetic value`);
    if ("select" in options) {
      await input.selectOption(expected);
    } else {
      await input.fill(expected);
    }
    await form.locator('button[type="submit"]').click();
    await page.waitForURL(/\/rfq\?/);
    const url = new URL(page.url());
    assert.deepEqual([...url.searchParams.keys()], ["brief"]);
    assert.match(url.search, /^\?brief=[a-f0-9-]{36}$/);
    await page.locator('[data-rfq-brief="loaded"]').waitFor();
    assert.ok(
      (await page.locator("#quantity").inputValue()) === expected ||
        (await page.locator("#productRequirements").inputValue()).includes(expected),
      `${path} must hand the buyer's entry to RFQ`,
    );
    await page.reload();
    await page.locator('[data-rfq-brief="missing"]').waitFor();
    assert.equal(await page.locator("#productRequirements").inputValue(), "");
    assert.equal(await page.locator("#quantity").inputValue(), "");
    assert.equal(blockedPosts, 0, `${path} must not submit a real RFQ`);
    console.log(`RFQ builder hydration and handoff: ${path} passed.`);
    await context.close();
  }

  const noScriptContext = await browser.newContext({ javaScriptEnabled: false });
  await noScriptContext.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== origin || !["GET", "HEAD"].includes(request.method())) {
      return route.abort();
    }
    return route.continue();
  });
  const noScriptPage = await noScriptContext.newPage();
  await noScriptPage.goto(`${origin}/distributor-supply`, { waitUntil: "networkidle" });
  assert.equal(await noScriptPage.locator("#distributor-trial-quantity").isDisabled(), true);
  assert.equal(
    await noScriptPage.getByRole("link", { name: "Open direct RFQ form" }).getAttribute("href"),
    "/rfq",
  );
  await noScriptContext.close();
}

async function verifyAttachmentErrorDescription(browser: Browser) {
  const context = await browser.newContext({
    serviceWorkers: "block",
    viewport: { width: 390, height: 900 },
  });
  let blockedPosts = 0;
  await context.route("**/*", async (route) => {
    const request = route.request();
    if (new URL(request.url()).origin !== origin || !["GET", "HEAD"].includes(request.method())) {
      if (request.method() === "POST") blockedPosts++;
      return route.abort();
    }
    return route.continue();
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => pageErrors.push(error.message));
  assert.equal((await page.goto(`${origin}/rfq`, { waitUntil: "networkidle" }))?.status(), 200);
  await fillValidForm(page);
  const input = page.locator("#attachments");
  assert.equal(await input.getAttribute("aria-describedby"), "attachments-help");
  await input.setInputFiles({
    name: "invalid.exe",
    mimeType: "application/octet-stream",
    buffer: Buffer.from("Synthetic invalid attachment"),
  });
  await page.getByRole("button", { name: "Submit RFQ" }).click();
  const error = page.locator("#attachments-error").filter({
    hasText: "Allowed files: PDF, Excel, CSV, Word, JPG and PNG.",
  });
  await error.waitFor();
  assert.equal(await input.getAttribute("aria-invalid"), "true");
  assert.equal(await error.getAttribute("id"), "attachments-error");
  assert.equal(await input.getAttribute("aria-describedby"), "attachments-help attachments-error");
  await page.waitForFunction(() => document.activeElement?.id === "attachments", null, {
    polling: 100,
    timeout: 5000,
  });
  assert.equal(await page.evaluate(() => document.activeElement?.id), "attachments");
  assert.equal(blockedPosts, 0, "Client-side file validation must not send an RFQ POST.");

  await input.setInputFiles({
    name: "drawing.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("%PDF-1.4\nSynthetic drawing"),
  });
  await page.waitForFunction(() => document.getElementById("attachments-error") === null);
  assert.equal(await input.getAttribute("aria-invalid"), "false");
  assert.equal(await input.getAttribute("aria-describedby"), "attachments-help");
  assert.equal(blockedPosts, 0, "Correcting the file must not send an RFQ POST.");
  await context.close();
}

type IntegrityMock = {
  count: number;
  payload?: {
    email: string;
    company: string;
    quantity: string;
    country: string;
    token: string;
    files: { name: string; size: number; type: string }[];
    requirements: string;
    message: string;
    attachmentNames: string[];
  };
  resolve?: (response: Response) => void;
};
type IntegrityWindow = Window & { __rfqIntegrity?: IntegrityMock };

async function installIntegrityMock(page: Page) {
  await page.evaluate(() => {
    const target = window as IntegrityWindow;
    const mock: IntegrityMock = { count: 0 };
    target.__rfqIntegrity = mock;
    const originalFetch = window.fetch.bind(window);
    window.fetch = (input, init) => {
      if (input === "/api/rfq" && init?.method === "POST") {
        if (!(init.body instanceof FormData)) throw new Error("Synthetic RFQ body missing.");
        mock.count++;
        mock.payload = {
          email: String(init.body.get("email")),
          company: String(init.body.get("company")),
          quantity: String(init.body.get("quantity")),
          country: String(init.body.get("country")),
          token: String(init.body.get("submissionToken")),
          files: init.body
            .getAll("attachments")
            .filter((f): f is File => f instanceof File)
            .map(({ name, size, type }) => ({ name, size, type })),
          requirements: String(init.body.get("productRequirements")),
          message: String(init.body.get("message")),
          attachmentNames: init.body
            .getAll("attachments")
            .map((file) => (file instanceof File ? file.name : "unexpected")),
        };
        return new Promise<Response>((resolve) => {
          mock.resolve = resolve;
        });
      }
      return originalFetch(input, init);
    };
  });
}

async function verifyAttachmentCountRecovery(browser: Browser) {
  const fixtures = new URL("./fixtures/rfq-attachments/", import.meta.url);
  const [jpg, xlsx, pdf] = await Promise.all(
    ["placeholder.jpg", "synthetic-rfq.xlsx", "numbered-photos.pdf"].map((name) =>
      readFile(new URL(name, fixtures)),
    ),
  );
  const workbook = {
    name: "synthetic-rfq.xlsx",
    mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    buffer: xlsx,
  };
  const photos = Array.from({ length: 7 }, (_, i) => ({
    name: `synthetic-photo-${i + 1}.jpg`,
    mimeType: "image/jpeg",
    buffer: jpg,
  }));
  const bundle = { name: "numbered-photos.pdf", mimeType: "application/pdf", buffer: pdf };
  assert.ok(workbook.buffer.length + jpg.length * photos.length < 4 * 1024 * 1024);
  const rows = [
    "TEST-A17 | 26 pcs requested | Catalog candidate TEST-X17 pending | numbered-photos.pdf p.2",
    "TEST-B24 | quantity see attached list | Fit pending | numbered-photos.pdf p.7",
  ];
  for (const path of ["/rfq", "/distributor-supply"]) {
    for (const width of [390, 1440]) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        serviceWorkers: "block",
      });
      let blockedPosts = 0;
      try {
        await context.route("**/*", (route) => {
          const request = route.request();
          if (request.method() === "POST" && new URL(request.url()).pathname === "/api/rfq")
            blockedPosts++;
          return new URL(request.url()).origin === origin &&
            ["GET", "HEAD"].includes(request.method())
            ? route.continue()
            : route.abort();
        });
        const page = await context.newPage();
        page.on("pageerror", (error) => pageErrors.push(error.message));
        assert.equal((await page.goto(origin + path))?.status(), 200);
        const attachmentInput = page.locator("#attachments");
        const submit = page.getByRole("button", { name: "Submit RFQ", exact: true });
        await page.waitForFunction(() => {
          const field = document.querySelector<HTMLInputElement>("#email");
          return field && !field.matches(":disabled");
        });
        await fillValidForm(page);
        const values = {
          name: "Synthetic Buyer",
          email: "buyer@example.com",
          company: "Synthetic Distributor",
          country: "United States",
          quantity: "26 pcs plus a line for review",
          productRequirements: rows.join("\n"),
          message: "Match the workbook rows to the labeled photo PDF pages.",
        };
        for (const [field, value] of Object.entries(values))
          await page.locator("#" + field).fill(value);
        const checkDraft = async () => {
          for (const [field, value] of Object.entries(values)) {
            assert.equal(await page.locator("#" + field).inputValue(), value, field);
          }
        };
        await installIntegrityMock(page);
        const mockState = () =>
          page.evaluate(() => {
            const mock = (window as IntegrityWindow).__rfqIntegrity;
            return { count: mock?.count, payload: mock?.payload };
          });
        // A clipped page can conceal an overflowing file name. Measure the rows themselves.
        const longWorkbook = { ...workbook, name: "Revision_".repeat(14) + "final.xlsx" };
        const illustrated = { ...photos[0], name: "示例, 正面.jpg" };
        const selected = page.getByRole("list", { name: "Selected attachments" });
        await attachmentInput.setInputFiles([longWorkbook, illustrated]);
        await selected.waitFor();
        assert.deepEqual(await selected.locator("li bdi").allTextContents(), [
          longWorkbook.name,
          illustrated.name,
        ]);
        assert.ok(
          await selected.locator("li").evaluateAll((rows) =>
            rows.every((row) => {
              const box = row.getBoundingClientRect();
              return (
                box.left >= 0 && box.right <= innerWidth && row.scrollWidth <= row.clientWidth + 1
              );
            }),
          ),
          `Selected attachment names must fit on ${path} at ${width}px`,
        );
        await attachmentInput.setInputFiles([illustrated]);
        await selected.getByRole("listitem").nth(1).waitFor({ state: "detached" });
        assert.deepEqual(await selected.locator("li bdi").allTextContents(), [illustrated.name]);
        await attachmentInput.setInputFiles([]);
        await selected.waitFor({ state: "detached" });
        await checkDraft();
        assert.equal((await mockState()).count, 0);

        const validFiles = [workbook, ...photos.slice(0, 4)];
        await attachmentInput.setInputFiles(validFiles);
        await submit.click();
        await page.waitForFunction(() => (window as IntegrityWindow).__rfqIntegrity?.count === 1);
        assert.deepEqual(
          (await mockState()).payload?.attachmentNames,
          validFiles.map(({ name }) => name),
        );
        await page.evaluate(() => {
          (window as IntegrityWindow).__rfqIntegrity?.resolve?.(
            new Response(JSON.stringify({ ok: false, message: "Synthetic control stop." }), {
              status: 400,
              headers: { "Content-Type": "application/json" },
            }),
          );
        });
        await page.getByText("Synthetic control stop.", { exact: true }).waitFor();
        await checkDraft();

        await attachmentInput.setInputFiles([workbook, ...photos.slice(0, 5)]);
        await submit.click();
        const error = page.locator("#attachments-error");
        await error.getByText("Please upload no more than 5 files.", { exact: true }).waitFor();
        assert.equal(await attachmentInput.getAttribute("aria-invalid"), "true");
        assert.match(
          (await attachmentInput.getAttribute("aria-describedby")) ?? "",
          /attachments-error/,
        );
        await page.waitForFunction(() => document.activeElement?.id === "attachments");
        assert.equal(
          (await mockState()).count,
          1,
          "The six-file attempt must not invoke the mock POST.",
        );
        await checkDraft();
        assert.match(await error.innerText(), /numbered PDF/i);
        assert.ok(await error.isVisible());
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        assert.match(
          (await error.getByRole("link", { name: "email" }).getAttribute("href")) ?? "",
          /^mailto:/,
        );
        assert.match(
          (await error.getByRole("link", { name: "WhatsApp" }).getAttribute("href")) ?? "",
          /^https:\/\/wa\.me\//,
        );

        await attachmentInput.setInputFiles([workbook, bundle]);
        await error.waitFor({ state: "detached" });
        await checkDraft();
        await submit.click();
        await page.waitForFunction(() => (window as IntegrityWindow).__rfqIntegrity?.count === 2);
        const { payload } = await mockState();
        assert.ok(payload);
        assert.deepEqual(payload.attachmentNames, [workbook.name, bundle.name]);
        assert.deepEqual(
          payload.files,
          [workbook, bundle].map(({ name, mimeType, buffer }) => ({
            name,
            size: buffer.length,
            type: mimeType,
          })),
        );
        assert.equal(payload.requirements, values.productRequirements);
        assert.equal(payload.message, values.message);
        const reference = createRfqReferenceFromSubmissionToken(payload.token);
        assert.ok(reference);
        const emailPayload = {
          ...values,
          productRequirements: payload.requirements,
          message: payload.message,
          whatsapp: "",
          sourcePath: path,
          sourceAttribution: emptySourceAttribution(),
        };
        for (const render of [buildInquiryEmailText, buildInquiryEmailHtml]) {
          const body = render(emailPayload, buildRfqAttachmentMetadata(payload.files), reference, {
            referrer: origin + path,
            userAgent: "Local browser test",
          });
          for (const item of [...rows, "1-synthetic-rfq.xlsx", "2-numbered-photos.pdf"]) {
            assert.ok(body.includes(item), `Missing sales evidence: ${item}`);
          }
        }
        assert.equal(blockedPosts, 0, "No real write may reach the network.");
        console.log(
          `RFQ attachment count, recovery and sales photo references: ${path} at ${width}px passed.`,
        );
      } finally {
        await context.close();
      }
    }
  }
}

async function verifyPendingSubmissionIntegrity(browser: Browser) {
  const storageKey = "arcfort-rfq-products-v1";
  const originalItem = {
    sku: "AF-MIG-CT-0005",
    name: "Synthetic original contact tip",
    category: "MIG/MAG Torch Parts",
    categorySlug: "mig-mag-torch-parts",
    slug: "mig-contact-tip-m6-1-0mm",
    requestedQuantity: "125 pcs",
    buyerReference: "Model A - wire label photo pending",
  };
  const requestedItems = [
    originalItem,
    {
      ...originalItem,
      sku: "AF-MIG-TH-0007",
      name: "Synthetic tip holder",
      slug: "mig-tip-holder-for-mb15",
      requestedQuantity: "-2 pcs",
      buyerReference: "Model B - confirm quantity and holder connection",
    },
    {
      ...originalItem,
      sku: "AF-MIG-GN-0008",
      name: "Synthetic gas nozzle",
      slug: "mig-gas-nozzle-for-mb15",
      requestedQuantity: "See attached list",
      buyerReference: "Model C - confirm quantity and unit",
    },
  ];
  const laterItem = {
    ...originalItem,
    sku: "AF-MIG-CT-0004",
    name: "Synthetic later tip",
    slug: "mig-contact-tip-m6-0-8mm",
    requestedQuantity: "300 pcs",
  };
  const context = await browser.newContext({
    serviceWorkers: "block",
    viewport: { width: 390, height: 900 },
  });
  let blockedPosts = 0;
  await context.route("**/*", (route) => {
    const request = route.request();
    if (new URL(request.url()).origin !== origin || !["GET", "HEAD"].includes(request.method())) {
      if (request.method() === "POST") blockedPosts++;
      return route.abort();
    }
    return route.continue();
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.goto(`${origin}/rfq`, { waitUntil: "networkidle" });
  await page.evaluate(
    ({ key, items }) => {
      localStorage.setItem(key, JSON.stringify(items));
      window.dispatchEvent(new Event("arcfort:rfq-list-changed"));
    },
    { key: storageKey, items: requestedItems },
  );
  await page.getByText(originalItem.name, { exact: true }).waitFor();
  await fillValidForm(page);
  await page.locator("#quantity").fill("");
  await page.locator("#attachments").setInputFiles({
    name: "submitted.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("%PDF-1.4\nSynthetic submitted drawing"),
  });
  await installIntegrityMock(page);
  await page.getByRole("button", { name: "Submit RFQ", exact: true }).click();
  await page.waitForFunction(() => (window as IntegrityWindow).__rfqIntegrity?.count === 1);
  await page
    .locator("#rfq-submit-status")
    .getByText(/RFQ attempt reference:/)
    .waitFor();
  const pendingReference = await page.locator("#rfq-submit-status").innerText();
  const sentRequest = await page.evaluate(
    () => (window as IntegrityWindow).__rfqIntegrity?.payload,
  );
  assert.ok(sentRequest);
  assert.equal(sentRequest.email, "buyer@example.com");
  assert.equal(sentRequest.company, "Synthetic Distributor");
  const reference = createRfqReferenceFromSubmissionToken(sentRequest.token);
  assert.ok(reference && pendingReference.includes(reference));
  assert.equal(sentRequest.quantity, "See selected product line quantities");
  const emailPayload = {
    name: "Synthetic Buyer",
    company: sentRequest.company,
    email: sentRequest.email,
    country: sentRequest.country,
    quantity: sentRequest.quantity,
    productRequirements: sentRequest.requirements,
    whatsapp: "",
    message: "",
    sourcePath: "/rfq",
    sourceAttribution: emptySourceAttribution(),
  };
  const attachments = buildRfqAttachmentMetadata(sentRequest.files);
  for (const render of [buildInquiryEmailText, buildInquiryEmailHtml]) {
    const body = render(emailPayload, attachments, reference, {
      referrer: origin + "/rfq",
      userAgent: "Local browser test",
    });
    for (const item of requestedItems) {
      assert.ok(
        body.includes(
          `SKU: ${item.sku} | Category: ${item.category} | Requested quantity: ${item.requestedQuantity} | Buyer reference: ${item.buyerReference}`,
        ),
      );
    }
    for (const required of [
      reference,
      "Technical details needed",
      "Verify compatibility",
      "submitted.pdf",
    ])
      assert.ok(body.includes(required), required);
  }
  console.log("Offline sales handoff:", reference, "three linked SKU lines in text and HTML.");
  assert.deepEqual(sentRequest.attachmentNames, ["submitted.pdf"]);
  assert.ok(sentRequest.requirements.includes("Requested quantity: 125 pcs"));
  assert.equal(
    await page
      .locator("fieldset input, fieldset textarea, fieldset select, fieldset button")
      .evaluateAll((controls) => controls.every((control) => control.matches(":disabled"))),
    true,
    "Mutable RFQ and shortlist controls must stay disabled while the request is pending.",
  );
  const otherPage = await context.newPage();
  await otherPage.goto(`${origin}/products`, { waitUntil: "networkidle" });
  const changedList = [{ ...originalItem, requestedQuantity: "999 pcs" }, laterItem];
  await otherPage.evaluate(({ key, items }) => localStorage.setItem(key, JSON.stringify(items)), {
    key: storageKey,
    items: changedList,
  });
  await page.getByText(laterItem.name, { exact: true }).waitFor();
  assert.equal(await page.locator("#rfq-submit-status").innerText(), pendingReference);
  await mkdir(".tmp/rfq-response-integrity", { recursive: true });
  await page.screenshot({ path: ".tmp/rfq-response-integrity/pending.png", fullPage: true });
  await page.evaluate((reference) => {
    (window as IntegrityWindow).__rfqIntegrity?.resolve?.(
      new Response(
        JSON.stringify({
          ok: true,
          reference,
          emailProviderAccepted: true,
          buyerConfirmationProviderAccepted: true,
          emailAttachmentCount: 1,
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json", "X-RFQ-Reference": reference },
        },
      ),
    );
  }, reference);
  await page.getByText("Inquiry Submitted", { exact: true }).waitFor();
  const submittedText = await page.locator("body").innerText();
  assert.ok(submittedText.includes("Synthetic Distributor"));
  assert.ok(submittedText.includes("buyer@example.com"));
  assert.ok(submittedText.includes("submitted.pdf"));
  assert.ok(submittedText.includes("Requested quantity: 125 pcs"));
  assert.ok(!submittedText.includes(laterItem.name));
  assert.ok(!submittedText.includes("999 pcs"));
  const retainedList = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) ?? "[]"),
    storageKey,
  );
  assert.deepEqual(
    retainedList.map((item: typeof originalItem) => item.sku),
    changedList.map((item) => item.sku),
  );
  assert.equal(retainedList[0].requestedQuantity, "999 pcs");
  await page.screenshot({ path: ".tmp/rfq-response-integrity/success.png", fullPage: true });

  const failurePage = await context.newPage();
  failurePage.on("pageerror", (error) => pageErrors.push(error.message));
  await failurePage.goto(`${origin}/rfq`, { waitUntil: "networkidle" });
  await fillValidForm(failurePage);
  await installIntegrityMock(failurePage);
  await failurePage.getByRole("button", { name: "Submit RFQ", exact: true }).click();
  await failurePage.waitForFunction(() => (window as IntegrityWindow).__rfqIntegrity?.count === 1);
  await failurePage
    .locator("#rfq-submit-status")
    .getByText(/RFQ attempt reference:/)
    .waitFor();
  const failedRequest = await failurePage.evaluate(
    () => (window as IntegrityWindow).__rfqIntegrity?.payload,
  );
  assert.ok(failedRequest);
  await otherPage.evaluate((key) => localStorage.setItem(key, "[]"), storageKey);
  await failurePage.getByText("No products selected yet.", { exact: false }).waitFor();
  await failurePage.evaluate((reference) => {
    (window as IntegrityWindow).__rfqIntegrity?.resolve?.(
      new Response(
        JSON.stringify({ ok: false, reference, message: "Synthetic delivery failure." }),
        {
          status: 502,
          headers: { "Content-Type": "application/json", "X-RFQ-Reference": reference },
        },
      ),
    );
  }, serverReference);
  await failurePage.getByRole("alert").getByText("Synthetic delivery failure.").waitFor();
  const fallback = await failurePage.locator("#rfq-fallback-details").inputValue();
  assert.ok(fallback.includes(serverReference));
  assert.ok(fallback.includes(failedRequest.requirements));
  assert.equal(await failurePage.locator("#email").isEnabled(), true);
  await failurePage.locator("#company").fill("Corrected Synthetic Distributor");
  assert.equal(await failurePage.getByText(/RFQ attempt reference:/).count(), 0);
  assert.equal(blockedPosts, 0, "Integrity scenarios must not send any real RFQ POST.");
  assert.equal(
    await failurePage.evaluate(() => (window as IntegrityWindow).__rfqIntegrity?.count),
    1,
  );
  await context.close();
  console.log(
    "RFQ pending integrity: disabled controls, immutable summary, cross-tab list and failure snapshot passed.",
  );
}

try {
  let ready = false;
  const deadline = Date.now() + 30_000;
  while (!exited && Date.now() < deadline) {
    try {
      const response = await fetch(`${origin}/rfq`, { signal: AbortSignal.timeout(1000) });
      await response.body?.cancel();
      if (response.status === 200) {
        ready = true;
        break;
      }
    } catch {
      // The owned local server can take a moment to bind its port.
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  assert.ok(ready && !exited, "Owned local RFQ test server unavailable.");

  browser = await chromium.launch({
    headless: true,
    ...(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {}),
    ...(process.env.PLAYWRIGHT_EXECUTABLE_PATH
      ? { executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH }
      : {}),
  });
  await verifyAttachmentCountRecovery(browser);
  await verifyHomepagePartSearch(browser);
  await verifyProductIdentificationDrafts(browser);
  await verifyPreHydrationGuard(browser);
  await verifyRfqListHydrationGuard(browser);
  await verifyMobileBriefAccess(browser);
  await verifyBuilderHydrationGuard(browser);
  await verifyAttachmentErrorDescription(browser);
  await verifyPendingSubmissionIntegrity(browser);
  const context = await browser.newContext({ serviceWorkers: "block" });
  await context.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== origin) {
      return route.abort();
    }
    if (url.pathname === "/api/rfq" && request.method() === "POST") {
      postCount++;
      return route.abort();
    }
    assert.ok(["GET", "HEAD"].includes(request.method()), "Unexpected mutating request.");
    return route.continue();
  });

  for (const width of [390, 1440]) {
    const draftPage = await context.newPage();
    await draftPage.setViewportSize({ width, height: 900 });
    const product = "Product: MIG Contact Tip\nSKU: AF-MIG-CT-0004";
    const query = new URLSearchParams({ product, quantity: "500 pcs" });
    assert.equal((await draftPage.goto(`${origin}/rfq?${query}`))?.status(), 200);
    assert.equal(await draftPage.locator("[data-rfq-product-reference]").count(), 0);
    assert.equal(await draftPage.locator("#selected-products").isVisible(), true);
    await draftPage.locator("#message").fill("Keep this buyer note.");
    await draftPage.getByText("Quick RFQ starters", { exact: true }).click();
    const starter = draftPage.getByRole("button", { name: /Mixed consumables list/ });
    await starter.click();
    const requirements = draftPage.locator("#productRequirements");
    const once = await requirements.inputValue();
    assert.ok(once.startsWith(product + "\n\n"));
    assert.ok(once.includes("Mixed welding consumables inquiry"));
    await starter.click();
    assert.equal(await requirements.inputValue(), once);
    assert.equal(await draftPage.locator("#quantity").inputValue(), "500 pcs");
    assert.equal(await draftPage.locator("#message").inputValue(), "Keep this buyer note.");
    const longDraft = "A".repeat(7998);
    await requirements.fill(longDraft);
    await starter.click();
    assert.equal(await requirements.inputValue(), longDraft);
    assert.match(
      (await draftPage.locator("#productRequirements-error").textContent()) ?? "",
      /would exceed/,
    );
    assert.equal(postCount, 0, "Applying a starter must not submit a real RFQ.");
    await draftPage.close();
  }

  const preflightPage = await context.newPage();
  preflightPage.on("pageerror", (error) => pageErrors.push(error.message));
  assert.equal(
    (await preflightPage.goto(`${origin}/rfq`, { waitUntil: "networkidle" }))?.status(),
    200,
  );
  await fillValidForm(preflightPage);
  await preflightPage.evaluate(() => {
    Object.defineProperty(window, "FormData", {
      configurable: true,
      value: class extends FormData {
        constructor() {
          super();
          throw new Error("Synthetic form preparation failure");
        }
      },
    });
  });
  await preflightPage.getByRole("button", { name: "Submit RFQ" }).click();
  await preflightPage
    .getByRole("alert")
    .getByText(/was not sent/i)
    .waitFor();
  assert.equal(await preflightPage.getByRole("button", { name: "Submit RFQ" }).isEnabled(), true);
  assert.equal(await preflightPage.locator("#email").inputValue(), "buyer@example.com");
  assert.equal(postCount, 0, "Preflight failure must not send an RFQ.");
  await preflightPage.close();

  const responsePage = await context.newPage();
  responsePage.on("pageerror", (error) => pageErrors.push(error.message));
  assert.equal(
    (await responsePage.goto(`${origin}/rfq`, { waitUntil: "networkidle" }))?.status(),
    200,
  );
  await fillValidForm(responsePage);
  await responsePage.evaluate(() => {
    type RfqMock = {
      count: number;
      tokens: string[];
      mode: "pending" | "network" | "stall";
      resolve?: (response: Response) => void;
    };
    const testWindow = window as Window & { __rfqMock?: RfqMock };
    const mock: RfqMock = { count: 0, tokens: [], mode: "pending" };
    testWindow.__rfqMock = mock;
    const originalFetch = window.fetch.bind(window);
    window.fetch = (input, init) => {
      if (input === "/api/rfq" && init?.method === "POST") {
        mock.count++;
        mock.tokens.push(String((init.body as FormData).get("submissionToken")));
        return mock.mode === "network"
          ? Promise.reject(new TypeError("Synthetic network failure"))
          : new Promise<Response>((resolve) => {
              mock.resolve = resolve;
            });
      }
      return originalFetch(input, init);
    };
  });
  await responsePage.getByRole("button", { name: "Submit RFQ" }).click();
  await responsePage
    .locator("#rfq-submit-status")
    .getByText(/RFQ attempt reference: AF-RFQ-.*Delivery is not confirmed/i)
    .waitFor();
  assert.equal(
    await responsePage.evaluate(
      () => (window as unknown as Window & { __rfqMock: { count: number } }).__rfqMock.count,
    ),
    1,
  );
  await responsePage.evaluate((reference) => {
    const mock = (
      window as unknown as Window & { __rfqMock: { resolve?: (response: Response) => void } }
    ).__rfqMock;
    mock.resolve?.(
      new Response(
        JSON.stringify({
          ok: false,
          reference,
          errors: {
            quantity: "Synthetic correction only.",
            attachments: "Synthetic attachment correction only.",
          },
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", "X-RFQ-Reference": reference },
        },
      ),
    );
  }, serverReference);
  await responsePage.getByText("Synthetic correction only.").waitFor();
  await responsePage.getByText("Synthetic attachment correction only.").waitFor();
  assert.equal(
    await responsePage.locator("#attachments").getAttribute("aria-describedby"),
    "attachments-help attachments-error",
    "A server attachment correction must be associated with the file input.",
  );
  await responsePage.locator('p[role="status"]').filter({ hasText: serverReference }).waitFor();
  assert.equal(postCount, 0, "The browser test must not send a real RFQ POST.");
  assert.equal(await responsePage.getByRole("button", { name: "Submit RFQ" }).isEnabled(), true);
  assert.equal(await responsePage.getByText("Inquiry Submitted").count(), 0);

  await responsePage.evaluate(() => {
    (window as unknown as Window & { __rfqMock: { mode: "network" | "pending" } }).__rfqMock.mode =
      "network";
  });
  await responsePage.getByRole("button", { name: "Submit RFQ" }).click();
  await responsePage
    .getByRole("alert")
    .getByText(/check your email.*before submitting again/i)
    .waitFor();
  await responsePage
    .getByRole("alert")
    .getByText(/RFQ attempt reference: AF-RFQ-/i)
    .waitFor();
  assert.equal(await responsePage.getByRole("button", { name: "Submit RFQ" }).isEnabled(), true);
  await responsePage.waitForTimeout(250);
  assert.equal(
    await responsePage.evaluate(
      () => (window as unknown as Window & { __rfqMock: { count: number } }).__rfqMock.count,
    ),
    2,
    "An ambiguous network failure must not auto-resubmit.",
  );
  assert.equal(postCount, 0, "The browser test must not send a real RFQ POST.");
  assert.deepEqual(pageErrors, []);

  await responsePage.clock.install();
  await responsePage.evaluate(() => {
    (
      window as unknown as Window & { __rfqMock: { mode: "pending" | "network" | "stall" } }
    ).__rfqMock.mode = "stall";
  });
  await responsePage.getByRole("button", { name: "Submit RFQ" }).click();
  await responsePage
    .locator("#rfq-submit-status")
    .getByText(/RFQ attempt reference: AF-RFQ-.*Delivery is not confirmed/i)
    .waitFor();
  await responsePage.clock.fastForward(45_001);
  await responsePage
    .getByRole("alert")
    .getByText(/within 45 seconds/i)
    .waitFor();
  assert.equal(await responsePage.getByRole("button", { name: "Submit RFQ" }).isEnabled(), true);
  assert.equal(
    await responsePage.evaluate(
      () => (window as unknown as Window & { __rfqMock: { count: number } }).__rfqMock.count,
    ),
    3,
    "A stalled protected fetch must not auto-resubmit.",
  );
  assert.equal(postCount, 0, "A stalled protected fetch must not reach a real RFQ POST.");
  assert.equal(
    await responsePage.evaluate(
      () =>
        new Set(
          (window as unknown as Window & { __rfqMock: { tokens: string[] } }).__rfqMock.tokens,
        ).size,
    ),
    1,
    "Deliberate retries of the same unchanged payload must retain one idempotency token.",
  );
  await responsePage.evaluate((reference) => {
    const mock = (
      window as unknown as Window & {
        __rfqMock: { resolve?: (response: Response) => void };
      }
    ).__rfqMock;
    mock.resolve?.(
      new Response(JSON.stringify({ ok: true, reference, emailProviderAccepted: true }), {
        status: 200,
        headers: { "Content-Type": "application/json", "X-RFQ-Reference": reference },
      }),
    );
  }, serverReference);
  await responsePage.waitForTimeout(100);
  assert.equal(await responsePage.getByText("Inquiry Submitted").count(), 0);
  assert.equal(
    await responsePage.getByRole("alert").filter({ hasText: "within 45 seconds" }).count(),
    1,
    "Late fetch resolution must not replace the RFQ timeout warning.",
  );
  await context.close();
  console.log(
    "RFQ browser: preflight recovery, 400 reference, network failure and stalled fetch passed.",
  );
} finally {
  await browser?.close();
  if (!exited) server.kill();
  const timeout = setTimeout(() => {
    if (!exited) server.kill("SIGKILL");
  }, 5000);
  await closed;
  clearTimeout(timeout);
}
