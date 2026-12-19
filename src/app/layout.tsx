import type { Metadata } from "next";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/space-grotesk/latin-600.css";
import "@fontsource/space-grotesk/latin-700.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-600.css";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { PERSONAL_INFO } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Chandru B | AI/ML Developer, Software Developer & Data Analyst",
  description:
    "Portfolio of Chandru B — M.Sc. Artificial Intelligence student building ML security systems, geospatial analytics dashboards, full-stack web apps, and intelligent solutions.",
  keywords: [
    "Chandru B",
    "AI ML Developer",
    "Software Developer",
    "Data Analyst",
    "Coimbatore",
    "Next.js Portfolio",
    "Cybersecurity AI",
    "DIGIPIN",
  ],
  openGraph: {
    title: "Chandru B | AI/ML & Full-Stack Developer Portfolio",
    description:
      "AI/ML Developer, Software Developer & Data Analyst based in Coimbatore, India. Explore verified projects, interactive 3D architecture, and case studies.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chandru B | AI/ML & Full-Stack Developer Portfolio",
    description:
      "Building intelligent systems, scalable applications, and data-driven solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSONAL_INFO.name,
    email: PERSONAL_INFO.email,
    jobTitle: "AI/ML Developer | Software Developer | Data Analyst",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    sameAs: [PERSONAL_INFO.github, PERSONAL_INFO.linkedin],
  };

  return (
    <html
      lang="en"
      className="dark"
      suppressHydrationWarning
    >
      <body className="min-h-dvh antialiased selection:bg-blue-600/30 selection:text-cyan-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
