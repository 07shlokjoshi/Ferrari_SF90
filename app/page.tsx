"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import ScrollCanvasRenderer from "@/components/ScrollCanvasRenderer";
import HUDExperienceOverlay from "@/components/HUDExperienceOverlay";
import { SpecsSection, FeaturesSection, Footer } from "@/components/PageSections";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div className="bg-[--pagani-black] min-h-screen">
      <Navbar />

      {/* SCROLL SEQUENCE CONTAINER */}
      <main
        ref={containerRef}
        className="relative h-[500vh] z-10"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <ScrollCanvasRenderer scrollProgress={scrollYProgress} />
          <HUDExperienceOverlay scrollProgress={scrollYProgress} />
        </div>
      </main>

      {/* STATIC SECTIONS */}
      <div className="relative z-20 bg-[--pagani-black]">
        <SpecsSection />
        <FeaturesSection />
        <Footer />
      </div>
    </div>
  );
}
