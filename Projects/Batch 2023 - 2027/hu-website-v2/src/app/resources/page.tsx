import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Resources",
  description: "Access HackUnion resources, playbooks and tools for building and launching projects.",
  canonicalPath: "/resources/",
});

export default function ResourcesPage() {
  return (
    <Container className="py-16 md:py-20">
      <section aria-labelledby="resources-heading" className="space-y-3">
        <h1 id="resources-heading" className="text-h1 text-foreground">
          Resources
        </h1>
        <p className="max-w-2xl text-body text-foreground-secondary">
          This page will organize guides, templates and support material for builders.
        </p>
      </section>
    </Container>
  );
}
