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
      <Container className="relative z-10 py-4 sm:py-9 lg:py-14">
        <div className="w-full lg:w-[48%] lg:pr-8">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-200 before:h-0.5 before:w-5 before:bg-sky-400 sm:gap-3 sm:tracking-[0.12em] sm:before:w-8">
            ArcFort Weld | Welding & Cutting
          </p>
          <h1
            id="home-hero-title"
            className="mt-3 max-w-[19ch] text-balance font-display text-[clamp(1.875rem,9vw,2.35rem)] font-extrabold leading-[1.04] tracking-tight text-white sm:mt-4 sm:text-5xl lg:text-[clamp(3rem,4.2vw,4.25rem)]"
          >
            Find welding equipment and replacement parts.
          </h1>
          <p className="mt-3 max-w-lg text-base leading-6 text-slate-200 sm:text-lg sm:leading-7">
            Welding equipment, torch parts and consumables for industrial buyers, distributors and
            OEM partners.
          </p>
          <div data-hide-sticky-contact-when-visible className="mt-4 max-w-xl border-t border-white/20 pt-3 sm:mt-5 sm:pt-4 lg:mt-7 lg:pt-5">
            <form action="/products#product-catalog" method="get" role="search">
              <label htmlFor="home-part-search" className="font-bold text-white">
                Search by model, part name or SKU
              </label>
              <div className="mt-2 flex overflow-hidden rounded-control border border-white/40 bg-white focus-within:ring-2 focus-within:ring-sky-300 focus-within:ring-offset-2 focus-within:ring-offset-arc-midnight">
                <input
                  id="home-part-search"
                  name="q"
                  type="search"
                  maxLength={100}
                  placeholder="e.g. AF-MIG-CT-0005"
                  className="min-h-12 min-w-0 flex-1 border-0 bg-white px-3 text-base text-arc-midnight"
                />
                <button type="submit" className="button-base bg-arc-blue px-3 text-white hover:bg-arc-deep focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white sm:px-5">
                  Search
                </button>
              </div>
            </form>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 min-[360px]:gap-x-5">
              <ButtonLink href="#product-systems" variant="onDark" className="px-2 min-[360px]:px-5">
                Browse Categories
              </ButtonLink>
              <Link href="/rfq" className="inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-4 min-[375px]:text-base">
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </Container>

      <figure className="relative h-28 overflow-hidden border-t border-arc-bright min-[375px]:h-36 sm:h-52 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2 lg:border-l lg:border-t-0">
        <Image
          src="/images/site/arcfort-hero-welding-workshop.png"
          alt="Representative welding equipment, torches and consumables in an industrial work setting"
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-[68%_65%]"
        />
        <figcaption
          className="absolute bottom-0 right-0 border-l-2 border-sky-400 bg-arc-midnight/95 px-3 py-1.5 text-xs leading-5 text-white"
        >
          <span data-nosnippet>Representative industrial product visual</span>
        </figcaption>
      </figure>
    </section>
  );
}
