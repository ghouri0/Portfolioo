"use client";

import { motion } from "framer-motion";
import { experiences } from "@/utils/data/experience";
import SectionHeading from "../../helper/section-heading";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've been building"
          text="Three roles, from internship to engineer, all shipping real products."
        />

        <ol className="relative ml-3 border-l border-sage-200 sm:ml-4">
          {experiences.map((exp, i) => (
            <motion.li
              key={exp.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative pb-8 pl-6 last:pb-0 sm:pl-10"
            >
              <span className="absolute -left-[7px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-sage-500 bg-paper">
                {i === 0 && <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-sage-500" />}
              </span>

              <div className="card-soft p-5 transition-shadow duration-300 hover:shadow-lg sm:p-7">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold sm:text-xl">{exp.title}</h3>
                    <p className="text-sm text-sage-700">
                      {exp.company} <span className="text-muted">· {exp.location}</span>
                    </p>
                  </div>
                  <span className="mt-1 w-fit rounded-full bg-sage-100 px-3 py-1 text-xs font-medium text-sage-700 sm:mt-0">
                    {exp.duration}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                  {exp.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-400" />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
