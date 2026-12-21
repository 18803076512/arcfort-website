import Link from "next/link";
import { getBuyerGuideForCategory } from "@/lib/content/topic-links";

const partsGuides = [
  { label: "MIG tip size & thread", guide: getBuyerGuideForCategory("mig-mag-torch-parts") },
  { label: "TIG part names", guide: getBuyerGuideForCategory("tig-torch-parts") },
  { label: "Plasma consumables", guide: getBuyerGuideForCategory("plasma-cutting-consumables") },
];
const machineGuide = {
  label: "Machine checklist",
  guide: getBuyerGuideForCategory("welding-machines"),
};
const linkStyle =
  "inline-flex min-h-11 items-center text-sm font-bold text-arc-blue underline underline-offset-4 hover:text-arc-copper";

export function SourcingBriefLinks({ guideSlug }: { guideSlug?: string }) {
  const path = `/guides/${guideSlug}`;
  const isPartsGuide = partsGuides.some(({ guide }) => guide.href === path);
  const distributor = !guideSlug || isPartsGuide || path === machineGuide.guide.href;
  const oem =
    !guideSlug || isPartsGuide || guideSlug === "oem-welding-products-private-label-guide";
  if (!distributor && !oem) return null;

  return (
    <div data-nosnippet className="mt-2 flex flex-wrap gap-x-5">
      {distributor ? (
        <Link
          href="/distributor-supply#distributor-rfq-builder"
          prefetch={false}
          className={linkStyle}
        >
          Distributor sourcing brief
        </Link>
      ) : null}
      {oem ? (
        <Link href="/oem-service#oem-rfq-builder" prefetch={false} className={linkStyle}>
          OEM project brief
        </Link>
      ) : null}
    </div>
  );
}

export function ProductGuideLinks({ includeMachines = false }: { includeMachines?: boolean }) {
  const guides = includeMachines ? [...partsGuides, machineGuide] : partsGuides;
  return (
    <div data-nosnippet className="mt-6 flex flex-wrap items-center gap-x-6">
      <span className="w-full text-sm font-semibold text-slate-600 sm:w-auto">
        Selection guides
      </span>
      {guides.map(({ label, guide }) => (
        <Link key={guide.href} href={guide.href} prefetch={false} className={linkStyle}>
          {label}
        </Link>
      ))}
    </div>
  );
}
