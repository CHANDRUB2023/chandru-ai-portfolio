"use client";

import React, { useState } from "react";
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Terminal,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

function CategoryIcon({ name }: { name: string }) {
  const cls = "h-4 w-4";
  switch (name) {
    case "terminal":
      return <Terminal className={cls} />;
    case "brain":
      return <BrainCircuit className={cls} />;
    case "code":
      return <Code2 className={cls} />;
    case "chart":
      return <BarChart3 className={cls} />;
    case "database":
      return <Database className={cls} />;
    default:
      return <Wrench className={cls} />;
  }
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="relative py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#00D4FF]">
              / Technical Capabilities
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Verified Skills & Tooling
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-[#94A3B8]">
              Core languages, machine learning algorithms, full-stack frameworks, and infrastructure tools applied across my projects.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all",
                selectedCategory === "all"
                  ? "bg-[#0066FF] text-white shadow-[0_0_16px_rgba(0,102,255,0.4)]"
                  : "glass-panel text-slate-700 dark:text-slate-300 hover:border-blue-500/50"
              )}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all",
                  selectedCategory === cat.id
                    ? "bg-[#0066FF] text-white shadow-[0_0_16px_rgba(0,102,255,0.4)]"
                    : "glass-panel text-slate-700 dark:text-slate-300 hover:border-blue-500/50"
                )}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => (
            <Reveal key={category.id} delayMs={idx * 45}>
              <div className="glass-panel h-full rounded-2xl p-6 hover:border-blue-500/45 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/15 border border-blue-500/30 text-[#00D4FF]">
                    <CategoryIcon name={category.iconName} />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700/80 bg-white/70 dark:bg-[#0B1220]/90 px-3 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-200 hover:border-cyan-400/50 transition-colors"
                    >
                      <span>{skill.name}</span>
                      {skill.tag && (
                        <span className="rounded bg-blue-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-blue-600 dark:text-[#00D4FF]">
                          {skill.tag}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
