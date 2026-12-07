import HomeSections from "@/components/home";
import FaqSchema from "@/components/FaqSchema";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "CODERZWEB | Web Development & Marketing in Krishnagiri",
  description:
    "Custom Next.js websites, e-commerce, SEO & Meta Ads in Krishnagiri & Hosur. Fast, conversion-focused digital solutions starting at ₹4,999. Free consult!",
  keywords:
    "Web development services, Custom website development, Best web development company Krishnagiri, Best Performance Marketing agency, Web design company India, Web application development, E-commerce website development, Responsive web design, Business website development Krishnagiri, React development services, Next.js development India, SEO services Krishnagiri, Local SEO, AEO, GEO, SXO",
  authors: [{ name: "CODERZWEB", url: "https://coderzweb.in" }],
  creator: "Mohammed Junaith",
  publisher: "CODERZWEB",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://coderzweb.in/",
    siteName: "CODERZWEB",
    title: "CODERZWEB | Web Development & Marketing in Krishnagiri",
    description:
      "Custom Next.js websites, e-commerce, SEO & Meta Ads in Krishnagiri & Hosur. Fast, conversion-focused digital solutions starting at ₹4,999.",
    images: [
      {
        url: "/images/blog/coderzweb-blog1.webp",
        width: 1200,
        height: 630,
        alt: "CODERZWEB - Web Development & Digital Marketing Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CODERZWEB | Web Development & Marketing in Krishnagiri",
    description:
      "Custom Next.js websites, e-commerce, SEO & Meta Ads in Krishnagiri & Hosur starting at ₹4,999.",
    images: ["/images/blog/coderzweb-blog1.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
  appleWebApp: {
    title: "CODERZWEB",
    statusBarStyle: "black-translucent",
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "https://coderzweb.in/",
    },
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
};

const serviceCatalogSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://coderzweb.in/#services",
  name: "Web Development, SEO & Digital Marketing Services",
  provider: {
    "@id": "https://coderzweb.in/#localbusiness",
  },
  areaServed: [
    { "@type": "City", name: "Krishnagiri" },
    { "@type": "City", name: "Hosur" },
    { "@type": "City", name: "Bangalore" },
    { "@type": "Country", name: "India" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "CODERZWEB Service Packages",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Web Architecture — Essential",
        price: "13999",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: "https://coderzweb.in/#pricing",
      },
      {
        "@type": "Offer",
        name: "Web Architecture — Recommended",
        price: "23999",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: "https://coderzweb.in/#pricing",
      },
      {
        "@type": "Offer",
        name: "Web Architecture — E-Commerce",
        price: "33999",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: "https://coderzweb.in/#pricing",
      },
      {
        "@type": "Offer",
        name: "SEO — Local SEO & Maps Growth",
        price: "4999",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: "https://coderzweb.in/#pricing",
      },
      {
        "@type": "Offer",
        name: "SEO — Advanced Full-Stack SEO (SEO + AEO + GEO + SXO)",
        price: "6999",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: "https://coderzweb.in/#pricing",
      },
      {
        "@type": "Offer",
        name: "Official WhatsApp API — Recommended API",
        price: "1111",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: "https://coderzweb.in/#pricing",
      },
    ],
  },
};

export default function Home() {
  return (
    <>
      <HomeSections />
      <FaqSchema />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceCatalogSchema) }}
      />
    </>
  );
}
