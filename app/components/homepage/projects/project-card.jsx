"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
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

const accents = {
  sage: { from: "#dcebd6", to: "#f3f0e2", fg: "#375b45" },
  clay: { from: "#f6dccb", to: "#fbf1e6", fg: "#9a5a38" },
  sky: { from: "#d8e8ee", to: "#f2f1e6", fg: "#3b6a7d" },
  rose: { from: "#f3d9d9", to: "#fbf0e8", fg: "#9a4d54" },
  mint: { from: "#d3ede2", to: "#f3f1e3", fg: "#2f7a5e" },
  sand: { from: "#ece3cc", to: "#faf5e8", fg: "#7a6a3a" },
};

const VISIBLE_TOOLS = 5;

export default function ProjectCard({ project, index }) {
  const Icon = icons[project.icon] ?? FaStore;
  const a = accents[project.accent] ?? accents.sage;
  const [expanded, setExpanded] = useState(false);

  // Gentle 3D tilt for mouse users only (touch gets a press animation instead)
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rx = useSpring(tiltX, { stiffness: 180, damping: 18 });
  const ry = useSpring(tiltY, { stiffness: 180, damping: 18 });
  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    tiltY.set(((e.clientX - r.left) / r.width - 0.5) * 7);
    tiltX.set(-((e.clientY - r.top) / r.height - 0.5) * 7);
  };
  const reset = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const tools = expanded ? project.tools : project.tools.slice(0, VISIBLE_TOOLS);
  const hidden = project.tools.length - VISIBLE_TOOLS;

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.5, delay: Math.min(index, 5) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="list-none"
      style={{ perspective: 900 }}
    >
      <motion.article
        onPointerMove={onMove}
        onPointerLeave={reset}
        whileHover={{ y: -6 }}
        whileTap={{ scale: 0.985 }}
        style={{ rotateX: rx, rotateY: ry }}
        className="group card-soft flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl hover:shadow-ink/10"
      >
        {/* Project preview */}
        <div
          className={`relative h-36 overflow-hidden sm:h-40 ${project.image ? "bg-sand" : "shimmer"}`}
          style={{ background: `linear-gradient(135deg, ${a.from}, ${a.to})` }}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.name} website preview`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover object-top"
            />
          ) : <>
          {/* Floating shapes for projects without a supplied screenshot */}
          <motion.span
            aria-hidden
            animate={{ y: [0, -10, 0], x: [0, 6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-6 -top-6 h-28 w-28 rounded-full opacity-40"
            style={{ background: a.fg }}
          />
          <motion.span
            aria-hidden
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-8 left-10 h-24 w-24 rounded-full bg-white/50"
          />
          {/* skeleton "UI" lines */}
          <div aria-hidden className="absolute bottom-4 left-5 flex flex-col gap-1.5 opacity-70">
            <span className="h-1.5 w-20 rounded-full bg-white/80" />
            <span className="h-1.5 w-12 rounded-full bg-white/60" />
          </div>

          <motion.div
            whileHover={{ rotate: -8, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 300, damping: 14 }}
            className="absolute left-5 top-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/70 shadow-sm backdrop-blur"
            style={{ color: a.fg }}
          >
            <Icon className="h-6 w-6" />
          </motion.div>

          <span
            className="absolute right-4 top-4 font-display text-sm font-semibold tabular-nums"
            style={{ color: a.fg }}
          >
            {String(project.id).padStart(2, "0")}
          </span>
          </>}
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap gap-1.5">
            {project.categories.map((c) => (
              <span key={c} className="rounded-full bg-sage-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-sage-700">
                {c}
              </span>
            ))}
          </div>

          <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{project.name}</h3>
          <p className="text-sm font-medium text-sage-700">{project.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

          <p className="mt-4 text-xs text-muted">
            Role: <span className="font-medium text-ink">{project.role}</span>
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {tools.map((t) => (
              <span key={t} className="rounded-full border border-line bg-paper px-2.5 py-1 text-xs text-ink transition-colors group-hover:border-sage-300">
                {t}
              </span>
            ))}
            {hidden > 0 && (
              <button
                type="button"
                onClick={() => setExpanded((p) => !p)}
                className="rounded-full border border-dashed border-sage-300 px-2.5 py-1 text-xs font-medium text-sage-700 transition hover:bg-sage-50"
                aria-expanded={expanded}
              >
                {expanded ? "Show less" : `+${hidden} more`}
              </button>
            )}
          </div>

          {(project.demo || project.code) && (
            <div className="mt-5 flex gap-3 pt-1">
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-paper transition hover:bg-sage-700">
                  Live demo <HiOutlineArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.code && (
                <a href={project.code} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-xs font-semibold transition hover:border-sage-300">
                  <FaGithub className="h-3.5 w-3.5" /> Code
                </a>
              )}
            </div>
          )}
        </div>
      </motion.article>
    </motion.li>
  );
}
