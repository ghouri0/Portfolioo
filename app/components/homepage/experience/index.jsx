"use client";

import { motion } from "framer-motion";
import { experiences } from "@/utils/data/experience";
import SectionHeading from "../../helper/section-heading";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="03 / Experience"
          title="Building things that matter."
          text="A career spent moving from thoughtful frontend work to full product ownership."
        />

        <ol className="relative ml-2 border-l border-line sm:ml-3">
          {experiences.map((exp, i) => (
            <motion.li
              key={exp.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative pb-8 pl-6 last:pb-0 sm:pl-10"
            >
              <span className="absolute -left-[5px] top-7 h-2 w-2 bg-ink ring-4 ring-paper">
                {i === 0 && <span className="pulse-dot absolute inset-0 bg-ink" />}
              </span>

              <article className="group border-t border-line py-5 transition-colors duration-300 hover:border-sage-400 sm:py-7">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{exp.duration}</p>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">{exp.title}</h3>
                    <p className="mt-1 text-sm text-muted">
                      <span className="text-ink">{exp.company}</span> <span className="px-1 text-sage-500">/</span> {exp.location}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </div>

                <ul className="mt-5 grid gap-x-8 gap-y-2 text-sm leading-relaxed text-muted md:grid-cols-2">
                  {exp.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <span aria-hidden className="mt-[0.55rem] h-1 w-1 shrink-0 bg-sage-400" />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.stack.map((s) => (
                    <span key={s} className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-muted">
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
