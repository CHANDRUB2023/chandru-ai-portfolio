"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("Internship / Technical Opportunity");
  const [message, setMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API blocked
    }
  };

  const handleComposeMailto = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSubject = encodeURIComponent(
      subject.trim() || "Portfolio Inquiry — Chandru B"
    );
    const bodyText = `${senderName ? `From: ${senderName.trim()}\n\n` : ""}${message.trim()}`;
    const cleanBody = encodeURIComponent(bodyText);
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${cleanSubject}&body=${cleanBody}`;
  };

  return (
    <section id="contact" className="relative py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Contact Cards */}
          <div className="lg:col-span-5">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#00D4FF]">
              / Get In Touch
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Let&rsquo;s Build Together
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
              Open to internship and entry-level roles across AI/ML, Software Development, Full-Stack Engineering, Cybersecurity, and Data Analytics.
            </p>

            <div className="mt-6 space-y-3.5">
              {/* Email with Copy */}
              <div className="glass-panel flex items-center justify-between gap-3 rounded-xl p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-[#00D4FF]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500 dark:text-slate-400">Email</div>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="block truncate text-sm font-semibold text-slate-900 dark:text-white hover:text-[#00D4FF]"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="glass-panel flex items-center gap-3 rounded-xl p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-[#00D4FF]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Location</div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {PERSONAL_INFO.location}
                  </div>
                </div>
              </div>

              {/* Links Row */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel flex items-center justify-between rounded-xl p-4 text-sm font-semibold text-slate-900 dark:text-white hover:border-blue-500/60 transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-4 w-4 text-[#00D4FF]" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel flex items-center justify-between rounded-xl p-4 text-sm font-semibold text-slate-900 dark:text-white hover:border-blue-500/60 transition-colors"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-4 w-4 text-[#00D4FF]" />
                </a>
              </div>

              <div className="space-y-2.5 pt-1">
                <a
                  href={PERSONAL_INFO.resumePath}
                  download="Chandru_B_Professional_Resume.pdf"
                  aria-label="Download Professional Resume PDF with profile photograph"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#2563EB] px-4 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(0,102,255,0.35)] hover:shadow-[0_0_28px_rgba(0,212,255,0.45)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={PERSONAL_INFO.atsResumePath}
                    download="Chandru_B_ATS_Resume.pdf"
                    aria-label="Download ATS-Friendly Resume PDF without photograph"
                    className="glass-panel flex items-center justify-center gap-2 rounded-xl border border-blue-500/40 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 dark:text-white hover:border-blue-500/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <FileText className="h-4 w-4 text-[#00D4FF]" />
                    <span>Download ATS Resume</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View Professional Resume PDF in a new browser tab"
                    className="glass-panel flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 dark:text-white hover:border-blue-500/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Eye className="h-4 w-4 text-[#00D4FF]" />
                    <span>View Resume</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Direct Email Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleComposeMailto}
              className="glass-panel rounded-2xl p-6 sm:p-8"
            >
              <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                Compose Direct Email
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Draft your message below — clicking send opens your default email client pre-addressed to {PERSONAL_INFO.email}.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    maxLength={80}
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter / Hiring Manager"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-[#03060D]/80 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    maxLength={120}
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-[#03060D]/80 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  maxLength={1500}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, internship timelines, or project questions..."
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-[#03060D]/80 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Direct `mailto:` handoff — no third-party form tracking.
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(0,102,255,0.35)] hover:shadow-[0_0_28px_rgba(0,212,255,0.45)] transition-all"
                >
                  <Send className="h-4 w-4" />
                  <span>Open Email Client</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
