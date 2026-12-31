import { EquipmentIcon } from "@/components/content/EquipmentIcon";
import Image from "next/image";
import { getSystemPreview } from "@/lib/content/product-previews";

export function ProductMenuImage({ href, mobile = false }: { href: string; mobile?: boolean }) {
  const preview = getSystemPreview(href.replace(/^\/products\//, ""));
  if (!preview && href !== "/products/welding-machines") return null;

  return (
    <span
      aria-hidden="true"
      className={
        mobile ? "relative size-10 shrink-0 sm:size-14" : "relative mb-3 block h-24 w-full"
      }
    >
      {preview ? (
        <Image
          src={preview.src}
          fill
          sizes={mobile ? "(min-width: 640px) 56px, 40px" : "168px"}
          alt=""
          className="object-contain"
        />
      ) : (
        <EquipmentIcon />
      )}
    </span>
  );
}
