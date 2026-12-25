"use client";
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useScrollReveal } from "@/lib/useScrollReveal";

export default function ModernFAQ() {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default
  const revealRef = useScrollReveal();

  const faqs = [
  {
    question:
      "What services does CoderzWeb offer as a digital marketing and website development agency in Krishnagiri?",
    answer:
      "CoderzWeb is a full-service website development and digital marketing agency in Krishnagiri. We provide custom Next.js website development, e-commerce stores, Meta and Google Ads, technical and local SEO (plus AEO and GEO), official WhatsApp Business API automation, AI chatbots, graphic design, and promotional video production.",
  },
  {
    question:
      "How much does website development in Krishnagiri cost with CoderzWeb?",
    answer:
      "Website development with CoderzWeb starts at ₹13,999 for the Essential landing page package with responsive Next.js architecture, SSL security, core SEO, and 3 months of free maintenance. The Recommended 3 to 5-page package with custom animations, a free .IN domain, and AI Chatbot v1 is ₹23,999, and E-Commerce stores start at ₹33,999.",
  },
  {
    question:
      "How does CoderzWeb help businesses rank higher as an SEO agency in Krishnagiri?",
    answer:
      "As an SEO agency in Krishnagiri, CoderzWeb combines technical SEO, Google Business Profile optimization, local citations, and structured schema markup with AEO (Answer Engine Optimization) and GEO (Generative Engine Optimization) so businesses rank in Google Search, Google Maps, and AI-generated answers.",
  },
  {
    question:
      "What digital marketing and paid ads services does CoderzWeb provide?",
    answer:
      "CoderzWeb manages ROI-focused Meta Ads, Google Search Ads, PPC campaigns, and remarketing funnels with conversion tracking. We pair targeted ad creatives with high-converting landing pages to generate qualified local, B2B, and D2C leads across Krishnagiri, Hosur, Bangalore, and Dharmapuri.",
  },
  {
    question:
      "What e-commerce website development solutions does CoderzWeb build?",
    answer:
      "CoderzWeb builds mobile-first e-commerce stores using custom React/Next.js and Shopify architectures starting at ₹33,999. Storefronts include Razorpay, UPI, and card payment gateways, automated inventory management, cart recovery, and direct WhatsApp order notifications.",
  },
  {
    question:
      "How do CoderzWeb's official WhatsApp Business API and AI chatbots automate lead generation?",
    answer:
      "CoderzWeb's official WhatsApp Business API and AI chatbot solutions deliver instant 24/7 replies, opted-in broadcast campaigns, automated follow-ups, and direct CRM lead syncing—helping businesses convert website and ad inquiries faster without manual delays.",
  },
  {
    question:
      "Which locations does CoderzWeb serve for website development and digital marketing?",
    answer:
      "CoderzWeb is headquartered opposite Stadium 2nd Gate in Rajaji Nagar, Krishnagiri, Tamil Nadu. We provide on-site and remote website development, SEO, and digital marketing across Krishnagiri, Hosur (including SIPCOT firms), Bangalore, Dharmapuri, Tirupattur, Bargur, Shoolagiri, and pan-India.",
  },
  {
    question:
      "How long does CoderzWeb take to design and launch a business website or web app?",
    answer:
      "A standard 3 to 5-page business website takes 6 to 8 business days from wireframing to live launch. Custom e-commerce stores and web applications typically take 15 to 40 business days, including payment gateway testing, mobile optimization, and search engine indexing.",
  },
  {
    question:
      "Does CoderzWeb offer creative design and video production for digital campaigns?",
    answer:
      "Yes. CoderzWeb produces high-converting ad creatives, social media posters, motion graphics, brand visuals, and promotional reels and videos tailored to Meta Ads, Google Ads, and local brand campaigns.",
  },
  {
    question:
      "What post-launch support is included, and how can I start a project with CoderzWeb?",
    answer:
      "Every website package includes SSL security, cloud hosting setup, and 3 to 4 months of free technical maintenance, with a free first-year .IN domain included on ₹23,999 and ₹33,999 tiers. To start a project or request a free audit, call or WhatsApp 80727 70837 / 79044 63409, email info@coderzweb.in, or submit the inquiry form on coderzweb.in.",
  },
];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      className="relative py-24 md:py-32 overflow-hidden bg-white dark:bg-[#030712]"
      ref={revealRef}
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 -z-10 bg-mesh opacity-30 dark:opacity-50" />
      <div className="absolute -left-20 top-1/2 -z-10 h-64 w-64 rounded-full bg-primary/5 blur-[100px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="reveal max-w-4xl mx-auto text-center mb-16 md:mb-24">
          <div className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary md:text-sm">
            <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-primary" />
            Knowledge Base
          </div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 dark:text-white mb-8 tracking-tight leading-[1.1]">
            Everything You <span className="text-primary text-glow">Need to Know</span>
          </h2>

          <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl mx-auto">
            Clear, transparent answers about our web architecture, pricing, locations, and growth strategies.
          </p>
        </div>

        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="reveal group overflow-hidden rounded-2xl border border-gray-100 bg-white/50 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-primary/20 hover:bg-white dark:border-white/5 dark:bg-[#111322]/50"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="flex w-full items-center justify-between p-6 text-left cursor-pointer"
                >
                  <h3
                    className={`pr-8 text-base md:text-lg font-bold transition-colors duration-300 ${
                      isOpen ? "text-primary" : "text-gray-900 dark:text-white"
                    }`}
                  >
                    {faq.question}
                  </h3>
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                      isOpen
                        ? "bg-primary text-white rotate-180 shadow-lg shadow-primary/30"
                        : "bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400"
                    }`}
                  >
                    <ChevronDown className="h-5 w-5" />
                  </div>
                </button>

                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6">
                      <div className="mb-4 h-px w-full bg-gradient-to-r from-transparent via-gray-100 to-transparent dark:via-white/5" />
                      <p className="text-sm md:text-base font-normal leading-relaxed text-gray-600 dark:text-gray-300">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}