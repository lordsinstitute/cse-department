import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Events",
  description: "Discover HackUnion events including hackathons, workshops and innovation gatherings.",
  canonicalPath: "/events/",
});

export default function EventsPage() {
  return (
    <Container className="py-16 md:py-20">
      <section aria-labelledby="events-heading" className="space-y-3">
        <h1 id="events-heading" className="text-h1 text-foreground">
          Events
        </h1>
        <p className="max-w-2xl text-body text-foreground-secondary">
          This page will publish upcoming and past events with participation details.
        </p>
      </section>
    </Container>
  );
}
