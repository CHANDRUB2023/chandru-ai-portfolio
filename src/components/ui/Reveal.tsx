"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/useMediaPreferences";

export function Reveal({
  children,
  className,
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const id = window.setTimeout(() => setVisible(true), 0);
      return () => window.clearTimeout(id);
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "40px 0px 40px 0px" }
    );
    obs.observe(el);

    // Safety fallback so tall sections on small mobile screens never remain hidden
    const fallback = window.setTimeout(() => setVisible(true), 900);
    return () => {
      obs.disconnect();
      window.clearTimeout(fallback);
    };
  }, [reducedMotion]);

  const isShown = reducedMotion || visible;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: isShown && !reducedMotion ? `${delayMs}ms` : "0ms" }}
      className={cn(
        "transition-all duration-500 ease-out will-change-transform",
        isShown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
        className
      )}
    >
      {children}
    </div>
  );
}
