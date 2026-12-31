import Image from "next/image";
import type { getRfqPreviews } from "@/lib/content/product-previews";

export type RfqPreviews = ReturnType<typeof getRfqPreviews>;

export function RfqProductImage({
  preview,
  dark = false,
}: {
  preview?: RfqPreviews[number];
  dark?: boolean;
}) {
  if (!preview) return null;

  return (
    <div data-nosnippet data-rfq-preview className="w-20 shrink-0 text-center sm:w-24">
      <figure>
        <div className="relative h-16 overflow-hidden rounded-control border border-arc-line bg-white sm:h-20">
          <Image
            src={preview.src}
            alt=""
            fill
            sizes="(min-width: 640px) 96px, 80px"
            className="object-contain p-1"
          />
        </div>
        <figcaption
          className={`mt-1 text-xs leading-4 ${dark ? "text-slate-300" : "text-slate-600"}`}
        >
          {preview.label}
        </figcaption>
      </figure>
    </div>
  );
}
