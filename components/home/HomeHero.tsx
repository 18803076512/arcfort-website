import Image from "next/image";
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

      <Container className="flex min-h-[34rem] items-center py-12 sm:min-h-[36rem] sm:py-16 lg:min-h-[38rem]">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase text-slate-200">
            ArcFort Weld | Welding & Cutting
          </p>
          <h1
            id="home-hero-title"
            className="mt-5 text-balance font-display text-[2.5rem] font-extrabold leading-[1.06] text-white sm:text-5xl lg:text-[4rem]"
          >
            Engineered for Welding.
            <span className="mt-2 block">Built for Industry.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 sm:text-xl sm:leading-8">
            Welding equipment, torch parts and consumables for industrial buyers, distributors and
            OEM partners.
          </p>
          <div
            data-hide-sticky-contact-when-visible
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <ButtonLink href="/products" className="w-full sm:w-auto">
              Explore Products
            </ButtonLink>
            <ButtonLink href="/rfq" variant="onDark" className="w-full sm:w-auto">
              Request a Quote
            </ButtonLink>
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
