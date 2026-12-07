import Breadcrumb from "@/components/Common/Breadcrumb";
import Contact from "@/components/Contact";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact CODERZWEB | Web & Marketing Agency Krishnagiri",
  description:
    "Contact CODERZWEB in Rajaji Nagar, Krishnagiri. Call +91 80727 70837 or email info@coderzweb.in for custom websites, SEO, and performance marketing.",

  alternates: {
    canonical: "/contact/",
  },

  authors: [{ name: "CODERZWEB", url: "https://coderzweb.in" }],
  creator: "Mohammed Junaith",
  publisher: "CODERZWEB",

  keywords: [
    "contact CoderzWeb",
    "CoderzWeb Krishnagiri address",
    "CoderzWeb phone number",
    "web development consultation Krishnagiri",
    "hire web developers Hosur",
    "website designers contact number Krishnagiri",
    "digital marketing agency Krishnagiri",
    "performance marketing services Hosur",
    "performance marketing agency near me Krishnagiri",
    "web design office near me Krishnagiri",
  ],

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://coderzweb.in/contact/",
    siteName: "CODERZWEB",
    title: "Contact CODERZWEB | Web & Marketing Agency Krishnagiri",
    description:
      "Contact CODERZWEB in Rajaji Nagar, Krishnagiri. Call or WhatsApp +91 80727 70837 for custom websites, SEO, and performance marketing.",
    images: [
      {
        url: "/images/blog/coderzweb-blog3.webp",
        width: 1200,
        height: 630,
        alt: "Contact CODERZWEB - Krishnagiri Office",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact CODERZWEB | Web & Marketing Agency Krishnagiri",
    description:
      "Connect with CODERZWEB for website development, e-commerce, SEO, and Meta Ads. Phone: +91 80727 70837.",
    images: ["/images/blog/coderzweb-blog3.webp"],
  },
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://coderzweb.in/contact/#webpage",
      url: "https://coderzweb.in/contact/",
      name: "Contact CODERZWEB",
      description:
        "Contact CODERZWEB in Rajaji Nagar, Krishnagiri for website development, SEO, and performance marketing.",
      isPartOf: { "@id": "https://coderzweb.in/#website" },
      about: { "@id": "https://coderzweb.in/#localbusiness" },
      breadcrumb: { "@id": "https://coderzweb.in/contact/#breadcrumb" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://coderzweb.in/contact/#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://coderzweb.in/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact",
          item: "https://coderzweb.in/contact/",
        },
      ],
    },
  ],
};

const ContactPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Contact Page"
        description="Our team is ready to provide the answers and support you need. Let’s make things happen together!"
      />

      <Contact />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
    </>
  );
};

export default ContactPage;
