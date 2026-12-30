// Deny-only review holds for existing files. A hold cannot authorize new media or
// change a product's publication status. Clear it only after review of a replacement.
const imageReviewHolds = new Map([
  [
    "/images/products/mig-torch-switch.jpg",
    "The catalog illustration on PDF page 19 shows a connector.",
  ],
  [
    "/images/products/spot-welding-electrode.jpg",
    "The photo also illustrates plasma nozzles. Verify a spot electrode separately against PDF page 58.",
  ],
]);

export function getProductImageHold(publicPath: string) {
  return imageReviewHolds.get(publicPath);
}

export const heldProductImagePaths = [...imageReviewHolds.keys()];
