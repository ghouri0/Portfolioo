"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  HiOutlineBriefcase,
  HiOutlineEnvelope,
  HiOutlineHome,
  HiOutlineSparkles,
  HiOutlineSquares2X2,
} from "react-icons/hi2";
import { personalData } from "@/utils/data/personal-data";

const sections = ["hero", "about", "experience", "skills", "projects", "education", "contact"];

const desktopLinks = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

// Mobile-first: five thumb-reach tabs, like a native app.
const mobileTabs = [
  { label: "Home", id: "hero", Icon: HiOutlineHome },
  { label: "Work", id: "experience", Icon: HiOutlineBriefcase },
  { label: "Skills", id: "skills", Icon: HiOutlineSparkles },
  { label: "Projects", id: "projects", Icon: HiOutlineSquares2X2 },
  { label: "Contact", id: "contact", Icon: HiOutlineEnvelope },
];

function useActiveSection() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const els = sections.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return active;
}

// "about" and "education" live under the nearest bottom tab
const tabFor = (id) =>
  ({ about: "hero", education: "contact" })[id] ?? id;

export default function Navbar() {
  const active = useActiveSection();
  const activeTab = tabFor(active);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top bar */}
      <header
        className={`sticky top-0 z-50 w-full border-b transition-colors duration-300 ${
          scrolled ? "border-line bg-paper/80 backdrop-blur-xl" : "border-transparent bg-transparent"
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between">
          <Link href="/#hero" aria-label="Home" className="flex items-center gap-2.5">
            <MALogo size={34} />
            <span className="font-display text-lg font-semibold tracking-tight">Muhammad Ali</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {desktopLinks.map((item) => {
              const isActive = active === item.id;
              return (
                <Link
                  key={item.id}
                  href={`/#${item.id}`}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive ? "text-sage-700" : "text-muted hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="desktop-active"
                      className="absolute inset-0 -z-10 rounded-full bg-sage-100"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <a
            href={personalData.resume}
            download="Muhammad_Ali_Resume.pdf"
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition hover:bg-sage-700 active:scale-95"
          >
            Resume
          </a>
        </div>
      </header>

      {/* Mobile bottom tab bar */}
      <nav
        aria-label="Quick navigation"
        className="pb-safe fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pt-2 md:hidden"
      >
        <ul className="flex w-full max-w-sm items-center justify-between rounded-full border border-line bg-card/90 p-1.5 shadow-lg shadow-ink/10 backdrop-blur-xl">
          {mobileTabs.map(({ label, id, Icon }) => {
            const isActive = activeTab === id;
            return (
              <li key={id} className="flex-1">
                <Link
                  href={`/#${id}`}
                  aria-label={label}
                  aria-current={isActive ? "true" : undefined}
                  className="relative flex flex-col items-center gap-0.5 rounded-full py-2 text-[11px] font-medium"
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-active"
                      className="absolute inset-0 rounded-full bg-sage-100"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <Icon
                    className={`relative h-5 w-5 transition-colors ${
                      isActive ? "text-sage-700" : "text-muted"
                    }`}
                  />
                  <span className={`relative ${isActive ? "text-sage-700" : "text-muted"}`}>
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

const MALogo = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden>
    <rect x="1.5" y="1.5" width="37" height="37" rx="11" fill="url(#ma-fill)" />
    <path
      d="M11 26V14L20 22L29 14V26"
      stroke="#f7f4ec"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <defs>
      <linearGradient id="ma-fill" x1="0" y1="0" x2="40" y2="40">
        <stop offset="0%" stopColor="#5b8a6b" />
        <stop offset="100%" stopColor="#375b45" />
      </linearGradient>
    </defs>
  </svg>
);
