"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink, CheckCircle2 } from "lucide-react";
import { projectsData, personalInfo } from "@/data/portfolioData";

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projectsData[activeIndex];
  const paddedIndex = String(activeIndex + 1).padStart(2, "0");
  const paddedTotal = String(projectsData.length).padStart(2, "0");

  return (
    <section
      id="work"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      {/* Header */}
      <motion.div
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14 pb-6 border-b border-[#111111]/15"
      >
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#e63926]">
            03 / Portfolio
          </span>
          <h2 className="mt-2 font-display font-extrabold uppercase tracking-tight leading-[0.9] text-4xl sm:text-6xl lg:text-7xl text-[#111111]">
            SELECTED WORK
          </h2>
        </div>

        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm uppercase tracking-wider text-[#111111] hover:text-[#e63926] transition-colors"
        >
          <span>All projects on GitHub</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </motion.div>

      {/* Two-Column Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: macOS-Style Interactive Preview Window */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <div className="rounded-3xl border border-[#111111]/20 bg-[#111111] text-[#faf8f5] shadow-xl overflow-hidden">
            {/* Window Title Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#1a1917] border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#e63926]" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <span className="font-mono text-[11px] text-[#faf8f5]/70 truncate max-w-[220px] sm:max-w-xs">
                {paddedIndex} / {paddedTotal} — {activeProject.title}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/10 font-mono text-[10px] uppercase tracking-wider text-[#faf8f5]/90">
                {activeProject.status}
              </span>
            </div>

            {/* Animated Preview Body */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="p-6 sm:p-8 space-y-6"
              >
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#e63926]">
                    {activeProject.type}
                  </span>
                  <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#faf8f5]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#faf8f5]/75 leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                {/* Highlights */}
                <div className="space-y-2.5 pt-4 border-t border-white/10">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#faf8f5]/50">
                    Key Highlights
                  </p>
                  <ul className="space-y-2">
                    {activeProject.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#faf8f5]/85"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#e63926] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-white/10 border border-white/10 font-mono text-xs text-[#faf8f5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                {(activeProject.liveUrl || activeProject.githubUrl) && (
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e63926] text-[#faf8f5] text-xs font-mono font-medium hover:bg-[#cf2e1d] transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-[#faf8f5] text-xs font-mono font-medium hover:bg-white/20 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Numbered Project List */}
        <div className="lg:col-span-5 flex flex-col divide-y divide-[#111111]/15 border-y border-[#111111]/15">
          {projectsData.map((project, index) => {
            const isActive = index === activeIndex;
            const num = String(index + 1).padStart(2, "0");

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                className={`group text-left py-6 px-4 sm:px-5 transition-colors flex items-start justify-between gap-4 ${
                  isActive
                    ? "bg-[#faf8f5]"
                    : "hover:bg-[#faf8f5]/60"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#78716c]">
                    <span
                      className={`font-bold ${
                        isActive ? "text-[#e63926]" : "text-[#111111]"
                      }`}
                    >
                      {num}
                    </span>
                    <span>·</span>
                    <span>{project.type}</span>
                    <span>·</span>
                    <span>{project.technologies.slice(0, 2).join(", ")}</span>
                  </div>

                  <h3
                    className={`font-display font-bold uppercase tracking-tight text-xl sm:text-2xl transition-colors ${
                      isActive
                        ? "text-[#e63926]"
                        : "text-[#111111] group-hover:text-[#e63926]"
                    }`}
                  >
                    {project.title}
                  </h3>
                </div>

                <span
                  className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? "bg-[#e63926] text-[#faf8f5]"
                      : "border border-[#111111]/20 text-[#111111] group-hover:border-[#e63926]"
                  }`}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
