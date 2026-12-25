import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import AboutSectionOne from "@/components/About/AboutSectionOne";
import Features from "@/components/Features";
import DeferredLiquidEther from "./DeferredLiquidEther";

// Lazy-load below-fold components for performance
const TechLogos = dynamic(() => import("@/components/TechLogos"), { ssr: false });
const Portfolio = dynamic(() => import("@/components/Portfolio"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const Pricing = dynamic(() => import("@/components/Pricing"));
const ModernFAQ = dynamic(() => import("@/components/Common/ModernFAQ"));
const Contact = dynamic(() => import("@/components/Contact"));
const Blog = dynamic(() => import("@/components/Blog"));

const HomeSections = () => {
  return (
    <>
      <Hero />

      {/* Services with LiquidEther background */}
      <div className="relative">
        <DeferredLiquidEther />
        <div className="relative z-10">
          <Features />
        </div>
      </div>

      <TechLogos />
      <AboutSectionOne />
      <Portfolio />
      <Testimonials />
      <Pricing />
      <ModernFAQ />
      <Contact />
      {/* <Blog /> */}
    </>
  );
};

export default HomeSections;
