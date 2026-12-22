"use client";

import { useEffect, useRef } from "react";
import { GraduationCap, CheckCircle2 } from "lucide-react";
import { educationData } from "@/data/portfolioData";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { enhanceSection } from "@/lib/animations";

export default function Education() {
  const cardRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        y: 35,
        opacity: 0,
        duration: 0.65,
        ease: "power2.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    });

    const fx = enhanceSection(cardRef.current ? cardRef.current.closest("section") : null);
    return () => {
      fx();
      ctx.revert();
    };
  }, []);

  return (
    <section id="education" className="py-16 lg:py-20 relative border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="gsap-section-header mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-300 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-300"></span>
            <span>Academic Foundation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
            Education
          </h2>
        </div>

        {/* Education Card */}
        <div
          ref={cardRef}
          data-tilt="2.5"
          className="gsap-tilt rounded-2xl bg-slate-900/60 border border-slate-800/90 p-6 sm:p-8 hover:border-slate-700/80 transition-all shadow-lg shadow-black/20"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-sky-950/60 border border-sky-800/50 flex items-center justify-center text-sky-300 shrink-0 mt-1">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {educationData.degree}
                </h3>
                <div className="text-base font-medium text-sky-300 mt-1">
                  {educationData.institution}
                </div>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-slate-950 border border-slate-800 text-slate-300 self-start">
              Computer Science
            </span>
          </div>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
            {educationData.description}
          </p>

          <div className="gsap-list-group grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-800/80">
            {educationData.highlights.map((highlight, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-400">
                <CheckCircle2 className="w-4 h-4 text-sky-300/80 shrink-0" />
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
