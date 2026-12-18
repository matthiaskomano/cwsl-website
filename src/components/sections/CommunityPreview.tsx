import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { companyConfig } from "@/config/company";
import { communityImpactContent } from "@/config/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function CommunityPreview() {
  const highlights = communityImpactContent.pillars.slice(0, 4);

  return (
    <section className="bg-light-gray py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Content Column */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Community Development"
              title="Empowering Host Communities Through Fair Local Employment"
              description={communityImpactContent.intro}
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {highlights.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-border-subtle bg-white p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-heading text-sm font-bold text-navy">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-text">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button href="/community-impact" variant="secondary">
                Explore Our Community Impact
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Photography Column */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border-subtle shadow-lg">
              <Image
                src={companyConfig.images.community}
                alt="Workforce development and community training collaboration"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-navy/90 p-6 text-white backdrop-blur-xs">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                  Our Guiding Motto
                </p>
                <p className="mt-1 font-heading text-lg font-bold">
                  {companyConfig.motto}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}