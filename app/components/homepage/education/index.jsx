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
          eyebrow="Education"
          title="Learning, always"
          text="A software engineering degree, plus continuous upskilling."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {educations.map((edu, i) => (
            <Reveal key={edu.id} delay={i * 0.08}>
              <div className="card-soft flex h-full items-start gap-4 p-5 sm:p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sage-100 text-sage-600">
                  <FaGraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-sage-600">{edu.duration}</p>
                  <h3 className="mt-1 text-lg font-semibold">{edu.title}</h3>
                  <p className="text-sm text-muted">{edu.institution}</p>
                </div>
              </div>
            </Reveal>
          ))}

          {certifications.map((c) => (
            <Reveal key={c.id} delay={0.16} className="md:col-span-2">
              <div className="card-soft flex flex-col gap-4 border-sage-200 bg-gradient-to-br from-sage-50 to-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-clay-100 text-clay-500">
                    <FaCertificate className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-clay-500">
                      Certification · {c.duration}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold">{c.title}</h3>
                    <p className="text-sm text-muted">{c.issuer}</p>
                  </div>
                </div>
                {c.link && (
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1.5 rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold transition hover:border-sage-300"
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
