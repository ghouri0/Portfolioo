import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HiOutlineArrowLeft, HiOutlineArrowUpRight } from "react-icons/hi2";
import { articles } from "@/utils/data/articles";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }) {
  const article = articles.find(({ slug }) => slug === params.slug);
  if (!article) return {};

  return {
    title: `${article.title} | Muhammad Ali`,
    description: article.excerpt,
  };
}

export default function ArticlePage({ params }) {
  const article = articles.find(({ slug }) => slug === params.slug);
  if (!article) notFound();

  return (
    <main className="container-x section">
      <Link
        href="/#blogs"
        className="mb-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-ink"
      >
        <HiOutlineArrowLeft aria-hidden className="h-4 w-4" />
        Back to portfolio
      </Link>

      <article className="mx-auto max-w-3xl">
        <header className="border-b border-line pb-7 sm:pb-10">
          <p className="eyebrow">{article.category}</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-ink sm:text-6xl">
            {article.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {article.excerpt}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-muted">Engineering note</span>
            <span aria-hidden className="text-sage-500">/</span>
            <span className="font-mono text-xs text-muted">{article.readTime}</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="border border-line px-2.5 py-1 font-mono text-[10px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="relative mt-8 aspect-[2/1] overflow-hidden rounded-[1.25rem] border border-line bg-card">
          <Image
            src={article.coverImage}
            fill
            sizes="(max-width: 768px) 90vw, 768px"
            alt={`${article.relatedProject} project screen`}
            className="object-contain"
            priority
          />
        </div>

        <div className="mt-8 sm:mt-10">
          <p className="text-base leading-relaxed text-ink sm:text-lg">
            {article.introduction}
          </p>

          <div className="mt-8 space-y-8">
            {article.sections.map((section, index) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  <span className="mr-3 font-mono text-xs text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.points && (
                  <ul className="mt-4 space-y-2 border-l border-line pl-4 text-sm leading-relaxed text-muted sm:text-base">
                    {section.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <Link
            href="/#projects"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:bg-white"
          >
            Explore {article.relatedProject}
            <HiOutlineArrowUpRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>
      </article>
    </main>
  );
}
