import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectsDirectory } from "@/components/projects/ProjectsDirectory";

export const metadata: Metadata = {
  title: "All Projects Directory | Chandru B Portfolio",
  description:
    "Explore Chandru B's complete directory of AI/ML systems, cybersecurity tools, geospatial dashboards, full-stack applications, prototypes, and research concepts.",
};

export default function ProjectsPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-[#00D4FF] mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>

          <div className="max-w-3xl mb-10">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#00D4FF]">
              / Complete Portfolio Index
            </span>
            <h1 className="mt-2 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              All Projects & Engineering Work
            </h1>
            <p className="mt-3 text-base text-slate-600 dark:text-[#94A3B8]">
              Filter across completed production projects, active builds, related operational modules, prototypes, and research concepts.
            </p>
          </div>

          <ProjectsDirectory />
        </div>
      </main>
      <Footer />
    </div>
  );
}
