"use client";

import { motion } from "framer-motion";
import { aboutData, softSkillsData } from "@/data/portfolioData";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Label & Metadata */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-4 space-y-6"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#e63926]">
            <span className="w-6 h-[1.5px] bg-[#e63926]" />
            <span>01 / {aboutData.heading}</span>
          </div>

          <h2 className="font-serif italic text-[34px] sm:text-[40px] lg:text-[42px] text-[#111111] leading-[1.15]">
              Building software<br />
              that solves<br />
              <span className="whitespace-nowrap">real-world problems.</span>
            </h2>

          {/* Info Panel */}
          <div className="rounded-2xl border border-[#111111]/15 bg-[#faf8f5] p-5 space-y-3.5 shadow-sm">
            {aboutData.infoPanel.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-0.5 pb-3 border-b border-[#111111]/10 last:border-b-0 last:pb-0"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#78716c]">
                  {item.label}
                </span>
                <span className="text-sm font-medium text-[#111111]">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Editorial Bio & Soft Skills */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-8 space-y-6"
        >
          <p className="font-serif text-2xl sm:text-3xl leading-snug text-[#111111]">
            {aboutData.paragraphs[0]}
          </p>

          <div className="space-y-4 text-base sm:text-lg text-[#57534e] leading-relaxed">
            {aboutData.paragraphs.slice(1).map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Core Engineering Traits (Soft Skills) */}
          <div className="pt-6 border-t border-[#111111]/15">
            <p className="font-mono text-xs uppercase tracking-widest text-[#78716c] mb-4">
              How I Work
            </p>
            <div className="flex flex-wrap gap-2.5">
              {softSkillsData.map((trait) => (
                <div
                  key={trait.name}
                  title={trait.description}
                  className="group px-4 py-2 rounded-full border border-[#111111]/15 bg-[#faf8f5] hover:bg-[#111111] hover:text-[#faf8f5] transition-colors cursor-default"
                >
                  <span className="text-xs sm:text-sm font-medium">
                    {trait.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
