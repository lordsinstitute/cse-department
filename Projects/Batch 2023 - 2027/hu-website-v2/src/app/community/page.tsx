import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Community",
  description: "Join the HackUnion community of students, developers, designers, founders and creators.",
  canonicalPath: "/community/",
});

export default function CommunityPage() {
  return (
    <Container className="py-16 md:py-20">
      <section aria-labelledby="community-heading" className="space-y-3">
        <h1 id="community-heading" className="text-h1 text-foreground">
          Community
        </h1>
        <p className="max-w-2xl text-body text-foreground-secondary">
          This page will provide pathways to join, contribute and collaborate in the network.
        </p>
      </section>
    </Container>
  );
}
