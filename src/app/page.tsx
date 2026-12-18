import { HeroSection } from "@/components/sections/HeroSection";
import { CompanyIntro } from "@/components/sections/CompanyIntro";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { DualAudienceCTA } from "@/components/sections/DualAudienceCTA";
import { CommunityPreview } from "@/components/sections/CommunityPreview";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompanyIntro />
      <ServicesOverview />
      <WhyChooseUs />
      <DualAudienceCTA />
      <CommunityPreview />
      <FinalCTA />
    </>
  );
}