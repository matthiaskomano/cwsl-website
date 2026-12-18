import { homeContent } from "@/config/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { iconMap } from "@/components/ui/ServiceCard";

export function WhyChooseUs() {
  return (
    <section className="bg-navy py-20 text-white sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Why Choose CWSL"
          title="Built for Industrial Reliability and Community Trust"
          description="International operators, contractors, and institutions choose CWSL for disciplined recruitment execution grounded in local expertise."
          light
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {homeContent.whyChooseUs.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-gold/40 hover:bg-white/[0.08]"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-corporate-blue text-gold">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}