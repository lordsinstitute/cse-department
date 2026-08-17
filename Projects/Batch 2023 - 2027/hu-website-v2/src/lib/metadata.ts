import type { Metadata } from "next";

import { siteConfig } from "@/constants/site";

interface PageMetadataOptions {
  title?: string;
  description?: string;
  /** Absolute or root-relative path to the OG image */
  ogImage?: string;
  /** Root-relative canonical path, e.g. "/about/" */
  canonicalPath?: string;
  noIndex?: boolean;
}

function normalizeCanonicalPath(path: string): string {
  const ensuredLeadingSlash = path.startsWith("/") ? path : `/${path}`;

  if (ensuredLeadingSlash === "/") {
    return "/";
  }

  return ensuredLeadingSlash.endsWith("/")
    ? ensuredLeadingSlash.slice(0, -1)
    : ensuredLeadingSlash;
}

/**
 * Returns a fully-populated Next.js `Metadata` object for a given page.
 * Falls back to site-wide defaults for every field.
 */
export function buildMetadata({
  title,
  description = siteConfig.description,
  ogImage = siteConfig.ogImage,
  canonicalPath,
  noIndex = false,
}: PageMetadataOptions = {}): Metadata {
  const pageTitle = title
    ? `${title} | ${siteConfig.name}`
    : `${siteConfig.name} — ${siteConfig.tagline}`;

  const canonical = canonicalPath
    ? `${siteConfig.url}${normalizeCanonicalPath(canonicalPath)}`
    : siteConfig.url;

  const ogImageUrl = ogImage.startsWith("http")
    ? ogImage
    : `${siteConfig.url}${ogImage}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: pageTitle,
    description,
    ...(noIndex && { robots: { index: false, follow: false } }),

    alternates: {
      canonical,
    },

    openGraph: {
      type: "website",
      url: canonical,
      siteName: siteConfig.name,
      title: pageTitle,
      description,
      locale: siteConfig.locale,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      site: siteConfig.twitterHandle,
      creator: siteConfig.twitterHandle,
      title: pageTitle,
      description,
      images: [ogImageUrl],
    },
  };
}
