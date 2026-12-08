"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { projectCategories, projectsData } from "@/utils/data/projects-data";
import SectionHeading from "../../helper/section-heading";
import ProjectCard from "./project-card";

const projectDisplayOrder = ["Safra Travel", "Rethink", "Modelhaus", "CraftNest", "TripMind"];
const orderedProjects = [...projectsData].sort((a, b) => {
  const aOrder = projectDisplayOrder.indexOf(a.name);
  const bOrder = projectDisplayOrder.indexOf(b.name);
  return (aOrder === -1 ? projectDisplayOrder.length : aOrder) -
    (bOrder === -1 ? projectDisplayOrder.length : bOrder);
});

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const visible = useMemo(
    () =>
      filter === "All"
        ? orderedProjects
        : orderedProjects.filter((p) => p.categories.includes(filter)),
    [filter]
  );

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          text="Marketplaces, AI tools and platforms with real payments, real-time features and clean design."
        />

        {/* Filter pills: horizontally scrollable on small screens */}
        <LayoutGroup>
          <div
            role="tablist"
            aria-label="Filter projects"
            className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {projectCategories.map((c) => {
              const active = filter === c;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(c)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active ? "text-white" : "text-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 -z-10 rounded-full bg-sage-600"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {!active && <span className="absolute inset-0 -z-10 rounded-full border border-line bg-card" />}
                  {c}
                </button>
              );
            })}
          </div>

          <motion.ul layout className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </div>
    </section>
  );
}
