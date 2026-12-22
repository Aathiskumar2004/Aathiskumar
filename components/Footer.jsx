"use client";

import { ArrowUp } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { scrollToSection } from "@/lib/scroll";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#111111]/15 py-8 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 font-mono text-xs text-[#57534e]">
          <span className="font-semibold text-[#111111]">
            {personalInfo.brandName}
          </span>
          <span>·</span>
          <span>
            © {year} {personalInfo.name}
          </span>
        </div>

        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#111111]/15 bg-[#faf8f5] hover:bg-[#111111] hover:text-[#faf8f5] font-mono text-xs text-[#111111] transition-colors"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
}
