import Reveal from "./reveal";

export default function SectionHeading({ eyebrow, title, text, align = "left" }) {
  const center = align === "center";
  return (
    <Reveal className={`mb-10 md:mb-14 ${center ? "text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {text ? (
        <p className={`mt-3 max-w-2xl text-base leading-relaxed text-muted ${center ? "mx-auto" : ""}`}>
          {text}
        </p>
      ) : null}
    </Reveal>
  );
}
