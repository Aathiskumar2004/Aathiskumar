"use client";

import { useEffect, useRef } from "react";
import {
  Brain,
  Users,
  Lightbulb,
  Clock,
  HeartHandshake,
  Compass,
} from "lucide-react";
import { softSkillsData } from "@/data/portfolioData";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { enhanceSection } from "@/lib/animations";

export default function SoftSkills() {
  const containerRef = useRef(null);

  const iconMap = {
    "Problem Solving": Brain,
    "Teamwork": Users,
    "Creativity": Lightbulb,
    "Time Management": Clock,
    "Customer Service": HeartHandshake,
    "Adaptability": Compass,
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".gsap-soft-card", {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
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
    <section id="soft-skills" ref={containerRef} className="py-20 lg:py-28 relative border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="gsap-section-header mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-300 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-300"></span>
            <span>Collaboration & Mindset</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
            Soft Skills
          </h2>
          <p className="text-slate-400 text-base max-w-xl font-normal">
            Professional qualities supporting collaborative problem-solving, rapid adaptation, and seamless team alignment.
          </p>
        </div>

        {/* Soft Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {softSkillsData.map((item) => {
            const Icon = iconMap[item.name] || Brain;

            return (
              <div
                key={item.name}
                className="gsap-soft-card gsap-tilt rounded-2xl bg-slate-900/50 border border-slate-800/90 p-6 hover:border-slate-700/80 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700/70 flex items-center justify-center text-sky-300 mb-4 group-hover:border-sky-400/40 group-hover:bg-slate-800 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2 group-hover:text-sky-200 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
