import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description: "Learn HackUnion mission, values and the people building its community-led innovation ecosystem.",
  canonicalPath: "/about/",
});

export default function AboutPage() {
  return (
    <Container className="py-16 md:py-20">
      <section aria-labelledby="about-heading" className="space-y-3">
        <h1 id="about-heading" className="text-h1 text-foreground">
          About
        </h1>
        <p className="max-w-2xl text-body text-foreground-secondary">
          This page will present HackUnion background, vision and operating principles.
        </p>
      </section>
    </Container>
  );
}
