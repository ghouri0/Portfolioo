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
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="About me"
          title="Reliable products, made with care"
          text={personalData.description}
        />

        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="card-soft h-full p-3 text-center sm:p-5 sm:text-left">
                <p className="font-display text-2xl font-semibold text-sage-600 sm:text-4xl">{s.value}</p>
                <p className="mt-1 text-[11px] leading-snug text-muted sm:text-sm">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {focus.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={0.1 + i * 0.08}>
              <div className="card-soft h-full p-6 transition-transform duration-300 hover:-translate-y-1">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-100 text-sage-600">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
