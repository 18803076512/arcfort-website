import { homepageProductSystems } from "../../content/homepage.ts";
import { products } from "../../content/products.ts";
import {
  getProductImageDisclosureLabel,
  getProductImageEvidenceState,
} from "./product-image-evidence.ts";
import { getDisplayEligibleProductImageAssets } from "./product-images.ts";
import type { Product } from "./schemas.ts";

// Keep the asset register and all provenance fields on the server.
export function getMainImagePreview(product: Product) {
  const main = getDisplayEligibleProductImageAssets(product).find(
    (asset) => asset.role === "main" && asset.publicPath === product.mainImage,
  );
  if (!main) return undefined;
  return {
    src: main.publicPath,
    label: getProductImageDisclosureLabel(getProductImageEvidenceState(main)),
  };
}

export function getSystemPreview(categorySlug: string) {
  const system = homepageProductSystems.find((item) => item.categorySlug === categorySlug);
  const product = products.find(
    (item) => item.categorySlug === categorySlug && item.sku === system?.representativeSku,
  );
  return product && getMainImagePreview(product);
}

export function getRfqPreviews() {
  return products.flatMap((product) => {
    const preview = getMainImagePreview(product);
    if (!preview) return [];
    return [
      {
        sku: product.sku,
        name: product.title,
        categorySlug: product.categorySlug,
        slug: product.slug,
        ...preview,
      },
    ];
  });
}
