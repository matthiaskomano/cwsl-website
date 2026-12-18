import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { companyConfig } from "@/config/company";
import { coreServices } from "@/config/services";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Button } from "@/components/ui/Button";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore CWSL's eight core workforce solutions: recruitment and manpower supply, skilled and general sourcing, candidate screening, mobilization, training, and compliance reporting in Liberia.",
};

const processSteps = [
  {
    step: "01",
    title: "Workforce Needs Assessment",
    description:
      "We review role requirements, safety qualifications, timelines, and local content targets with your project team.",
  },
  {
    step: "02",
    title: "Targeted Local Sourcing",
    description:
      "We tap our structured local talent database and community networks to identify qualified candidates quickly.",
  },
  {
    step: "03",
    title: "Screening & Verification",
    description:
      "Candidates undergo credential checks, reference verification, and competency screening before shortlisting.",
  },
  {
    step: "04",
    title: "Mobilization & Reporting",
    description:
      "We coordinate onboarding, site placement, and audit-ready recruitment documentation for your operations.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Eight Core Workforce & Manpower Solutions"
        description="Structured recruitment, screening, mobilization, and workforce development services built for mining companies, contractors, NGOs, and commercial enterprises in Liberia."
        breadcrumbLabel="Our Services"
        backgroundImage={companyConfig.images.servicesBanner}
      />

      {/* Eight Core Services Grid */}
      <section className="bg-light-gray py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Service Portfolio"
            title="End-to-End Staffing for Industrial & Commercial Projects"
            description="Every service line is delivered with strict accountability, transparent documentation, and respect for host-community alignment."
          />

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {coreServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                detailed
                className="scroll-mt-28"
              />
            ))}
          </div>
        </Container>
      </section>

      {/* How We Deliver */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our Recruitment Process"
            title="Disciplined Execution From Requisition to Placement"
            description="A transparent four-stage delivery framework designed to minimize hiring risk and keep industrial projects on schedule."
            align="center"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-border-subtle bg-light-gray/60 p-6"
              >
                <span className="font-heading text-3xl font-extrabold text-gold-dark">
                  {item.step}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-text">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Sector Support Strip */}
          <div className="mt-14 rounded-2xl border border-border-subtle bg-navy p-8 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                  Industries We Support
                </p>
                <h3 className="mt-2 font-heading text-2xl font-bold">
                  Tailored Manpower for Liberia&apos;s Key Growth Sectors
                </h3>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
                  {[
                    "Mining & Extractive Operations",
                    "Civil Construction & Infrastructure",
                    "Engineering & Technical Services",
                    "NGOs & Development Programs",
                    "Logistics & Commercial Enterprises",
                  ].map((sector) => (
                    <span key={sector} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-gold" />
                      {sector}
                    </span>
                  ))}
                </div>
              </div>

              <Button
                href="/contact?subject=Employer%20Workforce%20Inquiry"
                variant="gold"
                className="shrink-0"
              >
                Request a Proposal
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}