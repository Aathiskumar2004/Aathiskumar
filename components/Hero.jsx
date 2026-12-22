"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import HeroTerminal from "@/components/HeroTerminal";
import { scrollToSection } from "@/lib/scroll";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex flex-col justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-10 overflow-hidden bg-paper-grid"
    >
      <div className="max-w-7xl mx-auto w-full relative z-20">
        {/* Top Metadata Row */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#111111]/15 font-mono text-xs uppercase tracking-widest text-[#57534e]"
        >
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-[#e63926]" />
            <span>N° 01 — {personalInfo.shortRole}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#e63926]" />
              {personalInfo.location}
            </span>
            <span className="px-2.5 py-0.5 rounded-full border border-[#111111]/20 bg-[#faf8f5] text-[#111111]">
              {personalInfo.availability}
            </span>
          </div>
        </motion.div>

        {/* Main Hero Grid: Oversized Title + Interactive Terminal Card */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Oversized Display Name */}
          <div className="lg:col-span-7 space-y-2">
            <motion.h1
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-extrabold uppercase tracking-tight leading-[0.88] text-[clamp(3.3rem,10vw,7.5rem)] text-[#111111]"
            >
              AATHIS
            </motion.h1>

            <motion.div
              initial={false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="w-fit max-w-full bg-[#e63926] px-4 sm:px-7 py-2 sm:py-3 shadow-sm"
            >
              <span className="block font-display font-extrabold uppercase tracking-tight leading-[0.9] text-[clamp(2.8rem,9vw,6.8rem)] text-[#111111]">
                KUMAR G.
              </span>
            </motion.div>
          </div>

          {/* Right: Interactive Terminal / Code Card */}
          <div className="lg:col-span-5">
            <HeroTerminal />
          </div>
        </div>

        {/* Bottom Editorial Serif Subtitle + CTAs */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.24 }}
          className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end"
        >
          <div className="lg:col-span-7">
            <p className="font-serif italic text-2xl sm:text-3xl lg:text-[2.15rem] leading-snug text-[#111111]">
              &ldquo;{personalInfo.subHeadline}&rdquo;
            </p>
            <p className="mt-3 text-sm sm:text-base text-[#57534e] max-w-xl leading-relaxed">
              {personalInfo.description}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-3">
            <a
              href="/work"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("work");
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#111111] text-[#faf8f5] font-medium text-sm hover:bg-[#e63926] transition-colors shadow-md"
            >
              <span>Selected Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#111111]/25 bg-[#faf8f5] text-[#111111] font-medium text-sm hover:border-[#111111] transition-colors"
            >
              <span>Get in touch</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
