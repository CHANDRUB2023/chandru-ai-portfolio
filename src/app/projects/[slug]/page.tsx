import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Lightbulb,
  Target,
} from "lucide-react";
import { TechBrandIcon } from "@/components/hero/TechIcon";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found | Chandru B" };
  }
  return {
    title: `${project.title} | Chandru B Case Study`,
    description: project.shortDescription,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const related = PROJECTS.filter((p) => project.relatedSlugs.includes(p.slug));

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Breadcrumb */}
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-[#00D4FF]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Projects</span>
            </Link>
            <span className="font-mono-tech text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {project.classification}
            </span>
          </div>

          {/* Header Card */}
          <header className="glass-panel rounded-3xl p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="rounded-full border border-blue-500/40 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-700 dark:text-cyan-300">
                {project.badgeCategory}
              </span>
              <span className="rounded-full border border-slate-300 dark:border-slate-700 px-3 py-1 font-mono-tech text-xs font-semibold text-slate-700 dark:text-slate-300">
                Status: {project.status}
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              {project.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-[#94A3B8]">
              {project.overview}
            </p>

            {/* Verified External Links (Only rendered when available) */}
            {(project.githubUrl || project.liveUrl) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:opacity-95"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>View Live Project</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-white hover:border-blue-500/60"
                  >
                    <TechBrandIcon slug="github" color="currentColor" className="h-4 w-4" />
                    <span>View Source on GitHub</span>
                  </a>
                )}
              </div>
            )}

            {/* Thumbnail Preview */}
            {project.thumbnail && (
              <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200/30 dark:border-slate-800 bg-[#070B14]">
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 960px"
                  className="object-cover"
                />
              </div>
            )}
          </header>

          {/* Metrics Grid (when verified/recorded) */}
          {project.metrics && project.metrics.length > 0 && (
            <section aria-labelledby="metrics-heading">
              <h2
                id="metrics-heading"
                className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-4"
              >
                Recorded Evaluation & Scale Metrics
              </h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {project.metrics.map((m) => (
                  <div key={m.label} className="glass-panel rounded-2xl p-4 text-center">
                    <div className="font-heading text-xl sm:text-2xl font-bold text-blue-600 dark:text-[#00D4FF]">
                      {m.value}
                    </div>
                    <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
              {project.metricsNote && (
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {project.metricsNote}
                </p>
              )}
            </section>
          )}

          {/* Problem & Solution */}
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-2 text-[#00D4FF] mb-3">
                <AlertTriangle className="h-5 w-5" />
                <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                  Problem Statement
                </h2>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                {project.problemStatement}
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-2 text-[#00D4FF] mb-3">
                <Lightbulb className="h-5 w-5" />
                <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                  Proposed Solution
                </h2>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                {project.proposedSolution}
              </p>
            </div>
          </section>

          {/* System Architecture Diagram */}
          <section>
            <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-4">
              System Architecture
            </h2>
            <ArchitectureDiagram
              description={project.architecture.description}
              nodes={project.architecture.nodes}
            />
          </section>

          {/* Objectives & Key Features */}
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-2 text-[#00D4FF] mb-4">
                <Target className="h-5 w-5" />
                <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                  Objectives
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                {project.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D4FF]" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-2 text-[#00D4FF] mb-4">
                <CheckCircle2 className="h-5 w-5" />
                <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                  Key Features
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Working vs Planned Status Distinction (when applicable) */}
          {project.workingVsPlanned && (
            <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="glass-panel rounded-2xl p-6 border-emerald-500/25">
                <h2 className="font-heading text-lg font-bold text-emerald-700 dark:text-emerald-300 mb-3">
                  Implemented / Working Functionality
                </h2>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {project.workingVsPlanned.working.map((w) => (
                    <li key={w} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="glass-panel rounded-2xl p-6 border-amber-500/25">
                <h2 className="font-heading text-lg font-bold text-amber-700 dark:text-amber-300 mb-3">
                  Planned / In-Development Scope
                </h2>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {project.workingVsPlanned.planned.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Technology Stack */}
          <section className="glass-panel rounded-2xl p-6">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-4">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-cyan-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Challenges, Solutions & Future */}
          <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="glass-panel rounded-2xl p-6">
              <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-3">
                Challenges
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-[#94A3B8]">
                {project.challenges.map((c) => (
                  <li key={c}>• {c}</li>
                ))}
              </ul>
            </div>
            <div className="glass-panel rounded-2xl p-6">
              <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-3">
                Solutions
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-[#94A3B8]">
                {project.solutions.map((s) => (
                  <li key={s}>• {s}</li>
                ))}
              </ul>
            </div>
            <div className="glass-panel rounded-2xl p-6">
              <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-3">
                Future Enhancements
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-[#94A3B8]">
                {project.futureEnhancements.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Related Projects */}
          {related.length > 0 && (
            <section className="pt-4">
              <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Related Projects
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/projects/${rel.slug}`}
                    className="glass-panel group flex items-center justify-between gap-4 rounded-2xl p-5 hover:border-blue-500/50 transition-all"
                  >
                    <div>
                      <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#00D4FF]">
                        {rel.badgeCategory}
                      </span>
                      <h3 className="mt-1 font-heading text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-[#00D4FF]">
                        {rel.title}
                      </h3>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:translate-x-1 group-hover:text-[#00D4FF] transition-all" />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
