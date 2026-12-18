import type { Metadata } from "next";
import Image from "next/image";
import { Compass, Eye, MapPin, ShieldCheck } from "lucide-react";
import { companyConfig } from "@/config/company";
import { aboutContent } from "@/config/content";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { iconMap } from "@/components/ui/ServiceCard";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Community Workforce Solutions Liberia Incorporated (CWSL), our leadership, vision, mission, core values, and commitment to local employment in Nimba County and across Liberia.",
};

export default function AboutPage() {
  const executive = aboutContent.leadership.find((member) => member.isExecutive);
  const managementTeam = aboutContent.leadership.filter(
    (member) => !member.isExecutive
  );

  return (
    <>
      <PageHeader
        eyebrow="About CWSL"
        title="Building Liberia's Workforce With Integrity and Purpose"
        description="Community Workforce Solutions Liberia Incorporated connects qualified Liberian talent with mining, construction, and industrial enterprises while advancing sustainable community development."
        breadcrumbLabel="About Us"
        backgroundImage={companyConfig.images.about}
      />

      {/* Company Overview & Background */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-8 lg:col-span-7">
              <div>
                <SectionHeading
                  eyebrow="Company Overview"
                  title="A Liberian Workforce Partner Built on Corporate Standards"
                />
                <p className="mt-5 text-base leading-relaxed text-muted-text">
                  {aboutContent.overview}
                </p>
              </div>

              <div className="border-t border-border-subtle pt-8">
                <h3 className="font-heading text-xl font-bold text-navy">
                  Company Background
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-text">
                  {aboutContent.background}
                </p>
              </div>
            </div>

            {/* Right Visual + Leadership Card */}
            <div className="space-y-6 lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border-subtle shadow-md">
                <Image
                  src={companyConfig.images.about}
                  alt="Industrial engineers and workforce specialists"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              <div className="rounded-xl border border-border-subtle bg-light-gray p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-corporate-blue">
                  Executive Leadership
                </p>
                <p className="mt-2 font-heading text-xl font-bold text-navy">
                  {companyConfig.ceo}
                </p>
                <p className="text-sm font-medium text-muted-text">
                  {companyConfig.ceoTitle}, {companyConfig.shortName}
                </p>
                <p className="mt-4 border-l-2 border-gold pl-3 text-sm italic text-dark-text">
                  &ldquo;{companyConfig.motto}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Vision & Mission */}
      <section className="bg-light-gray py-20 sm:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {/* Vision */}
            <div className="rounded-2xl border border-border-subtle bg-navy p-8 text-white shadow-sm sm:p-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-corporate-blue text-gold">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                Our Vision
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-white">
                Leading Workforce Development in Liberia
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/85">
                {aboutContent.vision}
              </p>
            </div>

            {/* Mission */}
            <div className="rounded-2xl border border-border-subtle bg-white p-8 shadow-sm sm:p-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-gold">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-corporate-blue">
                Our Mission
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-navy">
                Reliable Staffing &amp; Equal Opportunity
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-text">
                {aboutContent.mission}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our Core Values"
            title="The Principles That Guide Every Placement"
            description="Seven non-negotiable standards that define how we serve employers, candidates, and host communities."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {aboutContent.coreValues.map((value) => {
              const Icon = iconMap[value.icon];
              return (
                <div
                  key={value.title}
                  className="rounded-xl border border-border-subtle bg-light-gray/60 p-6 transition-colors hover:border-corporate-blue/40 hover:bg-white hover:shadow-xs"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-navy">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-text">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Leadership Structure */}
      <section id="leadership" className="bg-light-gray py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Leadership Structure"
            title="Meet Our Executive &amp; Management Team"
            description="Experienced Liberian leaders driving operational accountability, legal compliance, financial stewardship, and community trust."
            align="center"
          />

          {/* Executive Tier (CEO) */}
          {executive && (
            <div className="mx-auto mt-14 max-w-md">
              <article className="overflow-hidden rounded-2xl border-2 border-gold/60 bg-white shadow-md transition-shadow hover:shadow-lg">
                <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-navy">
                  <Image
                    src={executive.image}
                    alt={`${executive.name} — ${executive.role}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 448px"
                    className="object-cover object-top"
                  />
                  <div className="absolute top-4 left-4 rounded-full bg-navy/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold backdrop-blur-xs">
                    Executive Leadership
                  </div>
                </div>
                <div className="border-t-2 border-gold p-6 text-center">
                  <h3 className="font-heading text-xl font-bold text-navy">
                    {executive.name}
                  </h3>
                  {executive.credentials && (
                    <p className="mt-1 text-xs font-semibold tracking-wide text-corporate-blue">
                      {executive.credentials}
                    </p>
                  )}
                  <p className="mt-2 text-sm font-medium text-muted-text">
                    {executive.role}
                  </p>
                </div>
              </article>
            </div>
          )}

          {/* Management Team Tier */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {managementTeam.map((member) => (
              <article
                key={member.name}
                className="group overflow-hidden rounded-xl border border-border-subtle bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-corporate-blue/40 hover:shadow-md"
              >
                <div className="relative aspect-[4/4.5] w-full overflow-hidden bg-navy/5">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="border-t border-border-subtle p-5 text-center">
                  <h3 className="font-heading text-base font-bold text-navy">
                    {member.name}
                  </h3>
                  {member.credentials && (
                    <p className="mt-1 text-xs font-semibold text-corporate-blue">
                      {member.credentials}
                    </p>
                  )}
                  <p className="mt-2 text-xs font-medium uppercase tracking-wider text-muted-text">
                    {member.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Commitment to Local Employment & Areas of Operation */}
      <section className="bg-navy py-20 text-white sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-corporate-blue text-gold">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <SectionHeading
                eyebrow="Local Content Focus"
                title="Commitment to Local Employment"
                light
              />
              <p className="mt-5 text-base leading-relaxed text-white/80">
                {aboutContent.localCommitment}
              </p>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                Operational Footprint
              </p>
              <h3 className="mt-2 font-heading text-2xl font-bold text-white">
                Areas of Operation
              </h3>

              <div className="mt-6 space-y-4">
                {aboutContent.areasOfOperation.map((area) => (
                  <div
                    key={area.region}
                    className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-5"
                  >
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-heading text-base font-bold text-white">
                        {area.region}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-white/75">
                        {area.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}