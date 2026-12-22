"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, ArrowUpRight, Download } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      <motion.div
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.55 }}
        className="rounded-[2rem] bg-[#111111] text-[#faf8f5] p-8 sm:p-12 lg:p-16 shadow-xl overflow-hidden relative"
      >
        {/* Subtle Red Corner Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#e63926]/25 blur-3xl"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-5">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#e63926]">
              <span className="w-6 h-[1.5px] bg-[#e63926]" />
              <span>05 / Get In Touch</span>
            </span>

            <h2 className="font-display font-extrabold uppercase tracking-tight leading-[0.92] text-4xl sm:text-6xl lg:text-7xl">
              LET&apos;S BUILD <br />
              <span className="text-[#e63926]">SOMETHING RELIABLE.</span>
            </h2>

            <p className="font-serif italic text-lg sm:text-2xl text-[#faf8f5]/80 max-w-2xl">
              Open to Full Stack Developer roles, ERP &amp; web application
              projects, and engineering collaborations.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3">
            {/* Primary Email CTA */}
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-[#e63926] hover:bg-[#cf2e1d] text-[#faf8f5] font-medium transition-colors"
            >
              <span className="inline-flex items-center gap-2.5 text-sm truncate">
                <Mail className="w-4 h-4 shrink-0" />
                <span className="truncate">{personalInfo.email}</span>
              </span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>

            {/* Copy Email & Resume Row */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-xs font-mono text-[#faf8f5] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={personalInfo.resumeUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-xs font-mono text-[#faf8f5] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-4 py-3 rounded-2xl border border-white/15 hover:border-white/40 text-xs font-mono text-[#faf8f5]/85 transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-4 py-3 rounded-2xl border border-white/15 hover:border-white/40 text-xs font-mono text-[#faf8f5]/85 transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
