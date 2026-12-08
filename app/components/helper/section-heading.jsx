import Reveal from "./reveal";

export default function SectionHeading({ eyebrow, title, text, align = "left" }) {
  const center = align === "center";
  return (
    <Reveal className={`mb-10 border-b border-line pb-6 md:mb-14 md:pb-8 ${center ? "text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <div className={`mt-3 flex flex-col gap-3 ${center ? "items-center" : "md:flex-row md:items-end md:justify-between"}`}>
        <h2 className="max-w-3xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.055em] text-ink sm:text-5xl lg:text-6xl">
          {title}
        </h2>
        {text ? (
          <p className={`max-w-xl text-sm leading-relaxed text-muted sm:text-base ${center ? "mx-auto" : "md:max-w-sm md:pb-1"}`}>
            {text}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
