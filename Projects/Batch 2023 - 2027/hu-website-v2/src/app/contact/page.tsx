import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Contact HackUnion for partnerships, collaboration and community inquiries.",
  canonicalPath: "/contact/",
});

export default function ContactPage() {
  return (
    <Container className="py-16 md:py-20">
      <section aria-labelledby="contact-heading" className="space-y-3">
        <h1 id="contact-heading" className="text-h1 text-foreground">
          Contact
        </h1>
        <p className="max-w-2xl text-body text-foreground-secondary">
          This page will include official channels for partnerships and communication.
        </p>
      </section>
    </Container>
  );
}
