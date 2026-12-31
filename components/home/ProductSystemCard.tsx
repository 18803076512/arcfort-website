import { EquipmentIcon } from "@/components/content/EquipmentIcon";
import Image from "next/image";
import Link from "next/link";

type ProductSystemCardProps = {
  href: string;
  title: string;
  range: string;
  preview?: { src: string; label: string };
  compact?: boolean;
  homepage?: boolean;
};

export function ProductSystemCard({
  href,
  title,
  range,
  preview,
  compact = false,
  homepage = false,
}: ProductSystemCardProps) {
  const useIcon = !preview && href === "/products/welding-machines";
  if (homepage) {
    return (
      <article className="h-full">
        <Link
          href={href}
          className="group flex h-full flex-col items-center justify-between gap-2 rounded-control border border-arc-line bg-white p-2 text-center transition-colors hover:border-arc-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-arc-blue sm:flex-row-reverse sm:p-4 sm:text-left xl:p-5"
        >
          {(preview || useIcon) && (
            <div
              data-nosnippet
              className="relative size-20 shrink-0 min-[375px]:size-24 sm:size-24 lg:size-28 xl:size-32"
            >
              {preview ? (
                <Image
                  src={preview.src}
                  alt={preview.label}
                  fill
                  sizes="(min-width: 1280px) 128px, (min-width: 1024px) 112px, (min-width: 375px) 96px, 80px"
                  className="object-contain"
                />
              ) : (
                <EquipmentIcon />
              )}
            </div>
          )}
          <div className="flex min-h-10 flex-1 items-center sm:block">
            <h3 className="font-display text-sm font-bold leading-tight text-arc-midnight group-hover:text-arc-blue min-[390px]:text-base sm:text-lg xl:text-xl">
              {title}
            </h3>
            <p className="sr-only sm:not-sr-only sm:mt-2 sm:text-sm sm:leading-5 sm:text-slate-600">
              {range}
            </p>
            <span aria-hidden="true" className="mt-2 hidden text-xl text-arc-blue sm:block">
              &rarr;
            </span>
          </div>
        </Link>
      </article>
    );
  }
  return (
    <article className="group h-full overflow-hidden rounded-md border border-arc-line bg-white transition hover:border-slate-300 hover:shadow-industrial">
      <Link
        href={href}
        className={`grid h-full min-h-20 items-center p-3 ${compact ? "grid-cols-1 justify-items-center gap-2 text-center sm:grid-cols-[5rem_minmax(0,1fr)] sm:justify-items-stretch sm:gap-3 sm:text-left" : "grid-cols-[5rem_minmax(0,1fr)] gap-3 md:flex md:flex-col md:gap-0 md:p-0"}`}
      >
        {(preview || useIcon) && (
          <div
            data-nosnippet
            className={`relative aspect-square overflow-hidden bg-white ${compact ? "w-16 sm:w-20" : "w-20 md:aspect-[4/3] md:w-full"}`}
          >
            {preview ? (
              <Image
                src={preview.src}
                alt={preview.label}
                fill
                sizes={compact ? "80px" : "(min-width: 1280px) 30vw, (min-width: 768px) 46vw, 80px"}
                className={`object-contain p-1 ${compact ? "" : "md:p-7 lg:p-8"}`}
              />
            ) : (
              <EquipmentIcon />
            )}
          </div>
        )}
        <div
          className={`flex min-w-0 items-center justify-between gap-3 ${!preview && !useIcon ? "col-span-full" : ""} ${compact ? "" : "md:w-full md:flex-1 md:items-end md:border-t md:border-arc-line md:px-5 md:py-5 lg:px-6 lg:py-6"}`}
        >
          <div className="min-w-0">
            <h3
              className={`font-display font-black leading-tight text-arc-midnight ${compact ? "text-base sm:text-lg" : "text-lg md:text-xl lg:text-2xl"}`}
            >
              {title}
            </h3>
            <p
              className={`mt-1 text-sm leading-5 text-slate-600 ${compact ? "hidden sm:block" : ""}`}
            >
              {range}
            </p>
          </div>
          <span
            aria-hidden="true"
            className={`shrink-0 text-xl text-arc-blue transition group-hover:translate-x-1 group-hover:text-arc-signal ${compact ? "hidden sm:inline" : ""}`}
          >
            &rarr;
          </span>
        </div>
      </Link>
    </article>
  );
}
