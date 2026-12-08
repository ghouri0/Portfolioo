import Image from "next/image";
import Reveal from "../../helper/reveal";
import SectionHeading from "../../helper/section-heading";
import { personalData } from "@/utils/data/personal-data";
import { FaBolt, FaCreditCard, FaWandMagicSparkles } from "react-icons/fa6";

const stats = [
  { value: "3+", label: "Years building production apps" },
  { value: "7", label: "Featured projects" },
  { value: "IBM", label: "Full-Stack JavaScript certified" },
];

const focus = [
  {
    Icon: FaBolt,
    title: "Full-stack products",
    text: "From database design to polished UI with React, Next.js, Node.js, NestJS and GraphQL.",
  },
  {
    Icon: FaCreditCard,
    title: "Payments & real-time",
    text: "Stripe, Stripe Connect and Revolut flows, escrow, split payouts and WebSocket chat.",
  },
  {
    Icon: FaWandMagicSparkles,
    title: "AI-powered features",
    text: "LLM and OpenAI integrations: itineraries, resume analysis and personalized recommendations.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section relative overflow-hidden">
      <div aria-hidden className="orbit -left-[28rem] top-12 h-[46rem] w-[46rem]" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="02 / About me"
          title="Thoughtful engineering. Human experiences."
          text="I turn complex ideas into useful, dependable products. From the first system decision to the final interaction, I care about how every detail works together."
        />

        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="flex flex-col justify-between gap-8">
            <Reveal>
              <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {personalData.description}
              </p>
            </Reveal>
            <div className="grid grid-cols-3 border-y border-line py-5">
              {stats.map((stat, index) => (
                <Reveal key={stat.label} delay={index * 0.08}>
                  <div className="h-full px-2 first:pl-0 sm:px-4">
                    <p className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[10px] leading-snug text-muted sm:text-xs">
                      {stat.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="relative mx-auto w-full max-w-[24rem] lg:ml-auto">
            <div aria-hidden className="orbit -inset-5" />
            <div className="group relative aspect-[4/5] overflow-hidden border border-line bg-sand">
              <Image
                src={personalData.profile}
                alt="Portrait of Muhammad Ali"
                fill
                sizes="(max-width: 640px) 85vw, 380px"
                className="object-cover object-top grayscale transition duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <p className="absolute -bottom-4 left-4 border border-line bg-paper px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Muhammad Ali / Full-stack developer
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-3 md:grid-cols-3 md:gap-4">
          {focus.map(({ Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.08} className="h-full">
              <article
                className={`group h-full rounded-[1.5rem] p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-7 ${
                  index === 0
                    ? "bg-ink text-paper"
                    : "border border-line bg-card text-ink"
                }`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                    index === 0 ? "border-black/15" : "border-line"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${index === 0 ? "text-black/65" : "text-muted"}`}>
                  {text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
