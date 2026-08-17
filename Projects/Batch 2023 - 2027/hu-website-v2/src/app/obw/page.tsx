import type { Metadata } from "next";

import { OpenBuildWeekPage as OpenBuildWeekLandingPage } from "@/components/obw/open-build-week-page";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Open Build Week",
  description:
    "Open Build Week is a flagship builder initiative by HackUnion empowering students, developers and creators across Hyderabad through campus activations, community meetups and a final hackathon.",
  canonicalPath: "/open-build-week",
  noIndex: true,
});

export default function OpenBuildWeekPage() {
  return <OpenBuildWeekLandingPage />;
}