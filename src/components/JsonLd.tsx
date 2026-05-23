import { BRAND } from "@/config/site";

export function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    url: "https://puente.health",
    logo: "https://puente.health/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      email: BRAND.email,
      telephone: BRAND.phone,
      contactType: "customer service",
      availableLanguage: ["English", "Spanish"],
    },
    description:
      "Independent care-coordination and concierge service bridging Americans to vetted, affordable healthcare in Colombia.",
    areaServed: "US",
    knowsAbout: ["Dental tourism", "Medical tourism", "Healthcare coordination", "Colombia healthcare"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
