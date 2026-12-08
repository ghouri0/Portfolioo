import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-2 font-display text-5xl font-semibold tracking-tight sm:text-6xl">Page not found</h1>
      <p className="mt-3 max-w-md text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-sage-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-sage-600/25 transition hover:bg-sage-700"
      >
        Back to home
      </Link>
    </div>
  );
}
