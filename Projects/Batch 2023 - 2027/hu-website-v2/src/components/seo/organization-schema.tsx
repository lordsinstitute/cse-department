import { siteConfig } from "@/constants/site";

/**
 * JSON-LD Organization schema injected into the root layout <head>.
 * Helps Google associate the site with a named organization entity.
 */
export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logos/hackunion-logo.png`,
    description: siteConfig.description,
    sameAs: [
      "https://twitter.com/hackunion",
      "https://github.com/hackunion",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "community",
      url: `${siteConfig.url}/community/`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
