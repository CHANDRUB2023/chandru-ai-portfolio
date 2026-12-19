"use client";

import { useSyncExternalStore } from "react";

export type QualityTier = "desktop" | "mobile-high" | "mobile-low";

interface NetworkInfo {
  saveData?: boolean;
  effectiveType?: string;
}

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

function subscribeMobile(callback: () => void) {
  const mq = window.matchMedia("(max-width: 767px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

export function useIsMobile(): boolean {
  return useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia("(max-width: 767px)").matches,
    () => false
  );
}

function subscribeQuality(callback: () => void) {
  const mqMobile = window.matchMedia("(max-width: 767px)");
  const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  mqMobile.addEventListener("change", callback);
  mqMotion.addEventListener("change", callback);
  return () => {
    mqMobile.removeEventListener("change", callback);
    mqMotion.removeEventListener("change", callback);
  };
}

export function detectWebGLSupport(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2", { powerPreference: "high-performance" }) ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

function getQualitySnapshot(): QualityTier {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.matchMedia("(max-width: 767px)").matches;
  const nav = navigator as Navigator & {
    connection?: NetworkInfo;
    deviceMemory?: number;
  };
  const saveData = Boolean(nav.connection?.saveData);
  const netType = nav.connection?.effectiveType ?? "";
  const slowNetwork = netType === "slow-2g" || netType === "2g" || netType === "3g";
  const lowCores = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 2;
  const lowMem = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2;

  if (reducedMotion || saveData || !detectWebGLSupport()) {
    return "mobile-low";
  }

  if (isMobile) {
    if (slowNetwork || lowCores || lowMem) {
      return "mobile-low";
    }
    return "mobile-high";
  }

  return "desktop";
}

export function useAdaptiveQuality(): QualityTier {
  return useSyncExternalStore(
    subscribeQuality,
    getQualitySnapshot,
    () => "desktop" as QualityTier
  );
}
