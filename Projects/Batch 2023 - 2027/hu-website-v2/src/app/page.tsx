import type { Metadata } from "next";

import { BuilderJourneySection } from "@/components/sections/builder-journey-section";
import { CommunityActionSection } from "@/components/sections/community-action-section";
import { CtaSection } from "@/components/sections/cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ImpactSection } from "@/components/sections/impact-section";
import { PartnersSection } from "@/components/sections/partners-section";
import { ProgramsSection } from "@/components/sections/programs-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { UpcomingEventsSection } from "@/components/sections/upcoming-events-section";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Home",
  description:
    "HackUnion is a builders community helping developers, creators, founders and innovators learn, build and launch projects.",
  canonicalPath: "/",
});

export default function Home() {
  return (
    <div className="bg-white text-slate-900">
      <HeroSection />
      <ProgramsSection />
      <ImpactSection />
      <CommunityActionSection />
      <BuilderJourneySection />
      <PartnersSection />
      <UpcomingEventsSection />
      <TestimonialsSection />
      <CtaSection />
    </div>
  );
}
