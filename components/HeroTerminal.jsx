"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, Copy, Check } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";

const TABS = [
  {
    id: "profile",
    label: "profile.json",
    lines: [
      `{`,
      `  "name": "${personalInfo.name}",`,
      `  "role": "${personalInfo.role}",`,
      `  "location": "${personalInfo.location}",`,
      `  "degree": "${personalInfo.degree}",`,
      `  "status": "${personalInfo.availability}"`,
      `}`,
    ],
  },
  {
    id: "stack",
    label: "stack.ts",
    lines: [
      `export const coreStack = {`,
      `  frontend: ["React.js", "Next.js", "Tailwind"],`,
      `  backend: ["Node.js", "Express.js", "Laravel", "PHP"],`,
      `  database: ["MySQL", "MongoDB"],`,
      `  cloud: ["AWS S3", "Vercel", "Render"],`,
      `};`,
    ],
  },
  {
    id: "ship",
    label: "deploy.sh",
    lines: [
      `$ git status`,
      `On branch main — clean & ready`,
      `$ npm run build`,
      `✓ Compiled production bundle`,
      `✓ ERP, REST APIs & MERN apps shipped`,
      `→ Ready for new opportunities`,
    ],
  },
];

export default function HeroTerminal() {
  const [activeTab, setActiveTab] = useState("profile");
  const [visibleLines, setVisibleLines] = useState(TABS[0].lines.length);
  const [copied, setCopied] = useState(false);

  const current = TABS.find((t) => t.id === activeTab) || TABS[0];

  useEffect(() => {
    setVisibleLines(1);
    const interval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= current.lines.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 110);
    return () => clearInterval(interval);
  }, [activeTab, current.lines.length]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25 }}
      className="w-full rounded-2xl bg-[#111111] text-[#faf8f5] border border-[#111111]/20 shadow-xl overflow-hidden"
    >
      {/* Window Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#1a1917] border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#e63926]" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
        </div>

        <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#faf8f5]/70">
          <Terminal className="w-3.5 h-3.5 text-[#e63926]" />
          <span>aathis.dev</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy snippet"
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 hover:bg-white/15 font-mono text-[10px] text-[#faf8f5]/80 transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* File Tabs */}
      <div className="flex items-center gap-1 px-3 pt-2.5 bg-[#161513] border-b border-white/10">
        {TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-t-lg font-mono text-[11px] transition-colors ${
                isActive
                  ? "bg-[#111111] text-[#faf8f5] border-t-2 border-[#e63926]"
                  : "text-[#faf8f5]/50 hover:text-[#faf8f5]/85"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Code / Terminal Body */}
      <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed min-h-[190px]">
        {current.lines.slice(0, visibleLines).map((line, idx) => {
          const isCommand = line.startsWith("$");
          const isSuccess = line.startsWith("✓") || line.startsWith("→");
          return (
            <div key={idx} className="flex items-start gap-3">
              <span className="select-none text-[#faf8f5]/25 w-4 text-right shrink-0">
                {idx + 1}
              </span>
              <span
                className={`break-words ${
                  isCommand
                    ? "text-[#e63926] font-semibold"
                    : isSuccess
                    ? "text-emerald-400"
                    : "text-[#faf8f5]/90"
                }`}
              >
                {line}
              </span>
            </div>
          );
        })}
        <div className="flex items-center gap-3 mt-1">
          <span className="select-none text-[#faf8f5]/25 w-4 text-right shrink-0">
            {Math.min(visibleLines + 1, current.lines.length + 1)}
          </span>
          <span className="inline-block w-2 h-4 bg-[#e63926] animate-pulse" />
        </div>
      </div>
    </motion.div>
  );
}
