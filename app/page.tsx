import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import Manifesto from "@/components/Manifesto";
import Workflow from "@/components/Workflow";
import Initiation from "@/components/Initiation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative w-full min-h-screen bg-transparent text-white flex flex-col font-sans selection:bg-white selection:text-black">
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
        
        {/* Manifesto Strategic Section */}
        <div className="w-full max-w-[1400px]">
          <Manifesto />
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
      
      {/* High Contrast Dark Brutalist Footer */}
      <div className="w-full flex justify-center bg-transparent">
        <div className="w-full max-w-[1400px]">
          <Footer />
        </div>
      </div>
    </div>
  );
}
