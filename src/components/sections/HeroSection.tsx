import Image from "next/image";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { companyConfig } from "@/config/company";
import { homeContent } from "@/config/content";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  const { hero } = homeContent;

  return (
    <section className="relative flex min-h-[82vh] items-center overflow-hidden bg-navy text-white">
      {/* Background Industrial Photography */}
      <Image
        src={companyConfig.images.hero}
        alt="Industrial workforce and engineering operations"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-30"
      />

      {/* Solid-toned corporate overlay for crisp text legibility */}
      <div className="absolute inset-0 bg-navy/75" aria-hidden="true" />
      <div
        className="absolute inset-y-0 left-0 w-full max-w-4xl bg-navy-dark/55"
        aria-hidden="true"
      />

      <Container className="relative z-10 py-20 sm:py-28 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Hero Content */}
          <div className="animate-fade-in-up lg:col-span-8">
            {/* Company Motto Badge */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-navy-dark/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur-xs">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
              <span>{companyConfig.motto}</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {hero.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href={hero.primaryCta.href} variant="gold" size="lg">
                {hero.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href={hero.secondaryCta.href}
                variant="outlineLight"
                size="lg"
              >
                {hero.secondaryCta.label}
              </Button>
            </div>

            {/* Trust Strip */}
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-xs font-medium text-white/75 sm:text-sm">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
                Headquartered in Yekepa, Nimba County, Liberia
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                Mining, Construction &amp; Industrial Staffing
              </span>
            </div>
          </div>

          {/* Right Official CWSL Seal */}
          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <div className="relative flex flex-col items-center rounded-2xl border border-white/15 bg-navy-dark/60 p-6 text-center backdrop-blur-sm sm:p-8">
              <div className="relative h-48 w-48 overflow-hidden rounded-full border-4 border-gold/80 bg-white p-1.5 shadow-2xl sm:h-56 sm:w-56">
                <Image
                  src={companyConfig.images.logo}
                  alt="Official Seal of Community Workforce Solutions Liberia Incorporated"
                  fill
                  priority
                  sizes="(max-width: 640px) 192px, 224px"
                  className="object-contain p-1"
                />
              </div>
              <p className="mt-4 font-heading text-sm font-bold tracking-wide text-white">
                {companyConfig.shortName} Liberia Inc.
              </p>
              <p className="mt-1 text-xs text-gold">Established 2026</p>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Gold Accent Line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gold"
        aria-hidden="true"
      />
    </section>
  );
}