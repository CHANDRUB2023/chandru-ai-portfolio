import React from "react";
import { ArrowRight } from "lucide-react";
import type { ArchitectureNode } from "@/types/portfolio";
import { cn } from "@/lib/utils";

const LAYER_STYLES: Record<ArchitectureNode["layer"], string> = {
  input: "border-cyan-400/40 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  process: "border-blue-500/40 bg-blue-500/10 text-blue-700 dark:text-blue-300",
  ai: "border-indigo-500/45 bg-indigo-500/15 text-indigo-700 dark:text-indigo-300",
  output: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
};

export function ArchitectureDiagram({
  description,
  nodes,
}: {
  description: string;
  nodes: ArchitectureNode[];
}) {
  return (
    <div className="glass-panel rounded-2xl p-6">
      <p className="text-sm text-slate-600 dark:text-[#94A3B8] mb-6">{description}</p>

      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {nodes.map((node, index) => (
          <React.Fragment key={node.id}>
            <div
              className={cn(
                "flex-1 rounded-xl border p-4 text-center shadow-sm",
                LAYER_STYLES[node.layer]
              )}
            >
              <div className="font-mono-tech text-[10px] uppercase tracking-widest opacity-75">
                Stage 0{index + 1}
              </div>
              <div className="mt-1 font-heading text-sm font-bold text-slate-900 dark:text-white">
                {node.label}
              </div>
              {node.sublabel && (
                <div className="mt-0.5 text-xs opacity-85">{node.sublabel}</div>
              )}
            </div>

            {index < nodes.length - 1 && (
              <div className="flex items-center justify-center text-[#00D4FF] py-1 md:py-0">
                <ArrowRight className="h-5 w-5 rotate-90 md:rotate-0" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
