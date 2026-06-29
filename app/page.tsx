import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import Workflow from "@/components/Workflow";
import Initiation from "@/components/Initiation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col font-sans selection:bg-white selection:text-black">
      {/* Structural Header Navigation */}
      <Header />
      
      {/* Single Page Core Layout */}
      <main className="flex-1 flex flex-col items-center w-full">
        {/* Hero Landing Stage */}
        <div className="w-full max-w-[1400px]">
          <Hero />
        </div>
        
        {/* Bento Grid Services Display */}
        <div className="w-full max-w-[1400px]">
          <BentoGrid />
        </div>
        
        {/* Operational Workflow Execution Stage */}
        <div className="w-full max-w-[1400px]">
          <Workflow />
        </div>
        
        {/* Initiation Call to Action Section */}
        <div className="w-full max-w-[1400px]">
          <Initiation />
        </div>
      </main>
      
      {/* High Contrast White Brutalist Footer */}
      <div className="w-full flex justify-center bg-white">
        <div className="w-full max-w-[1400px]">
          <Footer />
        </div>
      </div>
    </div>
  );
}
