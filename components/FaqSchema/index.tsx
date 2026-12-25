const FaqSchema = () => {
  const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What services does CoderzWeb offer as a digital marketing and website development agency in Krishnagiri?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CoderzWeb is a full-service website development and digital marketing agency in Krishnagiri. We provide custom Next.js website development, e-commerce stores, Meta and Google Ads, technical and local SEO (plus AEO and GEO), official WhatsApp Business API automation, AI chatbots, graphic design, and promotional video production."
      }
    },
    {
      "@type": "Question",
      "name": "How much does website development in Krishnagiri cost with CoderzWeb?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Website development with CoderzWeb starts at ₹13,999 for the Essential landing page package with responsive Next.js architecture, SSL security, core SEO, and 3 months of free maintenance. The Recommended 3 to 5-page package with custom animations, a free .IN domain, and AI Chatbot v1 is ₹23,999, and E-Commerce stores start at ₹33,999."
      }
    },
    {
      "@type": "Question",
      "name": "How does CoderzWeb help businesses rank higher as an SEO agency in Krishnagiri?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "As an SEO agency in Krishnagiri, CoderzWeb combines technical SEO, Google Business Profile optimization, local citations, and structured schema markup with AEO (Answer Engine Optimization) and GEO (Generative Engine Optimization) so businesses rank in Google Search, Google Maps, and AI-generated answers."
      }
    },
    {
      "@type": "Question",
      "name": "What digital marketing and paid ads services does CoderzWeb provide?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CoderzWeb manages ROI-focused Meta Ads, Google Search Ads, PPC campaigns, and remarketing funnels with conversion tracking. We pair targeted ad creatives with high-converting landing pages to generate qualified local, B2B, and D2C leads across Krishnagiri, Hosur, Bangalore, and Dharmapuri."
      }
    },
    {
      "@type": "Question",
      "name": "What e-commerce website development solutions does CoderzWeb build?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CoderzWeb builds mobile-first e-commerce stores using custom React/Next.js and Shopify architectures starting at ₹33,999. Storefronts include Razorpay, UPI, and card payment gateways, automated inventory management, cart recovery, and direct WhatsApp order notifications."
      }
    },
    {
      "@type": "Question",
      "name": "How do CoderzWeb's official WhatsApp Business API and AI chatbots automate lead generation?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CoderzWeb's official WhatsApp Business API and AI chatbot solutions deliver instant 24/7 replies, opted-in broadcast campaigns, automated follow-ups, and direct CRM lead syncing—helping businesses convert website and ad inquiries faster without manual delays."
      }
    },
    {
      "@type": "Question",
      "name": "Which locations does CoderzWeb serve for website development and digital marketing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CoderzWeb is headquartered opposite Stadium 2nd Gate in Rajaji Nagar, Krishnagiri, Tamil Nadu. We provide on-site and remote website development, SEO, and digital marketing across Krishnagiri, Hosur (including SIPCOT firms), Bangalore, Dharmapuri, Tirupattur, Bargur, Shoolagiri, and pan-India."
      }
    },
    {
      "@type": "Question",
      "name": "How long does CoderzWeb take to design and launch a business website or web app?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A standard 3 to 5-page business website takes 6 to 8 business days from wireframing to live launch. Custom e-commerce stores and web applications typically take 15 to 40 business days, including payment gateway testing, mobile optimization, and search engine indexing."
      }
    },
    {
      "@type": "Question",
      "name": "Does CoderzWeb offer creative design and video production for digital campaigns?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. CoderzWeb produces high-converting ad creatives, social media posters, motion graphics, brand visuals, and promotional reels and videos tailored to Meta Ads, Google Ads, and local brand campaigns."
      }
    },
    {
      "@type": "Question",
      "name": "What post-launch support is included, and how can I start a project with CoderzWeb?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Every website package includes SSL security, cloud hosting setup, and 3 to 4 months of free technical maintenance, with a free first-year .IN domain included on ₹23,999 and ₹33,999 tiers. To start a project or request a free audit, call or WhatsApp 80727 70837 / 79044 63409, email info@coderzweb.in, or submit the inquiry form on coderzweb.in."
      }
    }
  ]
};

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export default FaqSchema;
