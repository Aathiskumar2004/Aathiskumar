"use client";

import { useEffect, useRef } from "react";
import { Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { experienceData } from "@/data/portfolioData";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { enhanceSection } from "@/lib/animations";

export default function Experience() {
  const containerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".gsap-exp-item", {
        x: -30,
        opacity: 0,
        stagger: 0.2,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, containerRef);

    const fx = enhanceSection(containerRef.current);
    return () => {
      fx();
      ctx.revert();
    };
  }, []);

  return (
    <section id="experience" ref={containerRef} className="py-20 lg:py-28 relative border-t border-slate-800/80 bg-slate-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="gsap-section-header mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-300 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-300"></span>
            <span>Career Path</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
            Experience
          </h2>
          <p className="text-slate-400 text-base max-w-xl font-normal">
            Hands-on software engineering delivering production ERP features, REST APIs, and client-tailored web modules.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="gsap-timeline relative border-l border-slate-800/90 ml-3 sm:ml-6 space-y-12">
          {/* Line that draws itself as you scroll */}
          <div
            aria-hidden="true"
            className="gsap-timeline-line pointer-events-none absolute -left-px top-0 bottom-0 w-px origin-top bg-gradient-to-b from-sky-300 via-violet-300 to-transparent shadow-[0_0_8px_rgba(125,211,252,0.5)]"
          />
          {experienceData.map((exp) => (
            <div
              key={exp.role}
              className="gsap-exp-item relative pl-6 sm:pl-10"
            >
              {/* Timeline Indicator Dot */}
              <div className="gsap-timeline-dot absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-sky-300 flex items-center justify-center shadow-[0_0_8px_rgba(125,211,252,0.5)]">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-300"></span>
              </div>

              {/* Card Container */}
              <div data-tilt="2.5" className="gsap-tilt rounded-2xl bg-slate-900/60 border border-slate-800/90 p-6 sm:p-8 hover:border-slate-700/80 transition-all shadow-lg shadow-black/20">
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-medium text-sky-300 mt-0.5">
                      {exp.company}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-950 border border-slate-800">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {exp.period}
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-400">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Summary Description */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                  {exp.description}
                </p>

                {/* Key Responsibilities */}
                {exp.responsibilities && exp.responsibilities.length > 0 && (
                  <div className="mb-6">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                      Key Responsibilities & Contributions
                    </div>
                    <ul className="gsap-list-group space-y-2.5">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-sky-300/80 shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Technologies Used */}
                <div className="gsap-chip-group flex flex-wrap items-center gap-2 pt-4 border-t border-slate-800/80">
                  <span className="text-xs font-mono text-slate-400 mr-2">Technologies:</span>
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded text-xs font-mono bg-slate-950 text-slate-300 border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
