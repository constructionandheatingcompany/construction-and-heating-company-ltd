import { faqItems, servicePillars, siteConfig } from "@/config/site";

export function JsonLd() {
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": ["HVACBusiness", "Electrician", "HomeAndConstructionBusiness"],
    "@id": `${siteConfig.domain}/#organization`,
    name: siteConfig.companyName,
    url: siteConfig.domain,
    email: siteConfig.email,
    telephone: siteConfig.phoneHref.replace("tel:", ""),
    description:
      "UK-based boiler, central heating, hot water cylinder, gas safety (CP12), and NICEIC electrical maintenance specialist operating from Clapham, London (SW4 8DT) across Greater London, Surrey, Kent, and the United Kingdom.",
    areaServed: [
      { "@type": "City", name: "London" },
      { "@type": "AdministrativeArea", name: "Greater London (SW4, SW19, SW18)" },
      { "@type": "AdministrativeArea", name: "Surrey (KT2)" },
      { "@type": "AdministrativeArea", name: "Kent (BR1)" },
      { "@type": "Country", name: "United Kingdom" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.addressCountry,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Boiler, Heating, Gas & Electrical Maintenance Services",
      itemListElement: servicePillars.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
          serviceType: service.badge,
          areaServed: siteConfig.areaServed,
        },
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
