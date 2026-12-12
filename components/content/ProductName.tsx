import { getContactTipReference } from "@/lib/content/product-presentation";
import type { Product } from "@/lib/content/schemas";

export function ProductName({ product }: { product: Product }) {
  const reference = getContactTipReference(product);
  if (!reference) return product.title;

  return (
    <>
      {reference.name} <span className="inline-block text-arc-blue">{reference.label}</span>
    </>
  );
}
