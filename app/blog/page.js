import { articles } from "@/utils/data/articles";
import BlogCard from "../components/homepage/blog/blog-card";

export const metadata = {
  title: "Articles | Muhammad Ali",
  description:
    "Practical notes on marketplace payments, real-time systems and AI-powered product engineering.",
};

export default function BlogPage() {
  return (
    <main className="container-x section">
      <header className="mb-10 border-b border-line pb-6 lg:mb-14">
        <p className="eyebrow">06 / Writing</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
          Articles
        </h1>
        <p className="mt-3 max-w-xl text-muted">
          Practical notes on software, systems and the decisions behind useful products.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {articles.map((article) => (
          <BlogCard key={article.slug} article={article} />
        ))}
      </div>
    </main>
  );
}
