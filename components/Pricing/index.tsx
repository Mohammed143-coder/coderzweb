"use client";
import { useState } from "react";

import OfferList from "./OfferList";
import PricingBox from "./PricingBox";
import Link from "next/link";
import { useScrollReveal } from "@/lib/useScrollReveal";


const Pricing = () => {
  const [activeTab, setActiveTab] = useState("website");
  const revealRef = useScrollReveal();

  return (
    <section id="pricing" className="relative z-10 py-24 md:py-32 overflow-hidden bg-white dark:bg-[#030712]" ref={revealRef}>
      {/* Background Decoration */}
      <div className="absolute inset-0 -z-10 bg-mesh opacity-30 dark:opacity-50" />
      <div className="absolute -left-20 top-1/3 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[120px]" />
      <div className="absolute -right-20 bottom-1/3 -z-10 h-96 w-96 rounded-full bg-purple-500/5 blur-[120px]" />

      <div className="container">
        <div className="reveal max-w-4xl mx-auto text-center mb-16 md:mb-24">
          <div className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary md:text-sm">
            <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-primary" />
            Flexible Investment
          </div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 dark:text-white mb-8 tracking-tight leading-[1.1]">
            Transparent <span className="text-primary text-glow">Pricing</span>
          </h2>

          <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl mx-auto mb-12">
            Select the perfect growth engine for your business. Scalable solutions tailored for startups and global enterprises.
          </p>

          {/* TAB NAVIGATION */}
          <div className="reveal flex flex-wrap justify-center gap-3">
            {["website", "marketing", "whatsapp", "seo"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3 rounded-2xl font-bold uppercase tracking-widest text-xs transition-all duration-300 
                ${activeTab === tab
                    ? "bg-primary text-white shadow-lg shadow-primary/30 scale-105"
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200 dark:bg-white/5 dark:text-gray-400 dark:hover:bg-white/10"
                  }`}
              >
                {tab === "website" && "Web Architecture"}
                {tab === "marketing" && "Digital Strategy"}
                {tab === "whatsapp" && "Official WhatsApp API"}
                {tab === "seo" && "SEO & AI Search"}
              </button>
            ))}
          </div>
        </div>

        {/* ================= WEBSITE PRICING ================= */}
        {activeTab === "website" && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3 reveal-stagger">
            <PricingBox
              packageName="Essential"
              price={"13,999"}
              subtitle="The strategic starting point for emerging startups and lead-generation focused landing pages."
              serviceCategory="Web Architecture"
              discountCode="CW/SW/5%OFF"
            >
              <OfferList text="Landing Page Architecture" status="active" />
              <OfferList text="High-Performance UX/UI" status="active" />
              <OfferList text="Social Ecosystem Integration" status="active" />
              <OfferList text="Free Core SEO Optimization" status="active" />
              <OfferList text="10% off on Domain & Hosting for 1st year" status="active" />
              <OfferList text="Lead Capture Engine" status="active" />
              <OfferList text="Google Ecosystem Setup" status="active" />
              <OfferList text="Premium SSL Security" status="active" />
              <OfferList text="3 months free Maintenance" status="active" />
            </PricingBox>

            <PricingBox
              packageName="Recommended"
              price={"23,999"}
              subtitle="The industry standard for high-growth brands requiring custom animations and AI integration."
              isFeatured
              serviceCategory="Web Architecture"
              discountCode="CW/SW/5%OFF"
            >
              <OfferList text="Everything from Essential" status="active" />
              <OfferList text="3-5 Page Architecture" status="active" />
              <OfferList text="Cinematic UI Animations" status="active" />
              <OfferList text="Google & Bing Ecosystem Setup" status="active" />
              <OfferList text="Multi-Language Support (Optional)" status="active" />
              <OfferList text="Free AI Chatbot v1 for first 1st year" status="active" />
              <OfferList text="Free .IN Domain & 10% off on Hosting for 1st year" status="active" />
              <OfferList text="Free Google Business page creation for first 4 clients/Month" status="active" />
              <OfferList text="4 months free Maintenance" status="active" />
            </PricingBox>

            {/* <PricingBox
              packageName="Web Booster"
              price={"25,999"}
              subtitle="Full-scale digital transformation with PWA capabilities and comprehensive multi-language support."
              serviceCategory="Web Architecture"
              discountCode="CW/SW/10OFF"
            >
              <OfferList text="Everything from Recommended" status="active" />
              <OfferList text="Full-Stack Web App (PWA)" status="active" />
              <OfferList text="Database Integration" status="active" />
              <OfferList text="Free AI Chatbot v1 with Live website Content Sync for first 1st year" status="active" />
              <OfferList text="Multi-Language Support (Optional)" status="active" />
              <OfferList text="Free Domain & 10% off on Hosting for 1st year" status="active" />
              <OfferList text="Free Google Business page creation" status="active" />
              <OfferList text="6 months free Maintenance" status="active" />
            </PricingBox> */}

            <PricingBox
              packageName="E-Commerce"
              price={"33,999"}
              subtitle="Engineered for modern high-volume retail. Lightning-fast Shopify experiences for global brands."
              serviceCategory="Web Architecture"
              discountCode="CW/E-Com/5%OFF"
            >
              <OfferList text="Global Commerce Strategy" status="active" />

              <OfferList text="Custom Liquid/React UI" status="active" />
              <OfferList text="Free .IN Domain for 1st year" status="active" />
              <OfferList text="Cart Optimization Suite" status="active" />
              <OfferList text="Mobile-First Architecture" status="active" />
              <OfferList text="Social Ecosystem Integration" status="active" />
              <OfferList text="Inventory Automation" status="active" />
              <OfferList text="Google & Bing Ecosystem Setup" status="active" />
              <OfferList text="Google Business page creation for first 4 clients/Month" status="active" />
              <OfferList text="4 months free Maintenance" status="active" />
            </PricingBox>
          </div>
        )}

        {/* ================= Performance Marketing ================= */}
        {activeTab === "marketing" && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3 reveal-stagger">
            <PricingBox
              packageName="Starter"
              price={"5,599"}
              subtitle="Aggressive brand entry package for local businesses seeking immediate social authority."
              serviceCategory="Performance Marketing"
              discountCode="CW/SMM/5%OFF"
            >
              <OfferList text="Strategic Scriptwriting" status="active" />
              <OfferList text="1 Professional video shoot + video editing with Animation" status="active" />
              <OfferList text="Meta Ads for 3 Days ads credit is included" status="active" />
              <OfferList text="2 Targeted Campaign Setup" status="active" />
              <OfferList text="Femal Voiceover Casting (Optional)" status="active" />
              {/* <OfferList text="Free Complete Account Setup (worth Rs.1500) (Optional)" status="active" /> */}
              <OfferList text="Brand Awareness Foundation" status="active" />
            </PricingBox>



            <PricingBox
              packageName="Recommended"
              price={"15,999"}
              subtitle="Full-spectrum Performance Marketing dominance for businesses serious about global expansion."
              isFeatured
              serviceCategory="Performance Marketing"
              discountCode="CW/SMM/5%OFF"
            >
              <OfferList text="3 Elite Visual Posters" status="active" />
              <OfferList text="2 Professional video shoots" status="active" />
              <OfferList text="3 Promotional Video Editing with Animation " status="active" />
              <OfferList text="3 Targeted Campaign Setup" status="active" />
              <OfferList text="Femal Voiceover Casting (Optional)" status="active" />
              <OfferList text="FREE 3-Day Meta Ad Campaign! Available for the first 3 clients each month for the next 4 months." status="active" />
              <OfferList text="Free Complete Account Setup (worth Rs.1500)" status="active" />

            </PricingBox>
            <PricingBox
              packageName="Growth"
              price={"23,999"}
              subtitle="Scaling engine for brands ready to capture market share through high-frequency content."

              serviceCategory="Performance Marketing"
              discountCode="CW/SMM/5%OFF"
            >
              <OfferList text="4 Elite Visual Posters" status="active" />
              <OfferList text="2 Professional Video shoot" status="active" />
              <OfferList text="4 Promotional Video Editing with Animation " status="active" />
              <OfferList text="Custom Targeted Campaign Setup" status="active" />

              <OfferList text="Free Ad Shoot Scripting" status="active" />
              <OfferList text="Female Voiceover Casting" status="active" />
              <OfferList text="FREE 4-Day Meta Ad Campaign! Available for the first 3 clients each month for the next 7 months." status="active" />

              <OfferList text="Free Complete Account Setup (worth Rs.1500)" status="active" />
              <OfferList text="Free Google Business page creation (worth Rs.1500) (Optional)" status="active" />

            </PricingBox>
            <PricingBox
              packageName="Customized"
              price={"Custom"}
              subtitle="Scaling engine for brands ready to capture market share through high-frequency content."

              serviceCategory="Performance Marketing"
              discountCode="CW/SMM/5%OFF"
            >
              <OfferList text="Elite Visual Posters" status="active" />
              <OfferList text="Free Ad shoot scripting" status="active" />
              <OfferList text="Professional video shoot" status="active" />
              <OfferList text="Promotional Video Editing with Animation" status="active" />
              <OfferList text="Targeted Campaign Setup" status="active" />
              <OfferList text="Female Voiceover Casting" status="active" />
              <OfferList text="Free Meta Ads (4-Days Ad Campaign)" status="active" />
              <OfferList text="Free Complete Account Setup (worth Rs.1500)" status="active" />
              <OfferList text="Free Google Business page creation (worth Rs.1500) (Optional)" status="active" />
            </PricingBox>
          </div>

        )}

        {/* ================= WHATSAPP API ================= */}
        {activeTab === "whatsapp" && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:max-w-4xl lg:mx-auto reveal-stagger">
            <PricingBox
              packageName="Starter API"
              price={"1,399 / month"}
              subtitle="Automated customer engagement bridge for small teams to centralize communications."
              serviceCategory="Official WhatsApp API"
              discountCode="CW/WA/5%OFF"
            >
              <OfferList text="Official WhatsApp API" status="active" />
              <OfferList text="Unlimited Enterprise Broadcast" status="active" />
              <OfferList text="Zero Setup Cost" status="active" />
              <OfferList text="Scheduled Narrative Flows" status="active" />
              <OfferList text="Advanced AI Chatbot" status="active" />
              {/* <OfferList text="Advanced CAPI-Tracking" status="active" /> */}
              <OfferList text="Click-to-WhatsApp Ads" status="active" />
              <OfferList text="Shared Inbox Core" status="active" />
              {/* <OfferList text="10% off on Website for first 5 clients/month" status="active" /> */}
              <OfferList text="6 Months Access" status="active" />
            </PricingBox>

            {/* <PricingBox
              packageName="Recommended API"
              price={"1,111 / month"}
              subtitle="The elite communication suite with neural AI integration and high-volume broadcast limits."
              isFeatured
              serviceCategory="Official WhatsApp API"
              discountCode="CW/WA/5%OFF"
            >
              <OfferList text="Official WhatsApp API v2" status="active" />
              <OfferList text="Unlimited Enterprise Broadcast" status="active" />
              <OfferList text="Zero Setup Cost" status="active" />
              <OfferList text="Scheduled Narrative Flows" status="active" />
              <OfferList text="Advanced AI Chatbot Bridge" status="active" />
              <OfferList text="Custom API Integrations" status="active" />
              <OfferList text="Click-to-WhatsApp Ads" status="active" />
              <OfferList text="Advanced CAPI-Tracking" status="active" />
              <OfferList text="Shared Inbox Core" status="active" />
              <OfferList text="10% off on Website for first 5 clients/month" status="active" />
              <OfferList text="12 Months Access" status="active" />
            </PricingBox> */}
            <PricingBox
              packageName="Recommended API"
              price={"1,111 / month"}
              subtitle="The elite communication suite with neural AI integration and high-volume broadcast limits."
              isFeatured
              serviceCategory="Official WhatsApp API"
              discountCode="CW/WA/5%OFF"
            >
              <OfferList text="Everything from Starter API" status="active" />

              <OfferList text="Advanced CAPI-Tracking" status="active" />
              <OfferList text="10% off on Website for first 5 clients/month" status="active" />
<OfferList text="Free Google Business page creation (worth Rs.2000) (Optional)" status="active" />

              <OfferList text="12 Months Access" status="active" />
              
            </PricingBox>
          </div>
        )}

        {/* ================= SEO ================= */}
        {activeTab === "seo" && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:max-w-4xl lg:mx-auto reveal-stagger">
            <PricingBox
              packageName="Local SEO & Maps Growth"
              price={"4,999"}
              subtitle="Google Business Profile and local search optimization engineered for Top 3 Google search visibility."
              serviceCategory="SEO"
              discountCode="CW/SEO/5%OFF"
            >
              <OfferList text="Google Business Profile (GBP) & Maps Top 3 Local Pack Optimization" status="active" />
              <OfferList text="Local SEO & GEO Readiness for AI Search Recommendations" status="active" />
              <OfferList text="Primary & Secondary Category Setup + Service Listings" status="active" />
              <OfferList text="NAP (Name, Address, Phone) Citation Consistency" status="active" />
              <OfferList text="Customer Review Growth Workflow" status="active" />
            </PricingBox>

            <PricingBox
              packageName="Advanced Full-Stack SEO"
              price={"6,999"}
              subtitle="Complete SEO + AEO + GEO + SXO engine built for Google Search, featured snippets, and AI citations."
              isFeatured
              serviceCategory="SEO"
              discountCode="CW/SEO/5%OFF"
            >
              <OfferList text="Everything from Local SEO & Maps Growth" status="active" />
              <OfferList text="Full On-Page & Technical SEO (Metadata, Headings, Internal Links, Sitemap/Robots, Schema.org)" status="active" />
              <OfferList text="AEO (Answer Engine Optimization): FAQ Schema & Featured Snippet Formatting" status="active" />
              <OfferList text="GEO (Generative Engine Optimization): llms.txt, AI Crawler Readiness & Entity Signals" status="active" />
              <OfferList text="SXO (Search Experience Optimization): Core Web Vitals, Speed & Conversion Flow" status="active" />
            </PricingBox>
          </div>
        )}

        {/* Footer CTA */}
        <div className="reveal mt-20 flex flex-col items-center justify-center text-center">
          <p className="mb-8 text-lg font-medium text-gray-500 dark:text-gray-400">
            &quot;Results-driven architecture, engineered for <span className="text-black dark:text-white font-bold">your business growth.</span>&quot;
          </p>

          <Link
            href="tel:918072770837"
            className="group relative flex h-14 items-center justify-center overflow-hidden rounded-2xl bg-primary px-10 text-base font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(74,108,247,0.5)]"
          >
            <span className="relative z-10">Connect With Strategy Team</span>
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] transition-transform duration-500 group-hover:translate-x-[100%]" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
