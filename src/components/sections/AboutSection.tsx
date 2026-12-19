import React from "react";
import Link from "next/link";
import { ArrowUpRight, Compass, Cpu, Layers, Shield } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

const FOCUS_PILLARS = [
  {
    icon: Cpu,
    title: "AI, ML & Explainable Systems",
    text: "Designing supervised ML pipelines with Random Forest, SVM, Gradient Boosting, and SHAP/XAI reasoning.",
  },
  {
    icon: Shield,
    title: "Cybersecurity Intelligence",
    text: "Building Cowrie honeypot deception telemetry, MITRE ATT&CK mapping, and automated SOAR workflows.",
  },
  {
    icon: Compass,
    title: "Geospatial & Data Analytics",
    text: "Transforming 19,586+ Indian PIN codes and GeoJSON boundaries into interactive workforce decision dashboards.",
  },
  {
    icon: Layers,
    title: "Full-Stack & Mobile Engineering",
    text: "Shipping responsive Next.js, TypeScript, FastAPI, PostgreSQL/Prisma, and Android utility applications.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-14 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Intro */}
          <Reveal className="lg:col-span-5">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#00D4FF]">
              / About Me
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Engineering Practical Intelligence Across Domains
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
              {PERSONAL_INFO.summary}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="glass-panel rounded-xl p-3.5">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Location
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  Coimbatore, India
                </div>
              </div>
              <div className="glass-panel rounded-xl p-3.5">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Status
                </div>
                <div className="mt-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  Open for Internships
                </div>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-[#00D4FF] hover:underline"
              >
                <span>Explore Full 14-Project Directory</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          {/* Right 4 Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FOCUS_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delayMs={idx * 65}>
                  <div className="glass-panel group h-full rounded-2xl p-5 hover:border-blue-500/45 transition-all duration-300">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/10 border border-blue-500/30 text-[#00D4FF] group-hover:scale-105 transition-transform">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-slate-900 dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                      {pillar.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
