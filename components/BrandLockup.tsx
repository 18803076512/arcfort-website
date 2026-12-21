import { siteConfig } from "@/lib/content/site";

type BrandLockupProps = {
  inverse?: boolean;
  compact?: boolean;
};

export function BrandLockup({ inverse = false, compact = false }: BrandLockupProps) {
  return (
    <span
      className={`inline-flex min-h-11 items-center gap-1.5 align-middle sm:gap-2.5 ${inverse ? "text-white" : "text-arc-midnight"}`}
    >
      <span
        data-brand-mark
        aria-hidden="true"
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-sm border font-display font-black ${
          compact ? "size-8 text-sm" : "size-8 text-sm min-[360px]:size-9 sm:size-11 sm:text-base"
        } ${
          inverse
            ? "border-white/30 bg-white text-arc-midnight"
            : "border-arc-midnight bg-arc-midnight text-white"
        }`}
      >
        AF
        <span className="absolute inset-x-0 bottom-0 h-1 bg-arc-signal" aria-hidden="true" />
      </span>
      <span
        data-brand-name
        className="whitespace-nowrap font-display text-base font-extrabold leading-none tracking-[-0.045em] min-[360px]:text-lg sm:text-2xl"
      >
        {siteConfig.shortName}
      </span>
    </span>
  );
}
