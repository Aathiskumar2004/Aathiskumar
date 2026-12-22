"use client";

import { useEffect, useRef } from "react";
import { Award, ShieldCheck } from "lucide-react";
import { certificationData } from "@/data/portfolioData";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { enhanceSection } from "@/lib/animations";

export default function Certification() {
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
    <section id="certification" className="py-16 lg:py-20 relative border-t border-slate-800/80 bg-slate-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="gsap-section-header mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-300 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-300"></span>
            <span>Accreditation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
            Certification
          </h2>
        </div>

        {/* Certification Card */}
        <div
          ref={cardRef}
          data-tilt="2.5"
          className="gsap-tilt rounded-2xl bg-slate-900/60 border border-slate-800/90 p-6 sm:p-8 hover:border-slate-700/80 transition-all shadow-lg shadow-black/20"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-sky-950/60 border border-sky-800/50 flex items-center justify-center text-sky-300 shrink-0 mt-1">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {certificationData.title}
                </h3>
                <div className="text-sm font-medium text-sky-300 mt-1">
                  {certificationData.issuer}
                </div>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-sky-950/60 border border-sky-800/50 text-sky-200 self-start">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Credential
            </span>
          </div>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
            {certificationData.description}
          </p>

          <div className="pt-4 border-t border-slate-800/80">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
              Competencies Covered
            </div>
            <div className="gsap-chip-group flex flex-wrap gap-2">
              {certificationData.skillsAcquired.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded text-xs font-mono bg-slate-950 text-slate-300 border border-slate-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
