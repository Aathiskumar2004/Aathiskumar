"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award } from "lucide-react";
import {
  experienceData,
  educationData,
  certificationData,
} from "@/data/portfolioData";

export default function Journey() {
  return (
    <section
      id="journey"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      {/* Header */}
      <motion.div
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
        className="mb-12 sm:mb-16 pb-6 border-b border-[#111111]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
      >
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#e63926]">
            04 / Experience &amp; Credentials
          </span>
          <h2 className="mt-2 font-display font-extrabold uppercase tracking-tight leading-[0.9] text-4xl sm:text-6xl lg:text-7xl text-[#111111]">
            JOURNEY
          </h2>
        </div>
        <p className="font-serif italic text-lg sm:text-xl text-[#57534e]">
          Professional roles, academic foundation &amp; full-stack training.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left: Work Experience Timeline */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#111111]">
            <Briefcase className="w-4 h-4 text-[#e63926]" />
            <span>Work Experience</span>
          </div>

          <div className="relative pl-6 border-l-2 border-[#111111]/15 space-y-8">
            {experienceData.map((exp, idx) => (
              <motion.article
                key={idx}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative rounded-3xl bg-[#faf8f5] border border-[#111111]/15 p-6 sm:p-7 shadow-sm"
              >
                {/* Timeline Dot */}
                <span className="absolute -left-[31px] top-7 w-3.5 h-3.5 rounded-full bg-[#e63926] ring-4 ring-[#f2efe9]" />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#111111] text-[#faf8f5] font-mono text-[11px] uppercase tracking-wider">
                    {exp.period}
                  </span>
                  <span className="font-mono text-xs text-[#78716c]">
                    {exp.location}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111111] uppercase tracking-tight">
                  {exp.role}
                </h3>
                <p className="font-serif italic text-base text-[#e63926] mt-0.5">
                  {exp.company}
                </p>

                <p className="mt-3 text-sm sm:text-base text-[#57534e] leading-relaxed">
                  {exp.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-sm text-[#111111]/85 list-disc list-inside">
                  {exp.responsibilities.map((item, rIdx) => (
                    <li key={rIdx}>{item}</li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-[#f2efe9] border border-[#111111]/10 font-mono text-[11px] text-[#111111]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Right: Education & Certification */}
        <div className="lg:col-span-5 space-y-6">
          {/* Education Card */}
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl bg-[#111111] text-[#faf8f5] p-6 sm:p-7 shadow-md space-y-4"
          >
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#e63926]">
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </div>

            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-tight">
                {educationData.degree}
              </h3>
              <p className="font-serif italic text-base text-[#faf8f5]/80 mt-1">
                {educationData.institution}
              </p>
            </div>

            <p className="text-sm text-[#faf8f5]/75 leading-relaxed">
              {educationData.description}
            </p>

            <ul className="pt-3 border-t border-white/10 space-y-2 text-xs sm:text-sm text-[#faf8f5]/85">
              {educationData.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#e63926] font-bold">→</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Certification Card */}
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="rounded-3xl bg-[#faf8f5] border border-[#111111]/15 p-6 sm:p-7 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#e63926]">
              <Award className="w-4 h-4" />
              <span>Certification</span>
            </div>

            <div>
              <h3 className="font-display font-bold text-xl uppercase tracking-tight text-[#111111]">
                {certificationData.title}
              </h3>
              <p className="font-serif italic text-sm sm:text-base text-[#57534e] mt-1">
                {certificationData.issuer}
              </p>
            </div>

            <p className="text-sm text-[#57534e] leading-relaxed">
              {certificationData.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {certificationData.skillsAcquired.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-full bg-[#f2efe9] border border-[#111111]/15 font-mono text-[11px] text-[#111111]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
