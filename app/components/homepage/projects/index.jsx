"use client";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
  HiOutlinePause,
  HiOutlinePlay,
} from "react-icons/hi2";
import { projectCategories, projectsData } from "@/utils/data/projects-data";
import SectionHeading from "../../helper/section-heading";
import ProjectCard from "./project-card";

const AUTOPLAY_DELAY = 4600;
const projectDisplayOrder = ["Safra Travel", "Rethink", "Modelhaus", "CraftNest", "TripMind"];
const orderedProjects = [...projectsData].sort((a, b) => {
  const aOrder = projectDisplayOrder.indexOf(a.name);
  const bOrder = projectDisplayOrder.indexOf(b.name);
  return (aOrder === -1 ? projectDisplayOrder.length : aOrder) -
    (bOrder === -1 ? projectDisplayOrder.length : bOrder);
});

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(trackRef, { amount: 0.2 });

  const visible = useMemo(
    () =>
      filter === "All"
        ? orderedProjects
        : orderedProjects.filter((project) => project.categories.includes(filter)),
    [filter]
  );

  const scrollToSlide = useCallback(
    (requestedIndex, behavior = "smooth") => {
      const track = trackRef.current;
      if (!track) return;

      const slides = Array.from(track.querySelectorAll("[data-project-slide]"));
      if (!slides.length) return;

      const targetIndex = ((requestedIndex % slides.length) + slides.length) % slides.length;
      const trackBounds = track.getBoundingClientRect();
      const slideBounds = slides[targetIndex].getBoundingClientRect();
      const trackCenter = trackBounds.left + track.clientWidth / 2;
      const slideCenter = slideBounds.left + slideBounds.width / 2;

      track.scrollTo({
        left: track.scrollLeft + slideCenter - trackCenter,
        behavior: reduceMotion ? "auto" : behavior,
      });
      setActiveSlide(targetIndex);
    },
    [reduceMotion]
  );

  const updateActiveSlide = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const slides = Array.from(track.querySelectorAll("[data-project-slide]"));
    if (!slides.length) return;

    const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
    const closestIndex = slides.reduce(
      (closest, slide, index) => {
        const bounds = slide.getBoundingClientRect();
        const distance = Math.abs(bounds.left + bounds.width / 2 - trackCenter);
        return distance < closest.distance ? { index, distance } : closest;
      },
      { index: 0, distance: Number.POSITIVE_INFINITY }
    ).index;

    setActiveSlide((current) => current === closestIndex ? current : closestIndex);
  }, []);

  const moveSlide = (direction) => scrollToSlide(activeSlide + direction);

  useEffect(() => {
    const frame = requestAnimationFrame(() => scrollToSlide(0, "auto"));
    return () => cancelAnimationFrame(frame);
  }, [filter, scrollToSlide]);

  useEffect(() => {
    if (reduceMotion || isPaused || !isInView || visible.length < 2) return;

    const timer = setInterval(() => scrollToSlide(activeSlide + 1), AUTOPLAY_DELAY);
    return () => clearInterval(timer);
  }, [activeSlide, isInView, isPaused, reduceMotion, scrollToSlide, visible.length]);

  return (
    <section id="projects" className="section relative isolate overflow-hidden border-y border-line">
      <div aria-hidden className="orbit -right-[22rem] top-24 h-[48rem] w-[48rem]" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="01 / Selected work"
          title="Projects in motion."
          text="A selection of products and platforms I have designed, built and shipped."
        />

        <LayoutGroup>
          <div
            role="group"
            aria-label="Filter projects"
            className="-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {projectCategories.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setFilter(category);
                    setActiveSlide(0);
                  }}
                  className={`relative isolate shrink-0 border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                    active ? "text-paper" : "text-muted hover:text-ink"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 -z-10 bg-ink"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : (
                    <span className="absolute inset-0 -z-10 border border-line bg-card" />
                  )}
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
            <p aria-live="polite" aria-atomic="true" className="font-mono text-xs tabular-nums text-muted">
              {String(Math.min(activeSlide + 1, visible.length)).padStart(2, "0")}
              <span className="px-2 text-sage-400">/</span>
              {String(visible.length).padStart(2, "0")}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPaused((paused) => !paused)}
                aria-label={isPaused ? "Play project carousel" : "Pause project carousel"}
                aria-pressed={isPaused}
                className="flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors hover:bg-sage-100"
              >
                {isPaused ? <HiOutlinePlay className="h-4 w-4" /> : <HiOutlinePause className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => moveSlide(-1)}
                aria-label="Previous project"
                disabled={visible.length < 2}
                className="flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors hover:bg-sage-100 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <HiOutlineArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => moveSlide(1)}
                aria-label="Next project"
                disabled={visible.length < 2}
                className="flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors hover:bg-sage-100 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <HiOutlineArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mb-5 flex justify-center gap-2" role="group" aria-label="Choose a project">
            {visible.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => scrollToSlide(index)}
                aria-label={`Show ${project.name}`}
                aria-current={activeSlide === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeSlide === index ? "w-7 bg-ink" : "w-2 bg-sage-300 hover:bg-sage-500"
                }`}
              />
            ))}
          </div>

          <motion.ul
            ref={trackRef}
            layout
            onScroll={updateActiveSlide}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
            }}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            aria-label="Featured projects"
            className="project-track -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 sm:mx-0 sm:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {visible.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  isActive={activeSlide === index}
                />
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </div>
    </section>
  );
}
