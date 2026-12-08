"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FaGithub, FaLinkedinIn, FaLocationDot, FaPhone } from "react-icons/fa6";
import { HiOutlineClipboardDocument, HiOutlineCheck, HiOutlineEnvelope } from "react-icons/hi2";
import { personalData } from "@/utils/data/personal-data";
import Reveal from "../../helper/reveal";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${personalData.email}`;
    }
  };

  const rows = [
    { Icon: FaPhone, label: personalData.phone, href: `tel:${personalData.phone}` },
    {
      Icon: FaLocationDot,
      label: personalData.address.trim(),
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(personalData.address)}`,
    },
  ];

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden border-y border-line py-10 sm:py-14 lg:py-20">
            <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
              <div>
                <p className="eyebrow">07 / Contact</p>
                <h2 className="mt-4 max-w-3xl font-display text-5xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
                  Have a good one in mind?
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
                  I&apos;m open to remote full-stack and backend roles, and freelance projects. Let&apos;s talk about what we can make.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <motion.a
                    whileTap={{ scale: 0.96 }}
                    href={`mailto:${personalData.email}`}
                    className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:bg-sage-600"
                  >
                    <HiOutlineEnvelope className="h-4 w-4" /> Say hello
                  </motion.a>
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={copyEmail}
                    className="inline-flex min-w-[9.5rem] items-center justify-center gap-2 border border-line px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider transition hover:border-sage-300"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copied ? "done" : "copy"}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="inline-flex items-center gap-2"
                      >
                        {copied ? (
                          <>
                            <HiOutlineCheck className="h-4 w-4 text-sage-600" /> Copied
                          </>
                        ) : (
                          <>
                            <HiOutlineClipboardDocument className="h-4 w-4" /> Copy email
                          </>
                        )}
                      </motion.span>
                    </AnimatePresence>
                  </motion.button>
                </div>
              </div>

              <div className="flex flex-col border-t border-line">
                <a
                  href={`mailto:${personalData.email}`}
                  className="flex items-center justify-between gap-4 border-b border-line py-5 text-sm font-medium transition hover:text-sage-600 sm:text-base"
                >
                  {personalData.email}
                  <HiOutlineEnvelope className="h-4 w-4 shrink-0" />
                </a>
                {rows.map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 border-b border-line py-5 text-sm text-muted transition hover:text-ink"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-muted" />
                    {label}
                  </a>
                ))}
                <div className="mt-5 flex gap-3">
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
                      className="flex h-11 w-11 items-center justify-center border border-line transition-colors hover:bg-ink hover:text-paper"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
