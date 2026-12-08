import { FaCertificate, FaGraduationCap } from "react-icons/fa6";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import { certifications, educations } from "@/utils/data/educations";
import Reveal from "../../helper/reveal";
import SectionHeading from "../../helper/section-heading";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="05 / Education"
          title="Curiosity, continued."
          text="A software engineering degree, plus continuous upskilling."
        />

        <div className="grid gap-x-8 md:grid-cols-2">
          {educations.map((edu, i) => (
            <Reveal key={edu.id} delay={i * 0.08}>
              <div className="flex h-full items-start gap-4 border-t border-line py-6 sm:py-7">
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-line text-muted">
                  <FaGraduationCap className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted">{edu.duration}</p>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight">{edu.title}</h3>
                  <p className="mt-1 text-sm text-muted">{edu.institution}</p>
                </div>
              </div>
            </Reveal>
          ))}

          {certifications.map((c) => (
            <Reveal key={c.id} delay={0.16} className="md:col-span-2">
              <div className="flex flex-col gap-4 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between sm:py-7">
                <div className="flex items-start gap-4">
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-line text-muted">
                    <FaCertificate className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                      Certification / {c.duration}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight">{c.title}</h3>
                    <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                  </div>
                </div>
                {c.link && (
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1.5 border border-line px-4 py-2 font-mono text-xs uppercase tracking-wide transition hover:bg-ink hover:text-paper"
                  >
                    View certificate <HiOutlineArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
