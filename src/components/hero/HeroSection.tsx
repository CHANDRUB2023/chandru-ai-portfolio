"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Activity,
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Cloud,
  Code2,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import {
  HERO_ACHIEVEMENTS,
  HERO_FLOATING_CARDS,
  PERSONAL_INFO,
  TECH_STACK_STRIP,
} from "@/data/portfolio";
import { TechBrandIcon, type TechSlug } from "@/components/hero/TechIcon";
import { StaticGlobeFallback } from "@/components/hero/StaticGlobeFallback";
import { useAdaptiveQuality, usePrefersReducedMotion } from "@/hooks/useMediaPreferences";
import { cn } from "@/lib/utils";

const ParticleGlobe = dynamic(
  () => import("@/components/hero/ParticleGlobe").then((m) => m.ParticleGlobe),
  {
    ssr: false,
    loading: () => <StaticGlobeFallback />,
  }
);

const AMBIENT_PARTICLES = [
  { top: "12%", left: "58%", size: 3, delay: "0s" },
  { top: "24%", left: "91%", size: 2, delay: "0.8s" },
  { top: "62%", left: "53%", size: 2.5, delay: "1.4s" },
  { top: "74%", left: "88%", size: 3, delay: "0.4s" },
  { top: "18%", left: "78%", size: 2, delay: "1.9s" },
  { top: "48%", left: "95%", size: 2.5, delay: "1.1s" },
];

function AchievementIcon({ icon }: { icon: string }) {
  if (icon === "activity") return <Activity className="h-5 w-5 text-[#00D4FF]" />;
  if (icon === "map") return <MapPin className="h-5 w-5 text-[#00D4FF]" />;
  return <GraduationCap className="h-5 w-5 text-[#00D4FF]" />;
}

function FloatingCardIcon({ icon }: { icon: string }) {
  const cls = "h-4 w-4 sm:h-5 sm:w-5 text-[#00D4FF]";
  switch (icon) {
    case "brain":
      return <BrainCircuit className={cls} />;
    case "code":
      return <Code2 className={cls} />;
    case "chart":
      return <BarChart3 className={cls} />;
    case "shield":
      return <ShieldCheck className={cls} />;
    case "smartphone":
      return <Smartphone className={cls} />;
    default:
      return <Cloud className={cls} />;
  }
}

