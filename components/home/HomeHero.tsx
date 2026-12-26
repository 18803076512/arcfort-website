import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import styles from "./HomeHero.module.css";

const sourcingPaths = [
  {
    label: "Distributor supply",
    href: "/distributor-supply",
    icon: "m3 7 9-5 9 5v10l-9 5-9-5zm0 0 9 5 9-5M12 12v10M7.5 4.5l9 5v5",
  },
  {
    label: "OEM projects",
    href: "/oem-service",
    icon: "M3 21v-5L17 2l5 5-14 14zM13 6l5 5M3 16l5 5M12 21h10",
  },
];

export function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="relative isolate overflow-hidden bg-arc-midnight text-white"
    >
      <figure className={styles.scene}>
        <Image
          src="/images/site/arcfort-hero-welding-workshop.png"
          alt="Representative welding equipment, torches and consumables in an industrial work setting"
          fill
          priority
          sizes="(min-width: 768px) 72vw, 100vw"
          className="object-cover object-[60%_65%] md:object-[center_57%]"
        />
        <figcaption className="absolute bottom-3 right-3 z-10 bg-arc-midnight/90 px-2 py-1 text-xs leading-5 text-white sm:right-6">
          <span data-nosnippet className="hidden min-[360px]:inline">
            Illustrative workshop scene
          </span>
          <span data-nosnippet className="min-[360px]:hidden">
            Illustrative scene
          </span>
        </figcaption>
      </figure>

      <Container className="relative z-10">
        <div className="w-full pb-36 pt-6 min-[375px]:pb-40 sm:pt-10 md:w-[60%] md:pb-14 md:pt-14 lg:w-[55%] lg:max-w-[42rem] lg:pb-20 lg:pt-16 xl:pt-20">
          <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.11em] text-slate-200 before:h-0.5 before:w-5 before:bg-[#ff8140] sm:gap-3 sm:before:w-8">
            Welding &amp; cutting supply
          </p>
          <h1
            id="home-hero-title"
            className="mt-4 font-display text-[clamp(1.625rem,8.4vw,3.75rem)] font-extrabold leading-[1.055] tracking-[-0.05em] text-white md:text-[clamp(2.4rem,4.95vw,4.45rem)]"
          >
            Welding parts for <span className="block">distributors &amp; OEMs</span>
          </h1>
          <p className="mt-4 max-w-[49ch] text-pretty text-base leading-6 text-slate-200 sm:mt-5 sm:text-lg sm:leading-7">
            Source torch parts, cutting consumables and equipment. Start with a part number or a
            mixed purchase list.
          </p>

          <div data-hide-sticky-contact-when-visible className="mt-5 max-w-xl sm:mt-6">
            <form action="/products#product-catalog" method="get" role="search">
              <label htmlFor="home-part-search" className="sr-only">
                Search by model, part name or SKU
              </label>
              <div className="flex items-center rounded-control bg-white p-1 focus-within:ring-2 focus-within:ring-sky-300 focus-within:ring-offset-2 focus-within:ring-offset-arc-midnight">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="ml-2 size-4 shrink-0 text-slate-600 sm:size-5"
                >
                  <circle cx="10" cy="10" r="7" />
                  <path d="m15 15 6 6" />
                </svg>
                <input
                  id="home-part-search"
                  name="q"
                  type="search"
                  maxLength={100}
                  placeholder="Part or SKU, e.g. M6"
                  className="min-h-11 min-w-0 flex-1 border-0 bg-white px-2 text-base text-arc-midnight placeholder:text-slate-600 focus:ring-0 focus-visible:outline-none sm:px-3"
                />
                <button
                  type="submit"
                  className="button-base button-primary min-h-11 px-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white sm:px-6"
                >
                  Search
                </button>
              </div>
            </form>

            <div className="mt-2 flex flex-wrap items-center gap-x-4 sm:gap-x-8">
              {sourcingPaths.map(({ label, href, icon }) => (
                <Link
                  key={href}
                  href={href}
                  prefetch={false}
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-white underline-offset-4 hover:underline focus-visible:outline-white sm:gap-2.5 sm:text-base"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                    className="size-4 text-[#ff8140] sm:size-5"
                  >
                    <path d={icon} />
                  </svg>
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="#product-systems"
            className="absolute bottom-1 inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-white sm:bottom-3 sm:gap-2 sm:text-sm"
          >
            <span aria-hidden="true">&darr;</span> Browse Categories
          </Link>
        </div>
      </Container>
    </section>
  );
}
