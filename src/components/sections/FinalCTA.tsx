import { ArrowRight, Phone } from "lucide-react";
import { companyConfig } from "@/config/company";
import { homeContent } from "@/config/content";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function FinalCTA() {
  const { finalCta } = homeContent;

  return (
    <section className="bg-corporate-blue py-16 text-white sm:py-20">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Partner With CWSL
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {finalCta.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/85">
              {finalCta.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button href={finalCta.primaryCta.href} variant="gold" size="lg">
              {finalCta.primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <a
              href={companyConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 rounded-md border border-white/30 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-navy"
            >
              <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
              {companyConfig.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}