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
  ["/images/products/mig-mag-welding-torch.jpg", "Markings along the torch cable are unreadable."],
  ["/images/products/tig-welding-torch.jpg", "The catalog crop names a third-party brand."],
  ["/images/products/wire-feeder.jpg", "Labels on the feeder cannot be verified."],
  [
    "/images/products/stud-welding-gun.jpg",
    "The model prefix and gun label may identify a supplier.",
  ],
  ["/images/products/welding-wire.jpg", "The spool has partial labels and embossed text."],
  ["/images/products/electrode-holder.jpg", "The holder handle has unreadable lettering."],
  ["/images/products/welding-cable-supplier.jpg", "The cable ends show certification symbols."],
  ["/images/products/dinse-connector.jpg", "The connector face carries certification symbols."],
  [
    "/images/products/stud-welding-accessories.jpg",
    "The gun label in the accessories panel is unreadable.",
  ],
  [
    "/images/products/wire-feeder-accessories.jpg",
    "The drive and control unit have unreadable labels.",
  ],
  ["/images/products/co2-flowmeter.jpg", "A circular mark on the regulator is indistinct."],
]);

export function getProductImageHold(publicPath: string) {
  return imageReviewHolds.get(publicPath);
}

export const heldProductImagePaths = [...imageReviewHolds.keys()];