export function HeroSection() {
  const pointer = useRef({ x: 0, y: 0 });
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [mount3D, setMount3D] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const quality = useAdaptiveQuality();

  // Progressive 3D enhancement: render core hero & static globe immediately,
  // then load Three.js WebGL only on idle for capable devices.
  useEffect(() => {
    if (quality === "mobile-low") return;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setMount3D(true), { timeout: 600 });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(() => setMount3D(true), 120);
    return () => window.clearTimeout(timer);
  }, [quality]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || quality !== "desktop") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointer.current = { x: nx, y: ny };
    setParallax({ x: nx, y: ny });
  };

  const cardPositions: Record<string, string> = {
    "left-top": "top-[10%] left-[0%] animate-float-1",
    "left-mid": "top-[37%] left-[-2%] xl:left-[-3%] animate-float-2",
    "left-bottom": "bottom-[17%] left-[0%] animate-float-3",
    "right-top": "top-[11%] right-[0%] xl:right-[1%] animate-float-2",
    "right-mid": "top-[39%] right-[-1%] xl:right-[-2%] animate-float-1",
    "right-bottom": "bottom-[16%] right-[0%] xl:right-[1%] animate-float-3",
  };

  const show3D = mount3D && quality !== "mobile-low";

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="hero-radial-backdrop relative overflow-x-clip pt-20 pb-8 sm:pt-24 lg:pt-24 lg:pb-10"
    >
      {/* Subtle Background Cyber Dot Grid */}
      <div className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-60" />

      {/* Subtle Ambient Particles (Desktop only) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        {AMBIENT_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
            }}
            className="animate-float-1 absolute rounded-full bg-cyan-400/70 shadow-[0_0_10px_#00D4FF]"
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* LEFT COLUMN — renders immediately at 0ms */}
          <div className="lg:col-span-6 z-20">
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-emerald-700 dark:text-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.14)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span>{PERSONAL_INFO.availability}</span>
            </div>

            {/* Hero Heading */}
            <h1 className="mt-4 sm:mt-5 font-heading text-[2rem] leading-[1.12] font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl xl:text-[3.65rem] xl:leading-[1.08]">
              Hi, I&rsquo;m{" "}
              <span className="bg-gradient-to-r from-[#0077FF] via-[#00A8FF] to-[#38BDF8] bg-clip-text text-transparent">
                {PERSONAL_INFO.name}
              </span>
              <span
                aria-hidden="true"
                className="animate-cursor-blink ml-1 inline-block h-[0.9em] w-[3px] align-middle bg-[#00D4FF] shadow-[0_0_12px_#00D4FF]"
              />
            </h1>

            {/* Roles */}
            <p className="mt-3 text-sm sm:text-lg font-semibold text-slate-800 dark:text-slate-100 tracking-tight">
              AI/ML Developer{" "}
              <span className="mx-1 text-[#00D4FF]">•</span> Software Developer{" "}
              <span className="mx-1 text-[#00D4FF]">•</span> Data Analyst
            </p>

            {/* Short Description */}
            <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
              {PERSONAL_INFO.heroTagline}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,102,255,0.4)] hover:shadow-[0_0_32px_rgba(0,212,255,0.45)] hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="glass-panel inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500/60 hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Mail className="h-4 w-4 text-[#00D4FF]" />
                <span>Contact Me</span>
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download="Chandru_B_Professional_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-[#00D4FF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Download className="h-4 w-4" />
                <span>Resume</span>
              </a>
            </div>

            {/* Verified Achievement Stat Cards */}
            <div className="mt-6 sm:mt-7 grid grid-cols-3 gap-2 sm:gap-3.5 max-w-xl">
              {HERO_ACHIEVEMENTS.map((item) => (
                <div
                  key={item.id}
                  className="glass-panel rounded-xl px-2.5 py-2.5 sm:px-4 sm:py-3.5 hover:border-blue-500/45 transition-colors min-w-0"
                >
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    <div className="hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 border border-blue-500/20">
                      <AchievementIcon icon={item.icon} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-heading text-base sm:text-2xl font-bold text-slate-900 dark:text-white leading-none truncate">
                        {item.value}
                      </div>
                      <div className="mt-1 text-[10px] sm:text-xs text-slate-600 dark:text-[#94A3B8] leading-tight">
                        {item.label}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Tech Stack Strip */}
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-4">
              <span className="font-mono-tech text-[11px] sm:text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Tech Stack
              </span>
              <span className="h-4 w-px bg-slate-300 dark:bg-slate-700" aria-hidden="true" />
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                {TECH_STACK_STRIP.map((tech) => (
                  <div
                    key={tech.name}
                    title={tech.name}
                    className="group relative flex h-8 w-8 items-center justify-center rounded-lg bg-slate-200/70 dark:bg-[#0B1220]/90 border border-slate-300/70 dark:border-slate-800 text-slate-800 dark:text-slate-100 hover:border-blue-500/50 hover:-translate-y-0.5 transition-all"
                  >
                    <TechBrandIcon
                      slug={tech.slug as TechSlug}
                      color={tech.color}
                      className="h-4 w-4"
                    />
                    <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow transition-opacity group-hover:opacity-100">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — CINEMATIC GLOBE + PORTRAIT + ORBITAL RINGS + FLOATING CARDS */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
            <div className="relative h-[340px] w-full max-w-[560px] overflow-hidden sm:overflow-visible sm:h-[460px] lg:h-[520px]">
              {/* Deep Radial Blue Spotlight (lighter blur on mobile GPU) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[44%] h-[270px] w-[270px] sm:h-[420px] sm:w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,136,255,0.38)_0%,rgba(0,102,255,0.14)_48%,transparent_72%)] blur-lg sm:blur-2xl"
              />

              {/* Adaptive 3D Particle Globe / Static SVG Fallback */}
              <div
                style={{
                  transform:
                    reducedMotion || quality !== "desktop"
                      ? undefined
                      : `translate3d(${parallax.x * -8}px, ${parallax.y * -8}px, 0)`,
                }}
                className="absolute right-[4%] sm:right-[6%] top-[4%] h-[250px] w-[250px] sm:h-[380px] sm:w-[380px] lg:h-[420px] lg:w-[420px] transition-transform duration-200 ease-out z-0"
              >
                {show3D ? (
                  <ParticleGlobe pointer={pointer} quality={quality} />
                ) : (
                  <StaticGlobeFallback />
                )}
              </div>

              {/* Back Half of Tilted Orbital Ring */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 320"
                className="pointer-events-none absolute left-1/2 top-[56%] w-[98%] sm:w-[106%] -translate-x-1/2 -translate-y-1/2 z-10 overflow-visible"
              >
                <defs>
                  <linearGradient id="orbitBackGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0066FF" stopOpacity="0.1" />
                    <stop offset="50%" stopColor="#00D4FF" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#0066FF" stopOpacity="0.15" />
                  </linearGradient>
                </defs>
                <g transform="rotate(-13 300 160)">
                  <path
                    d="M 45 160 A 255 72 0 0 1 555 160"
                    fill="none"
                    stroke="url(#orbitBackGrad)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </g>
              </svg>

              {/* Portrait of Chandru B (WebP Transparent Cutout) */}
              <div
                style={{
                  transform:
                    reducedMotion || quality !== "desktop"
                      ? undefined
                      : `translate3d(${parallax.x * 5}px, ${parallax.y * 4}px, 0)`,
                }}
                className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-[53%] h-[92%] w-[74%] sm:w-[70%] z-20 transition-transform duration-200 ease-out"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={PERSONAL_INFO.portraitPath}
                    alt="Portrait of Chandru B"
                    fill
                    priority
                    sizes="(max-width: 640px) 260px, (max-width: 1024px) 360px, 420px"
                    className="object-contain object-bottom drop-shadow-[0_0_22px_rgba(0,150,255,0.32)]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-50 via-slate-50/40 to-transparent dark:from-[#03060D] dark:via-[#03060D]/60 dark:to-transparent" />
                </div>
              </div>

              {/* Front Half of Tilted Orbital Ring */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 320"
                className="pointer-events-none absolute left-1/2 top-[56%] w-[98%] sm:w-[106%] -translate-x-1/2 -translate-y-1/2 z-30 overflow-visible"
              >
                <defs>
                  <linearGradient id="orbitFrontGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0066FF" stopOpacity="0.2" />
                    <stop offset="30%" stopColor="#00D4FF" stopOpacity="0.95" />
                    <stop offset="70%" stopColor="#38BDF8" stopOpacity="1" />
                    <stop offset="100%" stopColor="#0066FF" stopOpacity="0.2" />
                  </linearGradient>
                  <filter id="orbitGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <g transform="rotate(-13 300 160)">
                  <path
                    d="M 45 160 A 255 72 0 0 0 555 160"
                    fill="none"
                    stroke="url(#orbitFrontGrad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    filter="url(#orbitGlow)"
                  />
                  <circle cx="486" cy="202" r="4.5" fill="#E0F2FE" filter="url(#orbitGlow)" />
                </g>
              </svg>

              {/* 6 Floating Holographic Glassmorphism Cards (Desktop / Tablet Perimeter) */}
              <div className="hidden sm:block">
                {HERO_FLOATING_CARDS.map((card) => (
                  <div
                    key={card.id}
                    className={cn(
                      "glass-card-blue absolute z-40 rounded-xl px-3.5 py-2.5 transition-all duration-300 hover:scale-105 hover:border-cyan-400/70",
                      cardPositions[card.position]
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 border border-cyan-400/30">
                        <FloatingCardIcon icon={card.icon} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-white leading-tight max-w-[116px]">
                          {card.shortLabel}
                        </div>
                        {"hasSparkline" in card && card.hasSparkline && (
                          <svg
                            viewBox="0 0 72 16"
                            className="mt-1 h-3 w-16 text-[#00D4FF]"
                            aria-hidden="true"
                          >
                            <path
                              d="M2 13 L14 9 L24 11 L36 5 L48 8 L60 3 L70 6"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                            />
                          </svg>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Grid for the 6 Capability Cards (No face/text overlap) */}
            <div className="mt-3 grid w-full grid-cols-2 gap-2.5 sm:hidden">
              {HERO_FLOATING_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="glass-card-blue flex items-center gap-2 rounded-xl px-2.5 py-2.5 min-w-0"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 border border-cyan-400/25">
                    <FloatingCardIcon icon={card.icon} />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-900 dark:text-white leading-tight">
                    {card.shortLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
