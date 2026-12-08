"use client";

import Marquee from "react-fast-marquee";
import { marqueeSkills } from "@/utils/data/skills";

// A slow, quiet ticker. Pauses on hover and is frozen for reduced-motion users via CSS below.
export default function TechMarquee() {
  return (
    <div className="border-y border-line bg-card/60 py-4" aria-label="Technologies I work with">
      <Marquee gradient={false} speed={28} pauseOnHover autoFill>
        {marqueeSkills.map((s) => (
          <span key={s} className="mx-5 flex items-center gap-5 text-sm font-medium text-muted">
            {s}
            <span aria-hidden className="h-1 w-1 rounded-full bg-sage-300" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
