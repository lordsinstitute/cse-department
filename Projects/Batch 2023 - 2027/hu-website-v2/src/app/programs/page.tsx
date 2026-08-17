import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Programs",
  description: "Explore HackUnion builder programs designed for developers, creators and founders.",
  canonicalPath: "/programs/",
});

export default function ProgramsPage() {
  return (
    <Container className="py-16 md:py-20">
      <section aria-labelledby="programs-heading" className="space-y-3">
        <h1 id="programs-heading" className="text-h1 text-foreground">
          Programs
        </h1>
        <p className="max-w-2xl text-body text-foreground-secondary">
          This page will list active tracks, cohorts and learning-to-launch pathways.
        </p>
      </section>
    </Container>
  );
}
