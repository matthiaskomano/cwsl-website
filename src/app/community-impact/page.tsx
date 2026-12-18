import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { companyConfig } from "@/config/company";
import { communityImpactContent } from "@/config/content";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { iconMap } from "@/components/ui/ServiceCard";
import { Button } from "@/components/ui/Button";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Community Impact",
  description:
    "Discover how CWSL promotes local employment, supports mining-affected host communities, champions equal opportunity, and advances national economic development in Liberia.",
};

export default function CommunityImpactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Community Impact"
        title="Local Talent. Equal Opportunity. National Development."
        description="We believe industrial growth achieves its highest purpose when host communities share fairly in employment, skills development, and long-term economic opportunity."
        breadcrumbLabel="Community Impact"
        backgroundImage={companyConfig.images.community}
      />

      {/* Introduction Banner */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Our Social Mandate"
                title="Strengthening Communities Across Nimba County and Liberia"
              />
              <p className="mt-5 text-base leading-relaxed text-muted-text sm:text-lg">
                {communityImpactContent.intro}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-text">
                Operating from Yekepa in the Yarmien Administrative District,
                CWSL works directly with local residents, community leaders, and
                corporate partners to ensure recruitment is transparent,
                inclusive, and mutually beneficial. When local workers are
                trained and placed fairly, businesses gain loyal, stable teams
                and communities build lasting prosperity.
              </p>
              <div className="mt-8">
                <Button
                  href="/contact?subject=Community%20Partnership%20Inquiry"
                  variant="primary"
                >
                  Partner on Community Hiring
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border-subtle shadow-lg">
                <Image
                  src={companyConfig.images.community}
                  alt="Local workforce development and community engagement"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Six Impact Pillars */}
      <section className="bg-light-gray py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Six Pillars of Impact"
            title="How CWSL Drives Sustainable Workforce Development"
            description="Our commitment to local communities is embedded in every stage of our recruitment, training, and stakeholder engagement work."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {communityImpactContent.pillars.map((pillar) => {
              const Icon = iconMap[pillar.icon];
              return (
                <article
                  key={pillar.title}
                  className="flex flex-col rounded-xl border border-border-subtle bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-corporate-blue/40 hover:shadow-md"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-gold">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-light-gray px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-corporate-blue">
                      {pillar.metricLabel}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-bold text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-text">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}