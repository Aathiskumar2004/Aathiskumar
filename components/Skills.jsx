"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { skillsData, skillUsageMap } from "@/data/portfolioData";

const MOST_USED = ["React.js", "Node.js", "Laravel", "MySQL", "MongoDB"];

function SkillChip({ skill, variant = "light" }) {
  const [hovered, setHovered] = useState(false);
  const usage = skillUsageMap[skill];

  const baseStyles = {
    dark: "bg-white/10 text-[#faf8f5] border-white/15 hover:bg-[#e63926] hover:border-[#e63926]",
    red: "bg-black/15 text-[#faf8f5] border-white/20 hover:bg-[#111111] hover:border-[#111111]",
    light:
      "bg-[#f2efe9] text-[#111111] border-[#111111]/15 hover:bg-[#111111] hover:text-[#faf8f5]",
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <button
        type="button"
        className={`px-3 py-1.5 rounded-full border font-mono text-xs font-medium transition-colors cursor-default ${baseStyles[variant]}`}
      >
        {skill}
      </button>

      <AnimatePresence>
        {hovered && usage && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-full mb-2 z-30 whitespace-nowrap px-3 py-1.5 rounded-lg bg-[#e63926] text-[#faf8f5] text-[11px] font-mono shadow-lg border border-black/10"
          >
            <span>{usage}</span>
            <span className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-x-[5px] border-x-transparent border-t-[5px] border-t-[#e63926]" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Skills() {
  const frontend = skillsData.categories[0];
  const backend = skillsData.categories[1];
  const database = skillsData.categories[2];
  const tools = skillsData.categories[3];
  const competencies = skillsData.categories[4];

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      {/* Header with Outlined Stroke Display Title */}
      <motion.div
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12"
      >
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#e63926]">
            02 / Toolkit
          </span>
          <h2 className="mt-2 font-display font-extrabold uppercase tracking-tight leading-[0.9] text-5xl sm:text-7xl lg:text-8xl text-stroke-ink">
            TECH STACK
          </h2>
        </div>

        <p className="inline-flex items-center gap-2 font-mono text-xs text-[#57534e] bg-[#faf8f5] border border-[#111111]/15 px-3.5 py-2 rounded-full">
          <Sparkles className="w-3.5 h-3.5 text-[#e63926]" />
          <span>Hover a tool to see which project it was used in</span>
        </p>
      </motion.div>

      {/* Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
        {/* Tall Black Most Used Card */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45 }}
          className="md:col-span-4 md:row-span-2 rounded-3xl bg-[#111111] text-[#faf8f5] p-6 sm:p-7 flex flex-col justify-between shadow-md"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#e63926]">
              Core Focus
            </span>
            <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight">
              Most Used
            </h3>
            <p className="mt-2 text-sm text-[#faf8f5]/70 leading-relaxed">
              Primary technologies I rely on daily to build full-cycle ERP and
              web applications.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {MOST_USED.map((skill) => (
              <SkillChip key={skill} skill={skill} variant="dark" />
            ))}
          </div>
        </motion.div>

        {/* Frontend Card */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="md:col-span-4 rounded-3xl bg-[#faf8f5] border border-[#111111]/15 p-6 flex flex-col justify-between shadow-sm"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#78716c]">
              01 / UI Layer
            </span>
            <h3 className="mt-1 font-display font-bold text-xl uppercase tracking-tight text-[#111111]">
              {frontend.title}
            </h3>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {frontend.skills.map((skill) => (
              <SkillChip key={skill} skill={skill} variant="light" />
            ))}
          </div>
        </motion.div>

        {/* Backend Card */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="md:col-span-4 rounded-3xl bg-[#faf8f5] border border-[#111111]/15 p-6 flex flex-col justify-between shadow-sm"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#78716c]">
              02 / Server & APIs
            </span>
            <h3 className="mt-1 font-display font-bold text-xl uppercase tracking-tight text-[#111111]">
              {backend.title}
            </h3>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {backend.skills.map((skill) => (
              <SkillChip key={skill} skill={skill} variant="light" />
            ))}
          </div>
        </motion.div>

        {/* Databases Card */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="md:col-span-3 rounded-3xl bg-[#faf8f5] border border-[#111111]/15 p-6 flex flex-col justify-between shadow-sm"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#78716c]">
              03 / Storage
            </span>
            <h3 className="mt-1 font-display font-bold text-xl uppercase tracking-tight text-[#111111]">
              {database.title}
            </h3>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {database.skills.map((skill) => (
              <SkillChip key={skill} skill={skill} variant="light" />
            ))}
          </div>
        </motion.div>

        {/* Bright Red Tools & Cloud Card */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="md:col-span-5 rounded-3xl bg-[#e63926] text-[#faf8f5] p-6 flex flex-col justify-between shadow-md"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#faf8f5]/80">
              04 / Workflow & Cloud
            </span>
            <h3 className="mt-1 font-display font-bold text-xl uppercase tracking-tight">
              {tools.title}
            </h3>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {[...tools.skills, "AWS S3"].map((skill) => (
              <SkillChip key={skill} skill={skill} variant="red" />
            ))}
          </div>
        </motion.div>

        {/* Core Competencies Wide Bottom Card */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="md:col-span-12 rounded-3xl bg-[#faf8f5] border border-[#111111]/15 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#e63926]">
              05 / Architecture & Security
            </span>
            <h3 className="mt-1 font-display font-bold text-xl uppercase tracking-tight text-[#111111]">
              {competencies.title}
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {competencies.skills.map((skill) => (
              <SkillChip key={skill} skill={skill} variant="light" />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
