import { notFound } from "next/navigation";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeBanner from "@/components/MarqueeBanner";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Journey from "@/components/Journey";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SectionScrollHandler from "@/components/SectionScrollHandler";

const VALID_SECTIONS = new Set(["work", "about", "journey", "contact"]);

export function generateStaticParams() {
  return Array.from(VALID_SECTIONS).map((section) => ({ section }));
}

export default async function SectionPage({ params }) {
  const { section } = await params;

  if (!VALID_SECTIONS.has(section)) {
    notFound();
  }

  return (
    <div className="relative min-h-screen bg-[#f2efe9] text-[#111111] flex flex-col">
      <SectionScrollHandler initialSection={section} />
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1 w-full">
        <Hero />
        <MarqueeBanner />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
