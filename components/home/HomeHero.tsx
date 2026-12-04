import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="relative isolate overflow-hidden bg-arc-midnight text-white"
    >
      <Image
        src="/images/site/arcfort-hero-welding-workshop.png"
        alt="Representative welding equipment, torches and consumables in an industrial work setting"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-[66%_center] sm:object-[62%_center]"
      />
      <div
        className="absolute inset-0 -z-10 bg-arc-midnight/80 lg:bg-transparent lg:bg-[linear-gradient(90deg,theme(colors.arc.midnight/0.92)_0%,theme(colors.arc.midnight/0.84)_48%,theme(colors.arc.midnight/0.72)_75%,theme(colors.arc.midnight/0.28)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-arc-midnight/90 to-transparent"
        aria-hidden="true"
      />

      <Container className="flex items-center pb-14 pt-7 sm:min-h-[36rem] sm:py-16 lg:min-h-[38rem]">
        <div className="w-full max-w-3xl">
          <p className="text-sm font-bold uppercase text-slate-200">
            ArcFort Weld | Welding & Cutting
          </p>
          <h1
            id="home-hero-title"
            className="mt-5 text-balance font-display text-[2.5rem] font-extrabold leading-[1.06] text-white sm:text-5xl lg:text-[4rem]"
          >
            Find welding equipment and replacement parts.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-200 sm:text-xl sm:leading-8">
            Welding equipment, torch parts and consumables for industrial buyers, distributors and
            OEM partners.
          </p>
          <div data-hide-sticky-contact-when-visible className="mt-5 max-w-xl">
            <form action="/products#product-catalog" method="get" role="search">
              <label htmlFor="home-part-search" className="font-bold text-white">
                Search by model, part name or SKU
              </label>
              <div className="mt-2 flex">
                <input
                  id="home-part-search"
                  name="q"
                  type="search"
                  maxLength={100}
                  placeholder="e.g. AF-MIG-CT-0005"
                  className="min-h-12 min-w-0 flex-1 bg-white text-base text-arc-midnight"
                />
                <button type="submit" className="button-base bg-arc-blue px-4 text-white">
                  Search
                </button>
              </div>
            </form>
            <div className="mt-2 flex flex-wrap items-center gap-x-5">
              <ButtonLink href="/products#product-categories" variant="onDark">
                Browse Categories
              </ButtonLink>
              <Link href="/rfq" className="inline-flex min-h-11 items-center font-bold underline">
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </Container>

      <div
        data-nosnippet
        className="caption-text absolute bottom-4 right-5 !text-white/90 sm:bottom-6 sm:right-8"
      >
        Representative industrial product visual
      </div>
    </section>
  );
}
