"use client";

import React, { useState } from "react";
import { Award, Calendar, Eye, GraduationCap, MapPin, X } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import type { CertificationItem } from "@/types/portfolio";

export function EducationSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  return (
    <section
      id="education"
      className="relative py-16 lg:py-24 bg-slate-100/60 dark:bg-[#070B14]/70 border-y border-slate-200/70 dark:border-slate-800/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Academic Timeline */}
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#00D4FF]">
              / Education
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Academic Foundation
            </h2>

            <div className="mt-8 relative pl-6 border-l-2 border-blue-500/30 space-y-6">
              {EDUCATION.map((edu, idx) => (
                <Reveal key={edu.degree} delayMs={idx * 60}>
                  <div className="relative glass-panel rounded-2xl p-6">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[33px] top-6 h-4 w-4 rounded-full bg-[#00D4FF] ring-4 ring-slate-100 dark:ring-[#070B14] shadow-[0_0_12px_#00D4FF]"
                    />

                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 border border-blue-500/30 px-3 py-1 text-xs font-semibold text-blue-700 dark:text-cyan-300">
                        <GraduationCap className="h-3.5 w-3.5" />
                        <span>{edu.status}</span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-slate-500 dark:text-slate-400">
                        <Calendar className="h-3.5 w-3.5 text-[#00D4FF]" />
                        {edu.period}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-xl font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-300">
                      {edu.institution}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5" />
                      {edu.location}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-sm text-slate-600 dark:text-[#94A3B8]">
                      {edu.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D4FF]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Certifications & Activities */}
          <div className="lg:col-span-5">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#00D4FF]">
              / Credentials
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Certifications & Hackathons
            </h2>

            <div className="mt-8 space-y-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="glass-panel rounded-2xl p-6 hover:border-blue-500/45 transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/15 border border-blue-500/30 text-[#00D4FF]">
                        <Award className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-blue-600 dark:text-cyan-300">
                          {cert.issuer} • {cert.category}
                        </span>
                        <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                          {cert.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                    {cert.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-200/70 dark:border-slate-800/80">
                    <span className="font-mono-tech text-xs text-slate-500 dark:text-slate-400">
                      {cert.year}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-cyan-300 hover:bg-blue-600 hover:text-white transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Preview Details</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Preview Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="glass-panel max-w-lg w-full rounded-2xl p-6 shadow-2xl border border-blue-500/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#00D4FF]">
                  {selectedCert.issuer}
                </span>
                <h3
                  id="cert-modal-title"
                  className="mt-1 font-heading text-xl font-bold text-slate-900 dark:text-white"
                >
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedCert(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 dark:text-slate-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              {selectedCert.description}
            </p>

            <div className="mt-5 rounded-xl border border-dashed border-blue-500/40 bg-blue-950/10 dark:bg-[#03060D]/80 p-6 text-center">
              <Award className="mx-auto h-10 w-10 text-[#00D4FF]/80" />
              <p className="mt-3 text-xs font-medium text-slate-700 dark:text-slate-300">
                Certificate Document Status
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {selectedCert.note}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
