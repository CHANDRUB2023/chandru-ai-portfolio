"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (pathname !== "/") return;
      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.sectionId);
        if (!el) return { id: item.sectionId, top: Infinity };
        return { id: item.sectionId, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < Infinity) {
        setActiveSection(offsets[0].id);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isNavActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (pathname.startsWith("/projects")) {
      return item.sectionId === "projects";
    }
    return activeSection === item.sectionId;
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/92 dark:bg-[#03060D]/88 md:backdrop-blur-xl border-b border-slate-200/70 dark:border-blue-500/15 shadow-lg shadow-blue-950/10"
          : "bg-transparent"
      )}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Logo */}
        <Link
          href="/"
          className="font-heading text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md px-1"
        >
          <span>CB</span>
          <span className="text-[#00D4FF] group-hover:text-[#0066FF] transition-colors">.</span>
        </Link>

        {/* Center Links */}
        <ul className="hidden md:flex items-center gap-0.5 lg:gap-1.5">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item);
            return (
              <li key={item.sectionId}>
                <Link
                  href={item.href}
                  className={cn(
                    "whitespace-nowrap px-2.5 py-1.5 lg:px-4 rounded-full text-xs lg:text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                    active
                      ? "bg-blue-600/15 dark:bg-[#0B1B3B]/90 text-blue-700 dark:text-white border border-blue-500/45 shadow-[0_0_16px_rgba(0,102,255,0.3)]"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/5 border border-transparent"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-700/80 bg-white/80 dark:bg-[#0B1220]/80 px-2.5 py-1.5 text-slate-700 dark:text-slate-300 hover:border-blue-500/60 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <Sun
              className={cn(
                "h-3.5 w-3.5 transition-colors",
                theme === "light" ? "text-amber-500" : "text-slate-500"
              )}
            />
            <span className="h-3 w-px bg-slate-300 dark:bg-slate-700" />
            <Moon
              className={cn(
                "h-3.5 w-3.5 transition-colors",
                theme === "dark" ? "text-[#00D4FF]" : "text-slate-400"
              )}
            />
          </button>

          <a
            href={PERSONAL_INFO.resumePath}
            download="Chandru_B_Professional_Resume.pdf"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-blue-500/55 bg-blue-600/10 dark:bg-[#09152E]/85 px-3 py-1.5 lg:px-4 text-xs lg:text-sm font-medium text-blue-700 dark:text-white shadow-[0_0_18px_rgba(0,102,255,0.28)] hover:bg-blue-600 hover:text-white hover:border-blue-400 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <Download className="h-3.5 w-3.5 shrink-0" />
            <span>Download Resume</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 p-2 text-slate-700 dark:text-slate-200"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 p-2 text-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-slate-200 dark:border-slate-800 bg-white/98 dark:bg-[#050A14]/98 px-4 pb-5 pt-2">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item);
              return (
                <li key={item.sectionId}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-blue-600/15 text-blue-600 dark:text-white border border-blue-500/40"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800">
            <a
              href={PERSONAL_INFO.resumePath}
              download="Chandru_B_Professional_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
