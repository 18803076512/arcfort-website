import { getPhotoGuide, ProductPhotoGuide } from "@/components/content/ProductPhotoGuide";
import { ProductGalleryViewer } from "@/components/content/ProductGalleryViewer";
import { getPartInquiryLinks } from "@/lib/content/product-identification-rfq";
import type { Product } from "@/lib/content/schemas";
import {
  getProductImageDisclosureLabel,
  getProductImageEvidenceState,
} from "@/lib/content/product-image-evidence";
import { getDisplayEligibleProductImageAssets } from "@/lib/content/product-images";

type ProductGalleryProps = {
  product: Product;
  rfqPrompt: string;
};

export function ProductGallery({ product, rfqPrompt }: ProductGalleryProps) {
  const images = getDisplayEligibleProductImageAssets(product);
  const [mainImage] = images;

  if (!mainImage) {
    const guide = getPhotoGuide(product.sku, product.mainImage);
    if (guide)
      return (
        <ProductPhotoGuide guide={guide} inquiries={getPartInquiryLinks(product.sku, rfqPrompt)} />
      );

    return (
      <div data-nosnippet data-snippet-region="product-visual">
        <figure className="border border-arc-line bg-arc-frost">
          <div className="flex items-center justify-center p-6 sm:p-8 lg:aspect-[5/4]">
            <div className="max-w-sm text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center border border-arc-midnight bg-white font-display text-lg font-black text-arc-midnight">
                AF
              </span>
              <p className="mt-5 font-display text-xl font-black text-arc-midnight">
                Request a matching product photo
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Send the model, drawing or reference photo so the required product geometry can be
                checked before quotation.
              </p>
            </div>
          </div>
        </figure>
      </div>
    );
  }

  // Resolve captions here so the viewer never imports the private review holds.
  return (
    <ProductGalleryViewer
      productTitle={product.title}
      images={images.map((image) => ({
        assetId: image.assetId,
        publicPath: image.publicPath,
        altText: image.altText,
        disclosure: getProductImageDisclosureLabel(getProductImageEvidenceState(image), image.role),
      }))}
    />
  );
}
