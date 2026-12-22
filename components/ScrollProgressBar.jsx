"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed right-3 sm:right-5 top-24 bottom-24 z-30 hidden md:flex flex-col items-center pointer-events-none"
    >
      {/* Thin vertical track */}
      <div className="relative w-[1.5px] h-full bg-[#111111]/15 rounded-full overflow-visible">
        <motion.div
          style={{ scaleY: smoothProgress, transformOrigin: "top" }}
          className="w-full h-full bg-[#e63926] rounded-full"
        />
        {/* Hanging drop indicator */}
        <motion.div
          style={{
            top: "0%",
            y: smoothProgress,
          }}
          className="hidden"
        />
      </div>
      <div className="mt-2 w-2.5 h-2.5 rounded-full border border-[#e63926] bg-[#f2efe9] flex items-center justify-center">
        <div className="w-1 h-1 rounded-full bg-[#e63926]" />
      </div>
    </div>
  );
}
