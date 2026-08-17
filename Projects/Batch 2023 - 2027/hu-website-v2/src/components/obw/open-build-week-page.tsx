"use client";

import Lenis from "lenis";
import { Parisienne, Poppins, Sora } from "next/font/google";
import { useEffect } from "react";

import { ObwHero } from "./obw-hero";
import {
  ObwManifestoSection,
  ObwInteractiveJourneySection,
  ObwCampusNetworkSection,
  ObwFinalHackathonSection,
  ObwBuilderWallSection,
  ObwProjectShowcaseSection,
  ObwCommunityGallerySection,
  ObwFooterSection,
} from "./obw-builder-experience-sections";
import { ObwProgramSections } from "./obw-program-sections";
import { ObwEcosystemSections } from "./obw-ecosystem-sections";
import { ObwFaqCtaSection } from "./obw-faq-cta-section";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-obw-heading",
  weight: ["600", "700", "800"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-obw-body",
  weight: ["400", "500", "600"],
});

const parisienne = Parisienne({
  subsets: ["latin"],
  variable: "--font-obw-accent",
  weight: "400",
});

export function OpenBuildWeekPage() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.1,
      smoothWheel: true,
      touchMultiplier: 1.1,
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className={`${sora.variable} ${poppins.variable} ${parisienne.variable} bg-white text-[#081A4B]`}>
      <ObwHero />
      <ObwManifestoSection />
      <ObwInteractiveJourneySection />
      <ObwCampusNetworkSection />
      <ObwProgramSections />
      <ObwFinalHackathonSection />
      <ObwBuilderWallSection />
      <ObwProjectShowcaseSection />
      <ObwCommunityGallerySection />
      <ObwEcosystemSections />
      <ObwFaqCtaSection />
      <ObwFooterSection />
    </main>
  );
}
