"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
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
            <span> {personalInfo.shortRole}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#e63926]" />
              {personalInfo.location}
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#111111]/20 bg-[#faf8f5] text-[#111111]">
              <span className="relative flex h-2 w-2">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              {personalInfo.availability}
            </span>
          </div>
        </motion.div>

        {/* Main Hero Grid: Oversized Title + Interactive Terminal Card */}
       <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Oversized Display Name */}
          <div className="lg:col-span-7 min-w-0 space-y-3 [container-type:inline-size]">
            <motion.h1
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-extrabold uppercase tracking-tight leading-[0.95] text-[15.5cqw] text-[#111111] whitespace-nowrap"
            >
              AATHIS
            </motion.h1>

            <motion.div
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: "inset(0 0% 0 0)" }}
              transition={{
                duration: 4.10,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full bg-[#e63926] px-[3cqw] py-[2cqw] shadow-sm"
            >
              <span className="block font-display font-extrabold uppercase tracking-tight leading-[1] text-[10.5cqw] text-[#111111] whitespace-nowrap text-center">
                KUMAR G.
              </span>
            </motion.div>
          </div>

          {/* Right: Interactive Terminal / Code Card */}
          <div className="lg:col-span-5 min-w-0">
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
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#111111] text-[#faf8f5] font-medium text-sm hover:bg-[#e63926] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg shadow-md"
            >
              <span>Selected Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#111111]/25 bg-[#faf8f5] text-[#111111] font-medium text-sm hover:border-[#111111] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
