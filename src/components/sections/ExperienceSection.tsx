import React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Calendar, CheckCircle2, Info, MapPin } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-14 lg:py-24 bg-slate-100/60 dark:bg-[#070B14]/70 border-y border-slate-200/70 dark:border-slate-800/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#00D4FF]">
            / Experience
          </span>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Internship & Industry Impact
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-[#94A3B8]">
            Applied analytics, geospatial engineering, and operational reporting delivered in real-world workflows.
          </p>
        </div>

        <div className="mt-10 relative pl-6 sm:pl-10 border-l-2 border-blue-500/30 space-y-8">
          {EXPERIENCE.map((item) => (
            <Reveal key={item.id} className="relative">
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[33px] sm:-left-[49px] top-6 flex h-4 w-4 items-center justify-center rounded-full bg-[#0066FF] ring-4 ring-slate-100 dark:ring-[#070B14] shadow-[0_0_14px_#00D4FF]"
              />

              <div className="glass-panel rounded-2xl p-5 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-700 dark:text-cyan-300">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{item.type}</span>
                    </div>
                    <h3 className="mt-3 font-heading text-2xl font-bold text-slate-900 dark:text-white">
                      {item.organization}
                    </h3>
                    <p className="mt-1 text-base font-semibold text-blue-600 dark:text-[#00D4FF]">
                      {item.role}
                    </p>
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5 font-mono-tech">
                      <Calendar className="h-4 w-4 text-[#00D4FF]" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[#00D4FF]" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                  {item.summary}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {item.highlights.map((h) => (
                    <div
                      key={h}
                      className="rounded-xl border border-blue-500/20 bg-blue-500/5 px-3.5 py-2.5 text-xs font-medium text-slate-800 dark:text-slate-200"
                    >
                      {h}
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                    Key Responsibilities
                  </h4>
                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {item.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/70 dark:border-slate-800/80 pt-4">
                  {item.configurableNote ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <Info className="h-3.5 w-3.5 shrink-0 text-blue-500" />
                      <span>{item.configurableNote}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      <span>Verified Industry Internship</span>
                    </span>
                  )}

                  <Link
                    href="/projects/a2c-analytical-dashboard"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-[#00D4FF] hover:underline ml-auto"
                  >
                    <span>View A2C Case Study</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
