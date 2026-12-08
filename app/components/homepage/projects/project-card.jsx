"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import {
  FaCameraRetro,
  FaChartLine,
  FaGithub,
  FaMapLocationDot,
  FaPaw,
  FaPlaneDeparture,
  FaStore,
  FaWandMagicSparkles,
} from "react-icons/fa6";
import { HiOutlineArrowUpRight } from "react-icons/hi2";

const icons = {
  store: FaStore,
  wand: FaWandMagicSparkles,
  map: FaMapLocationDot,
  camera: FaCameraRetro,
  vet: FaPaw,
  chart: FaChartLine,
  plane: FaPlaneDeparture,
};

const VISIBLE_TOOLS = 5;

export default function ProjectCard({ project, index, isActive }) {
  const Icon = icons[project.icon] ?? FaStore;
  const [expanded, setExpanded] = useState(false);
  const tools = expanded ? project.tools : project.tools.slice(0, VISIBLE_TOOLS);
  const hidden = project.tools.length - VISIBLE_TOOLS;

  return (
    <motion.li
      layout
      data-project-slide
      aria-current={isActive ? "true" : undefined}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: isActive ? 1 : 0.42, scale: isActive ? 1 : 0.94 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.045, ease: [0.22, 1, 0.36, 1] }}
      className="w-[min(88vw,840px)] shrink-0 snap-center list-none"
    >
      <motion.article
        whileHover={{ y: isActive ? -4 : -1 }}
        className={`group grid h-full overflow-hidden border transition-colors duration-300 xl:grid-cols-[minmax(17rem,0.76fr)_minmax(0,1.24fr)] ${
          isActive
            ? "border-[#f5f5f5] bg-[#f5f5f5] text-[#121212] shadow-[0_24px_70px_-35px_rgba(245,245,245,0.35)]"
            : "border-line bg-card text-ink"
        }`}
      >
        <div className="relative order-1 aspect-[2/1] w-full overflow-hidden border-b border-line bg-[#171717] xl:order-2 xl:self-center xl:border-b-0 xl:border-l xl:border-black/10">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.name} website preview`}
              fill
              sizes="(max-width: 1279px) 88vw, 520px"
              className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full items-center justify-between px-7 text-slate-100 sm:px-9">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-sage-500">
                  Engineering project
                </p>
                <p className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">{project.name}</p>
              </div>
              <Icon aria-hidden className="h-10 w-10 text-sage-500 sm:h-12 sm:w-12" />
            </div>
          )}
          <span className="absolute right-3 top-3 border border-white/20 bg-[#121212]/90 px-2 py-1 font-mono text-[10px] font-semibold tracking-widest text-white">
            {String(project.id).padStart(2, "0")}
          </span>
        </div>

        <div className="order-2 flex flex-col p-5 sm:p-7 xl:order-1 xl:justify-center xl:p-8">
          <div className="flex flex-wrap gap-1.5">
            {project.categories.map((category) => (
              <span
                key={category}
                className={`border px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                  isActive ? "border-black/15 text-black/60" : "border-line text-muted"
                }`}
              >
                {category}
              </span>
            ))}
          </div>

          <h3 className="mt-4 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">{project.name}</h3>
          <p className={`mt-2 text-sm font-medium sm:text-base ${isActive ? "text-black/80" : "text-ink"}`}>
            {project.tagline}
          </p>
          <p className={`mt-3 text-sm leading-relaxed ${isActive ? "text-black/65" : "text-muted"}`}>
            {project.description}
          </p>

          <p className={`mt-5 border-t pt-3 font-mono text-[10px] uppercase tracking-wider ${
            isActive ? "border-black/15 text-black/60" : "border-line text-muted"
          }`}>
            Role <span className={`ml-2 font-sans font-medium normal-case tracking-normal ${
              isActive ? "text-black" : "text-ink"
            }`}>{project.role}</span>
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {tools.map((tool) => (
              <span
                key={tool}
                className={`border px-2 py-1 font-mono text-[10px] transition-colors ${
                  isActive
                    ? "border-black/15 text-black/65"
                    : "border-line text-muted group-hover:border-sage-300 group-hover:text-ink"
                }`}
              >
                {tool}
              </span>
            ))}
            {hidden > 0 && (
              <button
                type="button"
                onClick={() => setExpanded((previous) => !previous)}
                className={`border border-dashed px-2 py-1 font-mono text-[10px] transition ${
                  isActive
                    ? "border-black/30 text-black hover:bg-black/5"
                    : "border-sage-300 text-sage-700 hover:bg-sage-50"
                }`}
                aria-expanded={expanded}
              >
                {expanded ? "Show less" : `+${hidden} more`}
              </button>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                  isActive ? "bg-[#121212] text-white" : "bg-ink text-paper"
                }`}
              >
                Live project <HiOutlineArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <a
                href="#contact"
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                  isActive ? "bg-[#121212] text-white" : "bg-ink text-paper"
                }`}
              >
                Discuss project <HiOutlineArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.code && (
              <a
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                  isActive ? "border-black/20 text-black" : "border-line text-ink"
                }`}
              >
                <FaGithub className="h-3.5 w-3.5" /> Code
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </motion.li>
  );
}
