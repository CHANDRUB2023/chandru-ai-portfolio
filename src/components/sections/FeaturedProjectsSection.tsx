import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedProjectsSection() {
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <section id="projects" className="relative py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header matching Reference Image */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2.5">
            <span className="font-heading text-2xl font-bold text-[#00D4FF]" aria-hidden="true">
              /
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Featured Projects
            </h2>
          </div>

          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-[#00D4FF] transition-colors"
          >
            <span>View All Projects</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 4-Column Featured Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((project, idx) => (
            <Reveal key={project.slug} delayMs={idx * 60}>
              <article className="glass-panel group relative flex h-full flex-col overflow-hidden rounded-2xl p-3 transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-500/55 hover:shadow-[0_14px_34px_-10px_rgba(0,102,255,0.35)]">
                {/* Thumbnail & Details Link */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#070B14] border border-slate-200/20 dark:border-slate-800/80">
                    {project.thumbnail && (
                      <Image
                        src={project.thumbnail}
                        alt={project.title}
                        fill
                        loading="eager"
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/85 via-transparent to-transparent" />
                  </div>
                </Link>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between pt-3.5 px-1 pb-1">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="inline-flex items-center rounded-full border border-blue-500/35 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-medium text-blue-700 dark:text-cyan-300">
                        {project.badgeCategory}
                      </span>
                      {project.status !== "Completed" && (
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-amber-600 dark:text-amber-300">
                          {project.status}
                        </span>
                      )}
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                    >
                      <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-[#00D4FF] transition-colors line-clamp-1">
                        {project.shortTitle}
                      </h3>
                    </Link>

                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8] line-clamp-2">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Bottom Row: Prominent Live Button (when deployed) + Tech Tags / Details Arrow */}
                  <div className="mt-4 flex items-center justify-between gap-2 pt-2.5 border-t border-slate-200/70 dark:border-slate-800/70">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#0066FF] to-[#2563EB] px-3 py-1.5 text-[11px] font-semibold text-white shadow-[0_0_14px_rgba(0,102,255,0.35)] hover:shadow-[0_0_20px_rgba(0,212,255,0.45)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <span>View Live Project</span>
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </a>
                    ) : (
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.slice(0, 2).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`View case study for ${project.title}`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 bg-white/50 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:border-blue-500 hover:bg-[#0066FF] hover:text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
