"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const LiquidEther = dynamic(() => import("@/components/LiquidEther"), {
  ssr: false,
});

export default function DeferredLiquidEther() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoad) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={containerRef} className="absolute inset-0 z-0" aria-hidden="true">
      {shouldLoad && (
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
      )}
    </div>
  );
}
