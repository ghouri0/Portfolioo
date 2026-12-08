"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { HiOutlineArrowDownTray, HiOutlineArrowUpRight } from "react-icons/hi2";
import { personalData } from "@/utils/data/personal-data";

const words = ["Scalable Web Apps", "Payment Platforms", "AI-Powered Products", "Real Time Experiences"];
const longestWord = "Real Time Experiences";

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % words.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-grid max-w-full align-bottom">
      <span aria-hidden className="invisible col-start-1 row-start-1 max-w-full italic">
        {longestWord}
      </span>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.35 }}
          className="col-start-1 row-start-1 inline-block max-w-full italic text-sage-600"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const floaters = [
  { label: "React & Next.js", className: "left-0 top-10 sm:-left-6", delay: 0 },
  { label: "Node & NestJS", className: "right-0 top-1/3 sm:-right-6", delay: 0.8 },
  { label: "Stripe · OpenAI", className: "bottom-8 left-2 sm:-left-4", delay: 1.6 },
];

export default function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-16">
      <div className="container-x">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Photo (first on mobile, like an app profile header) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-1 mx-auto w-full max-w-[13.5rem] sm:max-w-xs lg:order-2 lg:max-w-sm"
          >
            <div className="absolute -inset-3 -z-10 rounded-t-[999px] rounded-b-[2rem] bg-gradient-to-b from-sage-200 to-clay-100 opacity-80 blur-xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] border border-line bg-sand shadow-xl shadow-ink/10">
              <Image
                src={personalData.profile}
                alt="Portrait of Muhammad Ali"
                fill
                priority
                sizes="(max-width: 640px) 60vw, 360px"
                className="object-cover object-top"
              />
            </div>

            {floaters.map((f) => (
              <motion.span
                key={f.label}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: f.delay }}
                className={`chip absolute shadow-md shadow-ink/5 ${f.className}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
                {f.label}
              </motion.span>
            ))}
          </motion.div>

          {/* Copy */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="order-2 flex flex-col items-center gap-5 text-center lg:order-1 lg:items-start lg:text-left"
          >
            <motion.span variants={fadeUp} className="chip">
              <span className="pulse-dot h-2 w-2 rounded-full bg-sage-500" />
              Open to remote opportunities
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Hi, I&apos;m Muhammad.
              <br />
              I build <RotatingWord />
            </motion.h1>

            <motion.p variants={fadeUp} className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {personalData.intro}
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <motion.a
                whileTap={{ scale: 0.96 }}
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-sage-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-sage-600/25 transition hover:bg-sage-700"
              >
                View projects <HiOutlineArrowUpRight className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileTap={{ scale: 0.96 }}
                href={personalData.resume}
                download="Muhammad_Ali_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-6 py-3 text-sm font-semibold text-ink transition hover:border-sage-300"
              >
                <HiOutlineArrowDownTray className="h-4 w-4" /> Get resume
              </motion.a>
            </motion.div>

            <motion.div variants={fadeUp} className="flex items-center gap-3">
              {[
                { href: personalData.github, label: "GitHub", Icon: FaGithub },
                { href: personalData.linkedIn, label: "LinkedIn", Icon: FaLinkedinIn },
              ].map(({ href, label, Icon }) => (
                <motion.a
                  key={label}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.92 }}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:text-sage-600"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
