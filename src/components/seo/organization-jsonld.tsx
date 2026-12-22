import { siteConfig } from "@/config/site";
import { serviceCategories } from "@/config/services";

/**
 * JSON-LD structured data injected into the homepage for richer search
 * results. Outputs Organization + WebSite + the services we offer.
 */
export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.contact.address,
    },
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.github,
      siteConfig.social.twitter,
    ].filter((url) => Boolean(url)),
    areaServed: "Worldwide",
    knowsAbout: serviceCategories.map((c) => c.slug),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
