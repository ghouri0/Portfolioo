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
          <div className="relative overflow-hidden rounded-[2rem] border border-sage-200 bg-gradient-to-br from-sage-100 via-card to-clay-100 p-6 sm:p-10 lg:p-14">
            <motion.span
              aria-hidden
              animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sage-300 blur-3xl"
            />

            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <p className="eyebrow">Get in touch</p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                  Let&apos;s build something good together.
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
                  I&apos;m open to remote full-stack and backend roles, and freelance projects. Send a note and I&apos;ll get back to you.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <motion.a
                    whileTap={{ scale: 0.96 }}
                    href={`mailto:${personalData.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-sage-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-sage-600/25 transition hover:bg-sage-700"
                  >
                    <HiOutlineEnvelope className="h-4 w-4" /> Say hello
                  </motion.a>
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={copyEmail}
                    className="inline-flex min-w-[9.5rem] items-center justify-center gap-2 rounded-full border border-line bg-card px-6 py-3 text-sm font-semibold transition hover:border-sage-300"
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

              <div className="flex flex-col gap-3">
                <a
                  href={`mailto:${personalData.email}`}
                  className="card-soft break-all p-4 text-sm font-medium transition hover:border-sage-300"
                >
                  {personalData.email}
                </a>
                {rows.map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="card-soft flex items-center gap-3 p-4 text-sm transition hover:border-sage-300"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-sage-600" />
                    {label}
                  </a>
                ))}
                <div className="mt-1 flex gap-3">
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
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card transition-colors hover:text-sage-600"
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
