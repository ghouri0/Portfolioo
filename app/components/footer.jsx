import Link from "next/link";
import { personalData } from "@/utils/data/personal-data";

export default function Footer() {
  return (
    <footer className="border-t border-line pb-28 md:pb-0">
      <div className="container-x flex flex-col gap-3 py-7 md:flex-row md:items-center md:justify-between">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
          © {new Date().getFullYear()} / Built by{" "}
          <Link
            href={personalData.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ink underline-offset-4 hover:underline"
          >
            Muhammad Ali
          </Link>
        </p>
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted/80">Next.js / Tailwind CSS / Framer Motion</p>
      </div>
    </footer>
  );
}
