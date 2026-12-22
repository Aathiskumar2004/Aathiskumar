"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Menu, X } from "lucide-react";
import { personalInfo, navLinks } from "@/data/portfolioData";
import { scrollToSection } from "@/lib/scroll";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const clickLockUntil = useRef(0);

  useEffect(() => {
    const ids = navLinks.map((l) =>
      l.href === "/" ? "home" : l.href.replace("/", "")
    );

    const updateActiveFromViewport = () => {
      if (Date.now() < clickLockUntil.current) return;

      const scrollTop =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      const scrollHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      );

      if (window.innerHeight + scrollTop >= scrollHeight - 40) {
        setActiveSection("contact");
        return;
      }

      const ordered = ids
        .map((id) => {
          const el = document.getElementById(id);
          return el ? { id, top: el.getBoundingClientRect().top } : null;
        })
        .filter(Boolean)
        .sort((a, b) => a.top - b.top);

      let current = "home";
      for (const item of ordered) {
        if (item.top <= 180) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", updateActiveFromViewport, { passive: true });
    document.body.addEventListener("scroll", updateActiveFromViewport, { passive: true });

    // IntersectionObserver backup so section changes always trigger even without window scroll events
    const observer = new IntersectionObserver(
      () => updateActiveFromViewport(),
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.1, 0.5] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    updateActiveFromViewport();

    return () => {
      window.removeEventListener("scroll", updateActiveFromViewport);
      document.body.removeEventListener("scroll", updateActiveFromViewport);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setActiveSection(id);
    clickLockUntil.current = Date.now() + 700;
    scrollToSection(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 py-4 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left Brand Badge */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, "home")}
          className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#faf8f5]/90 backdrop-blur-md border border-[#111111]/15 shadow-sm hover:border-[#e63926] transition-colors"
        >
          <span className="w-2 h-2 rounded-full bg-[#e63926]" />
          <span className="font-mono text-xs sm:text-sm font-semibold tracking-tight text-[#111111]">
            {personalInfo.brandName}
          </span>
        </a>

        {/* Center Floating Black Pill Navbar (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#111111] text-[#faf8f5] shadow-lg border border-black/20"
        >
          {navLinks.map((link) => {
            const id = link.href === "/" ? "home" : link.href.replace("/", "");
            const isActive = activeSection === id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, id)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors ${
                  isActive
                    ? "text-[#111111]"
                    : "text-[#faf8f5]/80 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill-active"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#faf8f5] -z-0"
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Menu Toggle */}
        <div className="pointer-events-auto flex items-center gap-2">
          <a
            href={personalInfo.resumeUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111111] text-[#faf8f5] text-xs font-mono font-medium hover:bg-[#e63926] transition-colors shadow-md"
          >
            <span>Download CV</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#111111] text-[#faf8f5] shadow-md"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden mt-3 mx-auto max-w-sm rounded-2xl bg-[#111111] text-[#faf8f5] p-3 shadow-xl border border-white/10"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const id = link.href === "/" ? "home" : link.href.replace("/", "");
                const isActive = activeSection === id;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      handleNavClick(e, id);
                      setMobileOpen(false);
                    }}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#e63926] text-white"
                        : "text-[#faf8f5]/85 hover:bg-white/10"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
