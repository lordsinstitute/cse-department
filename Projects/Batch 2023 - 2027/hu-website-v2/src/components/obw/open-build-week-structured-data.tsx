import Script from "next/script";

import { siteConfig } from "@/constants/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "EventSeries",
  name: "Open Build Week",
  description:
    "Open Build Week is a multi-campus builder initiative empowering students, developers and future founders through learning, collaboration and real-world building experiences.",
  eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  organizer: {
    "@type": "Organization",
    name: "HackUnion",
    url: siteConfig.url,
  },
  location: {
    "@type": "Place",
    name: "Hyderabad",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressCountry: "IN",
    },
  },
  keywords: [
    "Open Build Week",
    "Open Build Week Hyderabad",
    "Builder Community Hyderabad",
    "Hackathon Hyderabad",
    "Student Innovation Program",
    "Developer Community Hyderabad",
    "Open Source Community Hyderabad",
  ],
  subEvent: [
    {
      "@type": "Event",
      name: "Campus Activations",
      location: { "@type": "Place", name: "Multiple Engineering Colleges, Hyderabad" },
    },
    {
      "@type": "Event",
      name: "Community Meetups",
      location: { "@type": "Place", name: "Hyderabad Community Spaces" },
    },
    {
      "@type": "Event",
      name: "Final Hackathon",
      startDate: "2026-09-12",
      location: { "@type": "Place", name: "Hyderabad" },
    },
  ],
};

export function OpenBuildWeekStructuredData() {
  return (
    <Script id="obw-structured-data" type="application/ld+json" strategy="afterInteractive">
      {JSON.stringify(structuredData)}
    </Script>
  );
}
