# Chandru B — Cinematic AI & Full-Stack Developer Portfolio

A production-ready personal portfolio built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, and **Framer Motion**.

## Key Features
- **3D Interactive Hero**: Three.js particle globe with landmass distribution, mouse parallax, transparent rim-lit portrait cutout, dual-layer orbital light rings, and 6 floating glassmorphism capability cards.
- **Featured Projects & 14-Project Directory**: Filterable directory (`/projects`) with search, category, status, and technology filters, plus dedicated case study routes (`/projects/[slug]`) with system architecture diagrams.
- **Verified Content & Honest Statuses**: Distinguishes completed projects, verified GitHub/Vercel deployments, internship modules, active builds, prototypes, and proposed concepts.
- **Dark & Light Theme**: Default cinematic dark mode (`#03060D`) with persistent light theme toggle.
- **SEO & Accessibility**: Dynamic metadata, JSON-LD Person schema, `sitemap.xml`, `robots.txt`, keyboard navigation, and `prefers-reduced-motion` support.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build & Verify

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Replacing Personal Assets
- **Portrait**: Replace `public/images/chandru-portrait.png` (and `.webp`) with any updated transparent cutout.
- **Resume PDF**: Replace `public/resume/Chandru_B_Resume.pdf` with your latest official resume PDF (keeping the filename or updating `PERSONAL_INFO.resumePath` in `src/data/portfolio.ts`).
- **Certificates**: Update `CERTIFICATIONS` in `src/data/portfolio.ts` with `assetAvailable: true` and `assetPath` once scans are placed in `public/certificates/`.
- **Internship Details**: Update `EXPERIENCE` in `src/data/portfolio.ts` if official designation or exact dates change.
