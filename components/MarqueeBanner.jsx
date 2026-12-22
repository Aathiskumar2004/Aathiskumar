"use client";

const TOP_ITEMS = [
  "FULL STACK ENGINEERING",
  "RESTFUL APIS",
  "ERP SYSTEMS",
  "MERN & LARAVEL",
  "SCALABLE DATABASES",
];

const BOTTOM_PILLS = [
  "REACT.JS",
  "NEXT.JS",
  "NODE.JS",
  "EXPRESS.JS",
  "LARAVEL",
  "PHP",
  "MYSQL",
  "MONGODB",
  "JWT",
  "AWS S3",
];

export default function MarqueeBanner() {
  return (
    <div
      aria-hidden="true"
      className="relative py-10 sm:py-14 overflow-hidden select-none"
    >
      {/* Red Diagonal Strip */}
      <div className="-rotate-2 scale-[1.03] bg-[#e63926] text-[#faf8f5] py-3 border-y border-black/15 shadow-sm">
        <div className="flex w-max animate-marquee">
          {[...TOP_ITEMS, ...TOP_ITEMS, ...TOP_ITEMS, ...TOP_ITEMS].map(
            (item, idx) => (
              <span
                key={idx}
                className="mx-6 font-display font-bold uppercase tracking-wider text-sm sm:text-base flex items-center gap-6"
              >
                <span>{item}</span>
                <span className="text-[#faf8f5]/60">✦</span>
              </span>
            )
          )}
        </div>
      </div>

      {/* Overlapping Black Pill Strip */}
      <div className="rotate-2 scale-[1.03] -mt-3 bg-[#111111] text-[#faf8f5] py-3 border-y border-white/10 shadow-md">
        <div className="flex w-max animate-marquee-reverse">
          {[...BOTTOM_PILLS, ...BOTTOM_PILLS, ...BOTTOM_PILLS, ...BOTTOM_PILLS].map(
            (pill, idx) => (
              <span
                key={idx}
                className="mx-2.5 px-3.5 py-1 rounded-full border border-white/20 bg-white/5 font-mono text-xs tracking-widest text-[#faf8f5]"
              >
                {pill}
              </span>
            )
          )}
        </div>
      </div>
    </div>
  );
}
