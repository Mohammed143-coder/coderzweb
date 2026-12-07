import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import AboutSectionOne from "@/components/About/AboutSectionOne";
import Features from "@/components/Features";

// Lazy-load below-fold components for performance
const LiquidEther = dynamic(() => import("@/components/LiquidEther"), {
  ssr: false,
  loading: () => (
    <div className="h-[400px] w-full bg-gradient-to-br from-[#5227FF]/20 via-[#FF9FFC]/10 to-[#B19EEF]/20 animate-pulse" />
  ),
});
const Video = dynamic(() => import("@/components/Video"), { ssr: false });
const AboutSectionTwo = dynamic(() => import("@/components/About/AboutSectionTwo"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const Pricing = dynamic(() => import("@/components/Pricing"));
const Blog = dynamic(() => import("@/components/Blog"));
const Contact = dynamic(() => import("@/components/Contact"));
const ModernFAQ = dynamic(() => import("@/components/Common/ModernFAQ"));
const TechLogos = dynamic(() => import("@/components/TechLogos"), { ssr: false });
const Portfolio = dynamic(() => import("@/components/Portfolio"));

const HomeSections = () => {
  return (
    <>
      <Hero />
      <AboutSectionOne />

      {/* Features section with LiquidEther background */}
      <div className="relative">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <LiquidEther
            colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
            mouseForce={30}
            cursorSize={100}
            isViscous={false}
            viscous={30}
            iterationsViscous={32}
            iterationsPoisson={32}
            resolution={0.35}
            isBounce={true}
            autoDemo={true}
            autoSpeed={0.2}
            autoIntensity={2.2}
            takeoverDuration={0.2}
            autoResumeDelay={4000}
            autoRampDuration={0.6}
          />
        </div>
        <div className="relative z-10">
          <Features />
        </div>
      </div>

      <Video />
      <AboutSectionTwo />
      <TechLogos />
      <Portfolio />
      <Testimonials />
      <Pricing />
      <Blog />
      <Contact />
      <ModernFAQ />
    </>
  );
};

export default HomeSections;
