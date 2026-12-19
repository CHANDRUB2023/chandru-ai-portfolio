"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { StaticGlobeFallback } from "@/components/hero/StaticGlobeFallback";
import type { QualityTier } from "@/hooks/useMediaPreferences";

/**
 * Lightweight continent mask using lat/lon bounding regions so the Fibonacci
 * sphere points cluster into recognizable continental landmasses.
 */
function isLandCoordinate(latDeg: number, lonDeg: number): boolean {
  const inBox = (laMin: number, laMax: number, loMin: number, loMax: number) =>
    latDeg >= laMin && latDeg <= laMax && lonDeg >= loMin && lonDeg <= loMax;

  if (inBox(15, 70, -165, -55) && !(latDeg < 30 && lonDeg < -115) && !(latDeg > 55 && lonDeg > -75)) return true;
  if (inBox(-54, 12, -80, -35) && (lonDeg > -78 + (latDeg < -15 ? (-15 - latDeg) * 0.25 : 0))) return true;
  if (inBox(36, 70, -10, 40)) return true;
  if (inBox(-34, 36, -17, 50) && !(latDeg < 5 && lonDeg < 8)) return true;
  if (inBox(8, 74, 40, 145) && !(latDeg < 22 && lonDeg > 90 && lonDeg < 100)) return true;
  if (inBox(-8, 18, 98, 128)) return true;
  if (inBox(-40, -12, 114, 154)) return true;
  if (inBox(60, 82, -52, -18)) return true;
  return false;
}

export function ParticleGlobe({
  pointer,
  quality,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  quality: QualityTier;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || quality === "mobile-low") return;

    const isMobileTier = quality === "mobile-high";
    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;
    let isInViewport = true;
    let isTabVisible = !document.hidden;

    const disposables: {
      geometries: THREE.BufferGeometry[];
      materials: THREE.Material[];
    } = { geometries: [], materials: [] };

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobileTier,
        powerPreference: isMobileTier ? "low-power" : "high-performance",
      });
    } catch {
      const id = window.setTimeout(() => setContextLost(true), 0);
      return () => window.clearTimeout(id);
    }

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const maxDpr = isMobileTier ? 1.25 : 1.5;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
    camera.position.set(0, 0, 5.2);

    const resize = () => {
      if (!renderer || !container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();

    const group = new THREE.Group();
    group.rotation.set(0.18, -0.7, -0.1);
    scene.add(group);

    // Core atmospheric sphere (reduced segments on mobile)
    const segs = isMobileTier ? 20 : 36;
    const coreGeo = new THREE.SphereGeometry(1.98, segs, segs);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x04122b,
      transparent: true,
      opacity: 0.78,
    });
    group.add(new THREE.Mesh(coreGeo, coreMat));
    disposables.geometries.push(coreGeo);
    disposables.materials.push(coreMat);

    // Wireframe lat/lon sphere
    const wireGeo = new THREE.SphereGeometry(
      2.02,
      isMobileTier ? 14 : 22,
      isMobileTier ? 10 : 16
    );
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x0066ff,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    group.add(new THREE.Mesh(wireGeo, wireMat));
    disposables.geometries.push(wireGeo);
    disposables.materials.push(wireMat);

    // Build Fibonacci particle buffers (reduced count on mobile)
    const total = isMobileTier ? 1400 : 3800;
    const land: number[] = [];
    const ocean: number[] = [];
    const radius = 2.05;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;

    for (let i = 0; i < total; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / total);
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);
      const latDeg = 90 - (phi * 180) / Math.PI;
      const lonDeg = ((theta % (2 * Math.PI)) * 180) / Math.PI - 180;

      if (isLandCoordinate(latDeg, lonDeg)) {
        land.push(x, y, z);
      } else if (i % 3 === 0) {
        ocean.push(x, y, z);
      }
    }

    const landGeo = new THREE.BufferGeometry();
    landGeo.setAttribute("position", new THREE.Float32BufferAttribute(land, 3));
    const landMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: isMobileTier ? 0.048 : 0.036,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.95,
    });
    group.add(new THREE.Points(landGeo, landMat));
    disposables.geometries.push(landGeo);
    disposables.materials.push(landMat);

    const oceanGeo = new THREE.BufferGeometry();
    oceanGeo.setAttribute("position", new THREE.Float32BufferAttribute(ocean, 3));
    const oceanMat = new THREE.PointsMaterial({
      color: 0x1d4ed8,
      size: 0.024,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.45,
    });
    group.add(new THREE.Points(oceanGeo, oceanMat));
    disposables.geometries.push(oceanGeo);
    disposables.materials.push(oceanMat);

    let lastTime = performance.now();
    const renderFrame = (now: number) => {
      if (!renderer || !isInViewport || !isTabVisible) {
        frameId = 0;
        return;
      }
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      group.rotation.y += delta * 0.16;
      group.rotation.x = THREE.MathUtils.lerp(
        group.rotation.x,
        0.18 + pointer.current.y * 0.12,
        0.04
      );
      group.rotation.z = THREE.MathUtils.lerp(
        group.rotation.z,
        -0.12 + pointer.current.x * 0.08,
        0.04
      );

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (!frameId && isInViewport && isTabVisible) {
        lastTime = performance.now();
        frameId = window.requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isInViewport = entries.some((e) => e.isIntersecting);
        if (isInViewport) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onVisChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener("visibilitychange", onVisChange);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      stopLoop();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
      startLoop();
    };
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);

      for (const g of disposables.geometries) g.dispose();
      for (const m of disposables.materials) m.dispose();
      if (renderer) {
        renderer.dispose();
      }
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [pointer, quality]);

  if (quality === "mobile-low" || contextLost) {
    return <StaticGlobeFallback />;
  }

  return (
    <div ref={containerRef} className="relative h-full w-full select-none" aria-hidden="true">
      <div className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(0,170,255,0.28)_0%,rgba(0,102,255,0.12)_52%,transparent_74%)]" />
    </div>
  );
}
