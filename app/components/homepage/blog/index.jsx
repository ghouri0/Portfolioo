import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { articles } from "@/utils/data/articles";
import SectionHeading from "../../helper/section-heading";
import BlogCard from "./blog-card";

export default function Blog() {
  return (
    <section id="blogs" className="section relative overflow-hidden border-y border-line">
      <div aria-hidden className="orbit -left-[25rem] top-12 h-[44rem] w-[44rem]" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="06 / Writing"
          title="Ideas, in writing."
          text="Practical notes on the systems and product decisions behind my work."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {articles.map((article) => (
            <BlogCard key={article.slug} article={article} />
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:text-sage-600"
          >
            All articles <FaArrowRight aria-hidden className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
