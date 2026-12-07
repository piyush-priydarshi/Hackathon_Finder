import { HeroSection } from "@/components/marketing/hero-section";
import { HowItWorksSection } from "@/components/marketing/how-it-works-section";
import { DiscoverShowcaseSection } from "@/components/marketing/discover-showcase-section";
import { CompatibilityShowcaseSection } from "@/components/marketing/compatibility-showcase-section";
import { TeamFormationSection } from "@/components/marketing/team-formation-section";
import { HackathonShowcaseSection } from "@/components/marketing/hackathon-showcase-section";
import { FinalCtaSection } from "@/components/marketing/final-cta-section";

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <HowItWorksSection />
      <DiscoverShowcaseSection />
      <CompatibilityShowcaseSection />
      <TeamFormationSection />
      <HackathonShowcaseSection />
      <FinalCtaSection />
    </>
  );
}
