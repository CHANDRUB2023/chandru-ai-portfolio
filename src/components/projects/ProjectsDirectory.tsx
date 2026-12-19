"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Filter, Search, X } from "lucide-react";
import { TechBrandIcon } from "@/components/hero/TechIcon";
import { PROJECTS } from "@/data/portfolio";
import type { ProjectCategory, ProjectStatus } from "@/types/portfolio";
import { cn } from "@/lib/utils";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "AI & ML",
  "Cybersecurity",
  "Data Analytics",
  "Full-Stack",
  "Geospatial",
  "Mobile",
];

const STATUSES: ("All" | ProjectStatus)[] = [
  "All",
  "Completed",
  "In Progress",
  "Prototype",
  "Module",
  "Concept",
];

const STATUS_STYLE: Record<ProjectStatus, string> = {
  Completed:
    "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  "In Progress":
    "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  Prototype:
    "border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  Module:
    "border-indigo-500/35 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
  Concept:
    "border-slate-400/40 bg-slate-500/10 text-slate-700 dark:text-slate-300",
};

export function ProjectsDirectory() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const [status, setStatus] = useState<"All" | ProjectStatus>("All");
  const [techFilter, setTechFilter] = useState<string>("All");

  const topTechnologies = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of PROJECTS) {
      for (const t of p.technologies) {
        counts.set(t, (counts.get(t) ?? 0) + 1);
      }
    }
    return [
      "All",
      ...Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 12)
        .map(([name]) => name),
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (category !== "All" && !p.categories.includes(category)) return false;
      if (status !== "All" && p.status !== status) return false;
      if (techFilter !== "All" && !p.technologies.includes(techFilter)) return false;
      if (q) {
        const hay = [
          p.title,
          p.shortDescription,
          p.badgeCategory,
          p.classification,
          ...p.technologies,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, category, status, techFilter]);

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setStatus("All");
    setTechFilter("All");
  };

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Search */}
          <div className="md:col-span-6 relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects, technologies, or domains..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-[#03060D]/80 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
            />
          </div>

          {/* Status Select */}
          <div className="md:col-span-3">
            <label htmlFor="status-filter" className="sr-only">
              Filter by status
            </label>
            <select
              id="status-filter"
              value={status}
              onChange={(e) => setStatus(e.target.value as "All" | ProjectStatus)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-[#03060D]/80 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s === "All" ? "Status: All" : `Status: ${s}`}
                </option>
              ))}
            </select>
          </div>

          {/* Tech Filter Select */}
          <div className="md:col-span-3">
            <label htmlFor="tech-filter" className="sr-only">
              Filter by technology
            </label>
            <select
              id="tech-filter"
              value={techFilter}
              onChange={(e) => setTechFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-[#03060D]/80 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
            >
              {topTechnologies.map((t) => (
                <option key={t} value={t}>
                  {t === "All" ? "Technology: All" : `Tech: ${t}`}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">
              <Filter className="h-3.5 w-3.5" />
              Category:
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold transition-all",
                  category === cat
                    ? "bg-[#0066FF] text-white shadow-[0_0_14px_rgba(0,102,255,0.4)]"
                    : "border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-500/60"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {(search || category !== "All" || status !== "All" || techFilter !== "All") && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-[#00D4FF] hover:underline"
            >
              <X className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs sm:text-sm text-slate-600 dark:text-slate-400">
        <span>
          Showing <strong className="text-slate-900 dark:text-white">{filtered.length}</strong> of{" "}
          {PROJECTS.length} documented entries (completed projects, modules, prototypes & concepts)
        </span>
      </div>

      {/* Project Grid */}
      {filtered.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center">
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            No matching projects found
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Try clearing your search query or adjusting the category/status filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-xl bg-[#0066FF] px-4 py-2 text-xs font-semibold text-white"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="glass-panel group flex flex-col justify-between overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50"
            >
              <div>
                {/* Optional Thumbnail for featured items */}
                {project.thumbnail && (
                  <Link
                    href={`/projects/${project.slug}`}
                    className="relative mb-4 block aspect-[16/9] overflow-hidden rounded-xl bg-[#070B14] border border-slate-800/70"
                  >
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                )}

                {/* Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-blue-500/35 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-medium text-blue-700 dark:text-cyan-300">
                    {project.badgeCategory}
                  </span>
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider",
                      STATUS_STYLE[project.status]
                    )}
                  >
                    {project.status}
                  </span>
                </div>

                <div className="mt-2 font-mono-tech text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {project.classification}
                </div>

                <Link href={`/projects/${project.slug}`}>
                  <h2 className="mt-1.5 font-heading text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-[#00D4FF] transition-colors">
                    {project.title}
                  </h2>
                </Link>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                  {project.shortDescription}
                </p>

                {/* Tech Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 5 && (
                    <span className="rounded-md bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 text-[11px] text-slate-500">
                      +{project.technologies.length - 5}
                    </span>
                  )}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200/70 dark:border-slate-800/70 pt-4">
                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500"
                    >
                      <TechBrandIcon slug="github" color="currentColor" className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live project`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#0066FF] to-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white shadow-[0_0_12px_rgba(0,102,255,0.3)] hover:opacity-95 transition-all"
                    >
                      <span>View Live Project</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-[#00D4FF] hover:underline ml-auto"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
