"use client";

import React from "react";
import {
  siCplusplus,
  siDocker,
  siGithub,
  siJavascript,
  siNextdotjs,
  siOpenjdk,
  siPostgresql,
  siPython,
  siReact,
} from "simple-icons";

const ICON_MAP = {
  python: siPython,
  openjdk: siOpenjdk,
  cplusplus: siCplusplus,
  javascript: siJavascript,
  react: siReact,
  nextdotjs: siNextdotjs,
  postgresql: siPostgresql,
  docker: siDocker,
  github: siGithub,
} as const;

export type TechSlug = keyof typeof ICON_MAP;

export function TechBrandIcon({
  slug,
  color,
  className = "h-5 w-5",
}: {
  slug: TechSlug;
  color: string;
  className?: string;
}) {
  const icon = ICON_MAP[slug];
  if (!icon) return null;

  const isAdaptiveMono = slug === "nextdotjs" || slug === "github";

  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      aria-label={icon.title}
      className={className}
      fill={isAdaptiveMono ? "currentColor" : color}
    >
      <path d={icon.path} />
    </svg>
  );
}
