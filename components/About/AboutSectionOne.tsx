"use client";

import Image from "next/image";
import Link from "next/link";
import { useScrollReveal } from "@/lib/useScrollReveal";
import { HiCheck } from "react-icons/hi";
import { LuArrowRight } from "react-icons/lu";

const CAPABILITIES = [
  { label: "Next.js Web & E-Commerce", href: "/#pricing" },
  { label: "Local SEO, AEO & GEO Search", href: "/#pricing" },
  { label: "Meta & Google Performance Ads", href: "/#services" },
  { label: "Official WhatsApp Business API", href: "/#pricing" },
  { label: "B2B & D2C Experts", href: "/#portfolio" },
  { label: "6 Day Launch & Support", href: "/#contact" },
];

const PROOF_POINTS = [
  "6 Day Launch",
  "Next.js + AI Ready",
  "Krishnagiri • Hosur • Bangalore",
];

const AboutSectionOne = () => {
  const revealRef = useScrollReveal();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-20 dark:bg-[#030712] md:py-32"
      ref={revealRef}
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 -z-10 bg-mesh opacity-30 dark:opacity-50" />
      <div className="absolute -left-20 top-1/2 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[120px]" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="-mx-4 flex flex-wrap items-center">
          <div className="w-full px-4 lg:w-1/2">
            <div className="reveal mb-10 max-w-4xl lg:mb-0">
              <div className="mb-5 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary md:text-sm">
                <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-primary" />
                Who We Are
              </div>

              <h2 className="mb-6 text-3xl font-black leading-[1.1] tracking-tight text-gray-900 dark:text-white sm:text-4xl md:text-6xl">
                Engineering{" "}
                <span className="text-primary text-glow">High-Performance</span>{" "}
                Digital Ecosystems
              </h2>

              <p className="mb-6 text-base leading-relaxed text-gray-500 dark:text-gray-400 md:text-xl">
                We help startups, D2C brands, granite &amp; agro exporters,
                construction firms, and manufacturing businesses across
                Krishnagiri, Hosur, and Bangalore turn search and social traffic
                into qualified web and WhatsApp leads.
              </p>

              {/* Proof Strip */}
              <div className="mb-8 flex flex-wrap gap-2">
                {PROOF_POINTS.map((point) => (
                  <span
                    key={point}
                    className="rounded-full border border-gray-200 bg-gray-50 px-3.5 py-1 text-xs font-bold text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
                  >
                    {point}
                  </span>
                ))}
              </div>

              {/* Service Pillars */}
              <div className="mb-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {CAPABILITIES.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="reveal group flex items-center gap-3.5 rounded-2xl border border-gray-100 bg-white/50 p-4 shadow-sm backdrop-blur-md transition-all hover:border-primary/30 hover:bg-white dark:border-white/5 dark:bg-[#111322]/50 dark:hover:bg-[#111322]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary transition-transform group-hover:scale-110">
                      <HiCheck aria-hidden="true" />
                    </div>
                    <span className="text-sm font-bold tracking-tight text-gray-700 transition-colors group-hover:text-primary dark:text-gray-300">
                      {item.label}
                    </span>
                  </Link>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/#pricing"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-sm font-bold text-white transition-all hover:scale-105 hover:shadow-[0_0_30px_-8px_rgba(74,108,247,0.6)]"
                >
                  <span>View Packages</span>
                  <LuArrowRight aria-hidden="true" />
                </Link>
                <Link
                  href="https://wa.me/918072770837?text=Hi%20CODERZWEB%20Team!%20I%20would%20like%20to%20book%20a%20free%20strategy%20call."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-2xl border border-gray-200 bg-white/60 px-6 text-sm font-bold text-gray-900 transition-all hover:border-primary/40 dark:border-white/10 dark:bg-white/5 dark:text-white"
                >
                  Book Free Strategy Call
                </Link>
              </div>
            </div>
          </div>

          <div className="w-full px-4 lg:w-1/2">
            <div className="reveal-scale relative mx-auto aspect-[4/3] max-w-[540px] overflow-hidden rounded-3xl border border-gray-100 shadow-2xl dark:border-white/10">
              <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-tr from-primary/20 to-purple-500/20 blur-[80px]" />
              <Image
                src="/images/about/coderzweb-about1.jpeg"
                alt="CODERZWEB web development, SEO, and WhatsApp automation engineering in Krishnagiri"
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/15 bg-[#030712]/75 px-4 py-3 text-xs font-semibold text-white backdrop-blur-md">
                <span>Rajaji Nagar, Krishnagiri</span>
                <span className="text-primary">Serving Pan-India</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionOne;
