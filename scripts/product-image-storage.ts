import { existsSync, lstatSync, readdirSync } from "node:fs";
import path from "node:path";

// The registry's public_path remains a stable image key, even while its file
// is held for review. Only offline tooling may resolve a key into review storage.
export const reviewImageDirectory = path.resolve("data/review/product-images");
export const publicImageDirectory = path.resolve("public/images/products");

export function productImageFile(key: string, review: boolean) {
  if (key.includes("\0") || !/^\/images\/products\/[^/\\]+\.(?:jpe?g|png|webp|avif)$/i.test(key))
    return undefined;
  const directory = review ? reviewImageDirectory : publicImageDirectory;
  const file = path.join(directory, path.basename(key));
  return existsSync(file) && lstatSync(file).isFile() ? file : undefined;
}

export function hasLocalProductImage(key: string) {
  return Boolean(productImageFile(key, false) ?? productImageFile(key, true));
}

export function listProductImageKeys(directory: string) {
  const files = readdirSync(directory, { withFileTypes: true });
  if (!lstatSync(directory).isDirectory() || files.some((file) => !file.isFile())) {
    throw new Error(`Expected only regular files in ${directory}`);
  }
  return files.map(({ name }) => `/images/products/${name}`).sort();
}
