"use client";

import Marquee from "react-fast-marquee";
import { useReducedMotion } from "framer-motion";
import { marqueeSkills } from "@/utils/data/skills";

// Continuous ticker echoing the moving type used in the reference portfolio.
export default function TechMarquee() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="border-y border-line bg-card py-4 sm:py-5" role="region" aria-label="Technologies I work with">
      <Marquee gradient={false} speed={32} pauseOnHover autoFill play={!reduceMotion} aria-hidden="true">
        {marqueeSkills.map((s, i) => (
          <span key={`${s}-${i}`} className="mx-5 flex items-center gap-5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-muted sm:mx-8 sm:gap-8 sm:text-xs">
            {s}
            <span aria-hidden className="text-ink">*</span>
          </span>
        ))}
      </Marquee>
      <span className="sr-only">{marqueeSkills.join(", ")}</span>
    </div>
  );
}
