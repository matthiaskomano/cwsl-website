import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { companyConfig } from "@/config/company";
import { homeContent } from "@/config/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function CompanyIntro() {
  const { intro } = homeContent;

  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Visual Column */}
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border-subtle shadow-lg">
              <Image
                src={companyConfig.images.about}
                alt="Engineers and technical professionals reviewing site operations"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            {/* Leadership Callout Card */}
            <div className="mt-4 rounded-xl border border-border-subtle bg-navy p-5 text-white shadow-md sm:absolute sm:-bottom-6 sm:-right-6 sm:mt-0 sm:max-w-xs">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                Executive Leadership
              </p>
              <p className="mt-1 font-heading text-base font-bold text-white">
                {companyConfig.ceo}
              </p>
              <p className="text-xs text-white/75">{companyConfig.ceoTitle}</p>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={intro.eyebrow} title={intro.title} />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-text">
              {intro.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Key Stats */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-y border-border-subtle py-6 sm:grid-cols-3">
              {intro.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-2xl font-extrabold text-navy">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted-text">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Button href="/about" variant="primary">
                Learn More About CWSL
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <span className="flex items-center gap-2 text-sm font-medium text-navy">
                <CheckCircle2 className="h-4 w-4 text-gold-dark" />
                Serving Mining, Construction &amp; NGOs
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}