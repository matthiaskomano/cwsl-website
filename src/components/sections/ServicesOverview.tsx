import { ArrowRight } from "lucide-react";
import { coreServices } from "@/config/services";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Button } from "@/components/ui/Button";

export function ServicesOverview() {
  return (
    <section className="bg-light-gray py-20 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Our Core Services"
            title="Comprehensive Workforce & Manpower Solutions"
            description="Eight structured service lines designed to deliver vetted, compliant, and project-ready Liberian personnel across every operational tier."
          />
          <Button href="/services" variant="outline" className="shrink-0">
            Explore All 8 Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coreServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}