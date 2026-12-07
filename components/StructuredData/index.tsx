const SITE_URL = "https://coderzweb.in";

const OrganizationSchema = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "CODERZWEB",
        description:
          "Web development, e-commerce, SEO (Local SEO, AEO, GEO, SXO), performance marketing, and Official WhatsApp Business API agency in Krishnagiri & Hosur.",
        inLanguage: "en-IN",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "CODERZWEB",
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/logo/logo.svg`,
        },
        email: "info@coderzweb.in",
        telephone: "+918072770837",
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+918072770837",
            contactType: "sales",
            areaServed: "IN",
            availableLanguage: ["English", "Tamil"],
          },
        ],
        sameAs: [
          "https://www.facebook.com/profile.php?id=61581874762273",
          "https://www.instagram.com/coderzweb_official/",
          "https://wa.me/918072770837",
        ],
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${SITE_URL}/#localbusiness`,
        name: "CODERZWEB",
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/images/blog/coderzweb-blog1.webp`,
        description:
          "Custom Next.js web development, e-commerce, SEO, performance marketing, and Official WhatsApp Business API agency in Krishnagiri, Tamil Nadu.",
        telephone: "+918072770837",
        email: "info@coderzweb.in",
        priceRange: "₹₹",
        parentOrganization: {
          "@id": `${SITE_URL}/#organization`,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Stadium 2nd Gate Opposite, 2nd Cross Street, Rajaji Nagar",
          addressLocality: "Krishnagiri",
          addressRegion: "Tamil Nadu",
          postalCode: "635001",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 12.530348124398172,
          longitude: 78.19866667537708,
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
            ],
            opens: "09:00",
            closes: "18:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Saturday"],
            opens: "10:00",
            closes: "14:00",
          },
        ],
        areaServed: [
          { "@type": "City", name: "Krishnagiri" },
          { "@type": "City", name: "Hosur" },
          { "@type": "City", name: "Bangalore" },
          { "@type": "City", name: "Dharmapuri" },
          { "@type": "City", name: "Tirupattur" },
          { "@type": "Country", name: "India" },
        ],
        sameAs: [
          "https://www.facebook.com/profile.php?id=61581874762273",
          "https://www.instagram.com/coderzweb_official/",
          "https://wa.me/918072770837",
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export default OrganizationSchema;
