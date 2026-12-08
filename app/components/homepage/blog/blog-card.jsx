import Image from "next/image";
import Link from "next/link";
import { HiOutlineArrowUpRight } from "react-icons/hi2";

export default function BlogCard({ article }) {
  return (
    <article className="group overflow-hidden rounded-[1.25rem] border border-line bg-card transition-colors hover:border-sage-400">
      <Link
        href={`/blog/${article.slug}`}
        aria-label={`Read article: ${article.title}`}
        className="relative block aspect-[16/10] overflow-hidden bg-sand"
      >
        <Image
          src={article.coverImage}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 360px"
          alt=""
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex h-full flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-muted">
          <p>{article.category}</p>
          <p>{article.readTime}</p>
        </div>
        <Link
          href={`/blog/${article.slug}`}
          className="mt-3 text-ink transition-colors group-hover:text-sage-600"
        >
          <h3 className="text-lg font-semibold leading-snug tracking-tight sm:text-xl">
            {article.title}
          </h3>
        </Link>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
          {article.excerpt}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="border border-line px-2 py-1 font-mono text-[10px] text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
        <Link
          href={`/blog/${article.slug}`}
          className="mt-5 inline-flex w-fit items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink"
        >
          Read article <HiOutlineArrowUpRight aria-hidden className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
