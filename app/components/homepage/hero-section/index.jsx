"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { HiOutlineArrowDown, HiOutlineArrowUpRight } from "react-icons/hi2";
import { personalData } from "@/utils/data/personal-data";

const words = ["scalable products", "payment platforms", "AI experiences", "real-time systems"];
const longestWord = "payment platforms";

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function RotatingWord() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => setIndex((current) => (current + 1) % words.length), 2600);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  return (
    <span className="relative inline-grid max-w-full align-bottom">
      <span aria-hidden className="invisible col-start-1 row-start-1 max-w-full italic">
        {longestWord}
      </span>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.35 }}
          className="col-start-1 row-start-1 inline-block max-w-full text-sage-600"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function HeroSection() {
  const socials = [
    { href: personalData.github, label: "GitHub", Icon: FaGithub },
    { href: personalData.linkedIn, label: "LinkedIn", Icon: FaLinkedinIn },
  ];

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[78svh] flex-col justify-center overflow-hidden py-16 sm:min-h-[82svh] sm:py-20 lg:min-h-[calc(100svh-4rem)]"
    >
      <div aria-hidden className="orbit -right-[22rem] -top-[24rem] h-[56rem] w-[56rem]" />
      <div aria-hidden className="stripe-field absolute -bottom-4 -left-20 h-36 w-72 opacity-40 sm:h-52 sm:w-[34rem]" />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="container-x relative z-10"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
          <motion.p variants={fadeUp} className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:text-xs">
            Muhammad Ali <span className="px-2 text-ink">/</span> Full-stack developer
          </motion.p>
          <motion.p variants={fadeUp} className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:text-xs">
            Rawalpindi, Pakistan <span className="px-2 text-ink">/</span> Available for opportunities
          </motion.p>
        </div>

        <motion.div variants={fadeUp} className="relative">
          <span aria-hidden className="absolute -left-1 top-4 hidden gap-2 sm:flex">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="h-2 w-2 rounded-full bg-ink" />
            ))}
          </span>
          <h1 className="font-mono text-[clamp(3rem,10vw,8.5rem)] font-medium leading-[0.94] tracking-[-0.075em] text-ink">
            Full-stack
            <br />
            <span className="inline-block sm:ml-[18vw]">Developer</span>
          </h1>
          <span aria-hidden className="absolute -bottom-2 right-0 hidden gap-2 sm:flex">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="h-2 w-2 rounded-full bg-ink" />
            ))}
          </span>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-7 grid gap-6 sm:mt-9 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end"
        >
          <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Crafting <RotatingWord /> for people and businesses. {personalData.intro}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
            <motion.a
              whileTap={{ scale: 0.96 }}
              href="#projects"
              className="inline-flex min-h-11 items-center gap-3 rounded-full bg-ink px-5 font-mono text-xs font-semibold uppercase tracking-wide text-paper transition-colors hover:bg-white"
            >
              Selected work <HiOutlineArrowUpRight className="h-4 w-4" />
            </motion.a>
            <motion.a
              whileTap={{ scale: 0.96 }}
              href={personalData.resume}
              download="Muhammad_Ali_Resume.pdf"
              aria-label="Download resume"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              <HiOutlineArrowDown className="h-4 w-4" />
            </motion.a>
            {socials.map(({ href, label, Icon }) => (
              <motion.a
                key={label}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/30 bg-white/[0.06] px-4 font-mono text-xs font-semibold uppercase tracking-wide text-ink shadow-sm transition-colors hover:border-white hover:bg-white/10"
              >
                <Icon className="h-4 w-4" aria-hidden />
                {label}
                <HiOutlineArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
