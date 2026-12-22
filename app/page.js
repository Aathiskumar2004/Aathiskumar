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

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#f2efe9] text-[#111111] flex flex-col">
      {/* Hanging Right-Edge Scroll Indicator */}
      <ScrollProgressBar />

      {/* Floating Pill Navbar */}
      <Navbar />

      {/* Main Content */}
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
