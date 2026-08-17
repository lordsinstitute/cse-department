import type { Metadata } from "next";

import { OpenBuildWeekPage } from "@/components/obw/open-build-week-page";
import { OpenBuildWeekStructuredData } from "@/components/obw/open-build-week-structured-data";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Open Build Week",
    description:
      "Open Build Week is a flagship builder initiative by HackUnion empowering students, developers and creators across Hyderabad through campus activations, community meetups and a final hackathon.",
    canonicalPath: "/open-build-week",
  }),
  keywords: [
    "Open Build Week",
    "OpenBuildWeek",
    "Open Build Week Hyderabad",
    "Builder Community Hyderabad",
    "Hackathon Hyderabad",
    "Student Innovation Program",
    "Developer Community Hyderabad",
    "Open Source Community Hyderabad",
    "open payments",
    "AI",
    "open source",
    "emerging technologies",
    "HackUnion",
  ],
};

export default function OpenBuildWeekRoute() {
  return (
    <>
      <OpenBuildWeekStructuredData />
      <OpenBuildWeekPage />
    </>
  );
}