"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  getProductImageDisclosureLabel,
  type ProductImageEvidenceState,
} from "@/lib/content/product-image-evidence";
import type { ProductImageAssetRole } from "@/lib/content/schemas";

export type ProductGalleryImage = {
  assetId: string;
  publicPath: string;
  altText: string;
  role: ProductImageAssetRole;
  evidenceState: ProductImageEvidenceState;
};

type ProductGalleryViewerProps = {
  images: ProductGalleryImage[];
  productTitle: string;
};

function getImageDisclosure(image: ProductGalleryImage) {
  return getProductImageDisclosureLabel(image.evidenceState, image.role);
}

export function ProductGalleryViewer({ images, productTitle }: ProductGalleryViewerProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const selectedImage = images[selectedIndex] ?? images[0];

  useEffect(() => {
    setReady(true);
  }, []);

  return (
    <div data-nosnippet data-snippet-region="product-visual">
      <figure className="relative border border-arc-line bg-white">
        <div className="relative aspect-[16/9] max-h-80 bg-white lg:aspect-square lg:max-h-none">
          <Image
            key={selectedImage.assetId}
            src={selectedImage.publicPath}
            alt={selectedImage.altText}
            fill
            priority={selectedIndex === 0}
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="object-contain p-2 sm:p-4 lg:p-6"
            quality={90}
          />
        </div>
        <figcaption className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 border-t border-arc-line bg-arc-frost px-3 py-2 text-sm leading-5 text-slate-600 sm:px-4">
          <span>{getImageDisclosure(selectedImage)}</span>
          <a
            href={selectedImage.publicPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-bold text-arc-blue transition after:absolute after:inset-0 after:cursor-zoom-in hover:text-arc-copper focus-visible:after:ring-2 focus-visible:after:ring-arc-blue"
          >
            View full image{" "}
            <span className="ml-2" aria-hidden="true">
              &rarr;
            </span>
          </a>
        </figcaption>
      </figure>

      {images.length > 1 ? (
        <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {images.slice(0, 5).map((image, index) => (
            <button
              key={image.assetId}
              type="button"
              disabled={!ready}
              onClick={() => setSelectedIndex(index)}
              aria-pressed={selectedIndex === index}
              aria-label={`Show ${productTitle} ${getImageDisclosure(image).toLowerCase()}`}
              title={ready ? undefined : "Preparing image gallery"}
              className={`relative aspect-square overflow-hidden border bg-white transition disabled:cursor-wait disabled:opacity-60 ${
                selectedIndex === index
                  ? "border-arc-blue ring-1 ring-arc-blue"
                  : "border-arc-line hover:border-arc-blue"
              }`}
            >
              <Image
                src={image.publicPath}
                alt=""
                fill
                sizes="(min-width: 1024px) 10vw, 22vw"
                className="object-contain p-2"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
