import Link from "next/link";
import { personalData } from "@/utils/data/personal-data";

export default function Footer() {
  return (
    <footer className="border-t border-line pb-28 md:pb-0">
      <div className="container-x flex flex-col gap-3 py-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} · Designed and built by{" "}
          <Link
            href={personalData.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-sage-700 underline-offset-4 hover:underline"
          >
            Muhammad Ali
          </Link>
        </p>
        <p className="text-sm text-muted/80">Next.js · Tailwind CSS · Framer Motion</p>
      </div>
    </footer>
  );
}
