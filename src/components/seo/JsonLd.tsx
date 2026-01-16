export function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://tonygap.co.za",
    name: "Tony Glass & Aluminium Productions",
    alternateName: "TonyGAP",
    description:
      "Expert aluminium windows and doors in Cape Town. Custom designs, professional installation, repairs & maintenance.",
    url: "https://tonygap.co.za",
    telephone: "+27612982047",
    email: "info@tonygap.co.za",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cape Town",
      addressRegion: "Western Cape",
      addressCountry: "ZA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -33.9249,
      longitude: 18.4241,
    },
    image: "https://tonygap.co.za/images/logo.png",
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "13:00",
      },
    ],
    sameAs: [
      "https://www.facebook.com/tonygap",
      "https://www.instagram.com/tonygap",
    ],
    areaServed: {
      "@type": "City",
      name: "Cape Town",
    },
    serviceArea: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: -33.9249,
        longitude: 18.4241,
      },
      geoRadius: "50000",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Aluminium Products & Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Aluminium Windows",
            description: "Custom-made aluminium windows with toughened glass",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Aluminium Doors",
            description: "High-quality aluminium doors including sliding doors",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Window & Door Repairs",
            description: "Professional repair services for aluminium products",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Installation Services",
            description: "Expert installation of aluminium windows and doors",
          },
        },
      ],
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: "50",
      bestRating: "5",
      worstRating: "1",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function WebsiteJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TonyGAP - Tony Glass & Aluminium Productions",
    url: "https://tonygap.co.za",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://tonygap.co.za/?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function OrganizationJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Tony Glass & Aluminium Productions",
    alternateName: "TonyGAP",
    url: "https://tonygap.co.za",
    logo: "https://tonygap.co.za/images/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+27612982047",
      contactType: "customer service",
      email: "info@tonygap.co.za",
      areaServed: "ZA",
      availableLanguage: ["English", "Afrikaans"],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
