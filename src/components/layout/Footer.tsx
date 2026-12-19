import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white/70 dark:bg-[#03060D] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link href="/" className="font-heading text-xl font-bold text-slate-900 dark:text-white">
            CB<span className="text-[#00D4FF]">.</span>
          </Link>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            © 2026 {PERSONAL_INFO.name} • Coimbatore, India
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600 dark:text-slate-400">
          <Link href="/#about" className="hover:text-blue-600 dark:hover:text-[#00D4FF]">
            About
          </Link>
          <Link href="/projects" className="hover:text-blue-600 dark:hover:text-[#00D4FF]">
            All Projects
          </Link>
          <Link href="/#experience" className="hover:text-blue-600 dark:hover:text-[#00D4FF]">
            Experience
          </Link>
          <Link href="/#skills" className="hover:text-blue-600 dark:hover:text-[#00D4FF]">
            Skills
          </Link>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 dark:hover:text-[#00D4FF]"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 dark:hover:text-[#00D4FF]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email Chandru B"
            className="inline-flex items-center gap-1 hover:text-blue-600 dark:hover:text-[#00D4FF]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
