import { ArrowRight, Briefcase, Users } from "lucide-react";
import { homeContent } from "@/config/content";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function DualAudienceCTA() {
  const { employers, careers } = homeContent.dualCta;

  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Employer Workforce Solutions Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-navy p-8 text-white shadow-sm sm:p-10">
            <div>
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-corporate-blue text-gold">
                <Briefcase className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                {employers.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
                {employers.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                {employers.description}
              </p>
            </div>
            <div className="mt-8">
              <Button href={employers.href} variant="gold">
                {employers.ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Recruitment & Career Opportunities Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-light-gray p-8 text-dark-text shadow-sm sm:p-10">
            <div>
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-gold">
                <Users className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-corporate-blue">
                {careers.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
                {careers.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-text sm:text-base">
                {careers.description}
              </p>
            </div>
            <div className="mt-8">
              <Button href={careers.href} variant="primary">
                {careers.ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}