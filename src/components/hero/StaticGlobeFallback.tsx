import React from "react";

/**
 * Ultra-lightweight SVG/CSS holographic particle globe rendered immediately
 * at 0ms and used as the fallback for unsupported WebGL or low-power mobile devices.
 */
export function StaticGlobeFallback() {
  const rings = [42, 68, 94, 118];
  const dots: Array<{ cx: number; cy: number; r: number; o: number }> = [];

  for (let row = -5; row <= 5; row++) {
    const lat = (row / 6) * (Math.PI / 2);
    const radiusAtLat = Math.cos(lat) * 124;
    const y = 150 + Math.sin(lat) * 124;
    const count = Math.max(4, Math.round(Math.cos(lat) * 18));
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI - Math.PI / 2;
      const x = 150 + Math.sin(angle) * radiusAtLat;
      const depth = Math.cos(angle);
      if (depth > 0.05) {
        dots.push({
          cx: Number(x.toFixed(1)),
          cy: Number(y.toFixed(1)),
          r: depth > 0.65 ? 2.1 : 1.4,
          o: Number((0.28 + depth * 0.65).toFixed(2)),
        });
      }
    }
  }

  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full flex items-center justify-center select-none"
    >
      <div className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(0,170,255,0.28)_0%,rgba(0,102,255,0.12)_54%,transparent_76%)]" />
      <svg viewBox="0 0 300 300" className="h-full w-full">
        <defs>
          <radialGradient id="staticGlobeCore" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#0B2E66" stopOpacity="0.85" />
            <stop offset="65%" stopColor="#05132E" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#020814" stopOpacity="0.95" />
          </radialGradient>
        </defs>
        <circle
          cx="150"
          cy="150"
          r="126"
          fill="url(#staticGlobeCore)"
          stroke="#0088FF"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        {rings.map((rx) => (
          <ellipse
            key={rx}
            cx="150"
            cy="150"
            rx={rx}
            ry="126"
            fill="none"
            stroke="#0066FF"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
        ))}
        <ellipse
          cx="150"
          cy="150"
          rx="126"
          ry="44"
          fill="none"
          stroke="#00D4FF"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        {dots.map((d, idx) => (
          <circle
            key={idx}
            cx={d.cx}
            cy={d.cy}
            r={d.r}
            fill="#38BDF8"
            fillOpacity={d.o}
          />
        ))}
      </svg>
    </div>
  );
}
