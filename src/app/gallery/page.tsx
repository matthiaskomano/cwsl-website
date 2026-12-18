import type { Metadata } from "next";
import { companyConfig } from "@/config/company";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View photos of CWSL's past work, workforce mobilization, safety training, and community engagement across Yekepa, Nimba County, and Liberia.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Work in Action"
        title="Project &amp; Workforce Gallery"
        description="Highlights from our field operations, workforce mobilization, safety orientation sessions, and community engagement initiatives across Liberia."
        breadcrumbLabel="Gallery"
        backgroundImage={companyConfig.images.servicesBanner}
      />

      <section className="bg-light-gray py-20 sm:py-24">
        <Container>
          <GalleryGrid />
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}