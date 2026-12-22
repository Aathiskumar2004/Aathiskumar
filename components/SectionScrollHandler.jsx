"use client";

import { useEffect } from "react";
import { scrollToSection } from "@/lib/scroll";

export default function SectionScrollHandler({ initialSection }) {
  useEffect(() => {
    if (initialSection && initialSection !== "home") {
      const timer = setTimeout(() => {
        scrollToSection(initialSection, false);
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [initialSection]);

  return null;
}
