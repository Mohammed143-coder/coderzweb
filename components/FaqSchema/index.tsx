const FaqSchema = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How much does it cost to build a website with CODERZWEB?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Professional website development starts at ₹13,999 for our Essential business package, which includes responsive Next.js landing page architecture, SSL security, and core SEO. Our Advanced animation and AI-enabled tier is ₹23,999, while custom e-commerce stores with payment gateway integrations start at ₹33,999.",
        },
      },
      {
        "@type": "Question",
        name: "In which locations does CODERZWEB provide web design and marketing services?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our physical office is located in Rajaji Nagar, Krishnagiri, and we provide on-site and remote web development across Krishnagiri, Hosur, Bangalore, Dharmapuri, Tirupattur, Bargur, Shoolagiri, and pan-India. We offer seamless collaboration with direct WhatsApp and phone support.",
        },
      },
      {
        "@type": "Question",
        name: "Can CODERZWEB build custom web apps for startups and businesses in Bangalore and Hosur?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. We specialize in engineering modern Next.js web applications, dynamic product catalogs for Hosur manufacturing/SIPCOT firms, and high-performance digital platforms for Bangalore startups and D2C brands—delivering metro-grade code at up to 30% lower costs than central metro agencies.",
        },
      },
      {
        "@type": "Question",
        name: "How long does it take to design, develop, and launch a business website?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A standard 3 to 5-page business website takes 6 to 8 business days from initial wireframing to live deployment. Complex e-commerce platforms and custom web applications typically require 15 to 40 business days, including full payment gateway testing, mobile responsiveness, and Google search indexing.",
        },
      },
      {
        "@type": "Question",
        name: "What e-commerce website development solutions do you provide?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We build fast, secure e-commerce storefronts equipped with Razorpay, UPI, and credit card payment gateways, mobile-first product catalogs, automated inventory syncing, cart recovery features, and direct WhatsApp order notifications to maximize sales conversions.",
        },
      },
      {
        "@type": "Question",
        name: "How does official WhatsApp Business API help grow my local business?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our WhatsApp API solution enables businesses to send automated instant replies, broadcast updates to thousands of opted-in customers, recover abandoned inquiries, and connect web leads directly into your sales CRM—accelerating lead-to-customer conversion rates.",
        },
      },
      {
        "@type": "Question",
        name: "Do your website packages include hosting, domain, and post-launch maintenance?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes! Our packages include free .IN domain registration for the 1st year, high-speed cloud hosting setup, SSL security certificates, and 3 to 4 months of free technical maintenance to keep your site updated, secure, and bug-free.",
        },
      },
      {
        "@type": "Question",
        name: "What is the expected ROI of investing in a professionally designed website?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A fast, modern website acts as an automated 24/7 lead generation engine. CODERZWEB clients typically experience up to 2x more customer inquiries, 50% faster loading speeds, and significantly higher local search rankings on Google within 3 to 6 months of launch.",
        },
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

export default FaqSchema;
