export const siteConfig = {
  name: "HackUnion",
  tagline: "Build. Launch. Grow.",
  description:
    "Building the next generation of developers, creators and founders through community-led innovation.",
  url: "https://hackunion.org",
  /** Relative to /public */
  ogImage: "/images/og/og-default.png",
  twitterHandle: "@hackunion",
  locale: "en_US",
  themeColor: "#0A0F1C",

  /** Pages that should appear in the sitemap */
  routes: [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/about/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/programs/", priority: 0.9, changeFrequency: "weekly" },
    { path: "/events/", priority: 0.9, changeFrequency: "daily" },
    { path: "/open-build-week/", priority: 0.9, changeFrequency: "weekly" },
    { path: "/community/", priority: 0.8, changeFrequency: "weekly" },
    { path: "/resources/", priority: 0.7, changeFrequency: "monthly" },
  ] satisfies Array<{
    path: string;
    priority: number;
    changeFrequency:
      | "always"
      | "hourly"
      | "daily"
      | "weekly"
      | "monthly"
      | "yearly"
      | "never";
  }>,
} as const;
