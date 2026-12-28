import type { Product, ProductCategory } from "@/lib/content/schemas";
import { getPublicSpecificationRows } from "./product-presentation.ts";

export type ProductCatalogSearchParams = Record<string, string | string[] | undefined>;

export const PRODUCT_CATALOG_PAGE_SIZE = 12;

function getFirstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function normalizeSearchText(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9.#+\p{Script=Han}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Preserve explicit dimensions as whole tokens. A comma without a clear unit is ambiguous.
function normalizeMillimetres(value: string) {
  return value.replace(
    /(?<![a-z0-9.,])(\d+)(?:[.,](\d{1,2}))?\s*(?:mm\b|毫米)/gu,
    (_match, whole: string, fraction = "") => {
      const decimal = fraction.replace(/0+$/, "");
      return " " + whole + (decimal ? "." + decimal : "") + "mm ";
    },
  );
}

function prepareCatalogSearch(query: string) {
  const input = query.normalize("NFKC").toLowerCase();
  const folded = input
    // Expand .8mm and ,8mm before checking signs so they cannot match a suffix of 1.8mm.
    .replace(/(?<![a-z0-9.,])([.,]\d+)(?=\s*(?:mm\b|毫米))/gu, "0$1")
    // Treat diameter signs as notation only when they prefix a single metric size.
    .replace(/(?<![a-z0-9])[øφ⌀](?=\s*\d+(?:[.,]\d{1,2})?\s*(?:mm\b|毫米))/gu, " ");
  const measured = normalizeMillimetres(folded);
  // A full ArcFort code is one identifier. Keep any accompanying words and measurements.
  const normalized = normalizeSearchText(measured).replace(
    /(?<![a-z0-9])af ?([a-z]{3,4}) ?([a-z]{2}) ?(\d{4})(?![a-z0-9])/g,
    "af$1$2$3",
  );
  // Never turn mixed-script input into a broader English search by dropping letters.
  const unsupported = /[\p{L}\p{M}\p{N}]/u.test(folded.replace(/[a-z0-9\p{Script=Han}]/gu, ""));
  // A comparison, tolerance or range cannot be narrowed to an exact catalog dimension.
  const qualified =
    /[<>≤≥≠≈±∓~≲≳]|[+]\s*\/?\s*[-−]/u.test(folded) ||
    // A mathematical minus is a sign even without a space. Keep separators like M6-1.0mm.
    /(?:−|(?:^|\s)[+-])\s*\d+(?:[.,]\d+)?\s*(?:mm\b|毫米)/u.test(folded) ||
    /(?<![a-z0-9.,])(?:\d+(?:[.,]\d+)?|[.,]\d+)\s*(?:mm|毫米)?\s*(?:[-–—−/]|to|至)\s*\d+(?:[.,]\d+)?\s*(?:mm\b|毫米)/u.test(folded);
  const ambiguous =
    qualified ||
    /(?:^|[^a-z0-9])\d+\s+[.,]\s*\d+\s*(?:mm\b|毫米)/u.test(input) ||
    /\d\s*,\s*\d|\d+\.\d{3,}\s*(?:mm\b|毫米)/u.test(measured);
  return {
    normalized,
    hint: ambiguous ? "measurement" : unsupported ? "language" : undefined,
    blocked: unsupported || ambiguous || (query.length > 0 && !normalized),
  };
}

export function isTigSwitchQuery(query: string) {
  const words = query.normalize("NFKC").toLowerCase().trim().replace(/[-\s]+/g, " ");
  return (
    /^(?:tig|gtaw) (?:(?:welding )?(?:torch|gun) )?switch(?:es)?$/.test(words) ||
    /^(?:tig|gtaw) ?(?:焊[枪槍] ?)?(?:开关|開關)$/u.test(words)
  );
}

function normalizeCompactText(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

const ignoredSearchTerms = new Set([
  "a",
  "an",
  "and",
  "factory",
  "for",
  "manufacturer",
  "manufacturers",
  "name",
  "names",
  "of",
  "oem",
  "supplier",
  "suppliers",
  "the",
  "wholesale",
  "wholesaler",
]);

const searchTermAliases: Record<string, readonly string[]> = {
  accessory: ["accessory", "part"],
  accessories: ["accessories", "parts"],
  component: ["component", "part"],
  components: ["components", "parts"],
  consumable: ["consumable", "consumables"],
  consumables: ["consumables", "consumable"],
  cutter: ["cutter", "cutting"],
  cutting: ["cutting", "cutter"],
  cups: ["cups", "cup"],
  diffusers: ["diffusers", "diffuser"],
  electrodes: ["electrodes", "electrode"],
  gtaw: ["gtaw", "tig"],
  gun: ["gun", "torch"],
  holders: ["holders", "holder"],
  liners: ["liners", "liner"],
  machines: ["machines", "machine"],
  nozzles: ["nozzles", "nozzle"],
  part: ["part", "parts"],
  parts: ["parts", "part"],
  spare: ["spare", "part"],
  spares: ["spares", "parts"],
  switches: ["switches", "switch"],
  tips: ["tips", "tip"],
  tig: ["tig", "gtaw"],
  torch: ["torch", "gun"],
  welder: ["welder", "welding"],
  welding: ["welding", "welder"],
  // Query aliases for public product names and categories, independent of fit and specifications.
  导电嘴: ["contact tip"],
  导电咀: ["contact tip"],
  導電嘴: ["contact tip"],
  導電咀: ["contact tip"],
  喷嘴: ["nozzle"],
  噴嘴: ["nozzle"],
  焊枪: ["torch", "gun"],
  焊槍: ["torch", "gun"],
  等离子: ["plasma"],
  等離子: ["plasma"],
  电极: ["electrode"],
  電極: ["electrode"],
  陶瓷杯: ["ceramic cup"],
};

const hanCharacters = /\p{Script=Han}/u;
// Recognize known names in unspaced queries such as 等离子电极. Keep unrecognized Han text.
const searchTermPattern = new RegExp(
  [
    ...Object.keys(searchTermAliases)
      .filter((term) => /^\p{Script=Han}+$/u.test(term))
      .sort((left, right) => right.length - left.length),
    "[a-z0-9.#+]+",
    "\\p{Script=Han}+",
  ].join("|"),
  "gu",
);

function getSearchTermGroups(normalizedQuery: string) {
  return (normalizedQuery.match(searchTermPattern) ?? [])
    .filter((term) => !ignoredSearchTerms.has(term))
    .map((term) => (Object.hasOwn(searchTermAliases, term) ? searchTermAliases[term] : [term]));
}

function parsePage(value: string | undefined) {
  const parsedPage = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
}

function scoreProduct(
  product: Product,
  category: ProductCategory,
  normalizedQuery: string,
  termGroups: readonly (readonly string[])[],
) {
  const title = normalizeSearchText(product.title);
  const sku = normalizeSearchText(product.sku);
  const categoryTitle = normalizeSearchText(category.title);
  // The MIG front-end buyer guide records "tip adaptor" as a market name.
  // Limit this lookup to the named holder and keep every other query term active.
  const holderLookup =
    product.sku === "AF-MIG-TH-0007" && /\btip adaptors?\b/.test(normalizedQuery)
      ? "tip adaptor tip adaptors"
      : "";
  const searchableText = normalizeSearchText(
    [
      holderLookup,
      product.title,
      product.sku,
      category.title,
      product.shortDescription,
      product.description,
      product.applications.join(" "),
      getPublicSpecificationRows(product)
        .map((row) => row.value)
        .join(" "),
    ].join(" "),
  );

  const compactQuery = normalizeCompactText(normalizedQuery);
  const compactSku = normalizeCompactText(product.sku);
  const queryHasHan = hanCharacters.test(normalizedQuery);
  // A compact SKU within a mixed query identifies the SKU without dropping the other terms.
  const matchesExactSku = !queryHasHan && compactQuery.length > 0 && compactQuery === compactSku;
  const matchesTerm = (term: string) => {
    if (/^af[a-z]{5,6}\d{4}$/.test(term)) return term === compactSku;
    if (/^\d+(?:\.\d+)?mm$/.test(term)) {
      // 1.0 mm must not match 11.0 mm, a SKU fragment, or an unrelated number.
      return normalizeMillimetres(searchableText).split(/\s+/).includes(term);
    }
    return searchableText.includes(term) || (queryHasHan && term === compactSku);
  };

  if (!matchesExactSku && !termGroups.every((terms) => terms.some(matchesTerm))) {
    return null;
  }

  let score = 100;

  if (matchesExactSku) {
    score += 1000;
  }

  if (normalizedQuery === title) {
    score += 900;
  } else if (title.startsWith(normalizedQuery)) {
    score += 500;
  } else if (title.includes(normalizedQuery)) {
    score += 300;
  }

  if (normalizedQuery === categoryTitle) {
    score += 700;
  } else if (categoryTitle.includes(normalizedQuery)) {
    score += 250;
  }

  for (const terms of termGroups) {
    if (terms.some((term) => sku.includes(term))) {
      score += 60;
    }
    if (terms.some((term) => title.includes(term))) {
      score += 40;
    }
    if (terms.some((term) => categoryTitle.includes(term))) {
      score += 10;
    }
  }

  return score;
}

export function hasProductCatalogParameters(searchParams: ProductCatalogSearchParams) {
  return ["q", "category", "page"].some((key) => {
    const value = getFirstValue(searchParams[key]);
    return typeof value === "string" && value.trim().length > 0;
  });
}

export function getProductCatalogPage({
  products,
  categories,
  searchParams,
  pageSize = PRODUCT_CATALOG_PAGE_SIZE,
}: {
  products: Product[];
  categories: ProductCategory[];
  searchParams: ProductCatalogSearchParams;
  pageSize?: number;
}) {
  const categoryMap = new Map(categories.map((category) => [category.slug, category]));
  const categoryOrder = new Map(categories.map((category, index) => [category.slug, index]));
  const rawQuery = getFirstValue(searchParams.q) ?? "";
  const query = rawQuery.trim().replace(/\s+/g, " ").slice(0, 100);
  const requestedCategorySlug = getFirstValue(searchParams.category) ?? "";
  const categorySlug = categoryMap.has(requestedCategorySlug) ? requestedCategorySlug : "";
  const {
    normalized: normalizedQuery,
    blocked: hasUnsupportedQuery,
    hint: searchHint,
  } = prepareCatalogSearch(query);
  const termGroups = getSearchTermGroups(normalizedQuery);

  const matchingProducts = products
    .filter((product) => !categorySlug || product.categorySlug === categorySlug)
    .map((product) => {
      const category = categoryMap.get(product.categorySlug);

      if (!category || hasUnsupportedQuery) {
        return null;
      }

      const score =
        termGroups.length > 0 ? scoreProduct(product, category, normalizedQuery, termGroups) : 0;

      if (score === null) {
        return null;
      }

      return { product, category, score };
    })
    .filter(
      (
        item,
      ): item is {
        product: Product;
        category: ProductCategory;
        score: number;
      } => Boolean(item),
    )
    .sort((left, right) => {
      if (right.score !== left.score) {
        return right.score - left.score;
      }

      const categoryDifference =
        (categoryOrder.get(left.product.categorySlug) ?? Number.MAX_SAFE_INTEGER) -
        (categoryOrder.get(right.product.categorySlug) ?? Number.MAX_SAFE_INTEGER);

      if (categoryDifference !== 0) {
        return categoryDifference;
      }

      return left.product.title.localeCompare(right.product.title);
    });

  const safePageSize = Math.max(1, Math.min(pageSize, 48));
  const totalMatches = matchingProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalMatches / safePageSize));
  const currentPage = Math.min(parsePage(getFirstValue(searchParams.page)), totalPages);
  const offset = (currentPage - 1) * safePageSize;
  const items = matchingProducts.slice(offset, offset + safePageSize);

  return {
    query,
    categorySlug,
    searchHint,
    selectedCategory: categorySlug ? categoryMap.get(categorySlug) : undefined,
    currentPage,
    totalPages,
    totalMatches,
    startIndex: totalMatches === 0 ? 0 : offset + 1,
    endIndex: offset + items.length,
    items,
  };
}
