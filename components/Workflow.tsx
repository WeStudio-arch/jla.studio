"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { PORTFOLIO_CONTENT } from "@/constants/content";

export default function Workflow() {
  const { sectionLabel, title, subtitle, stages, guarantees } = PORTFOLIO_CONTENT.workflow;

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.6, 
        ease: "easeOut" 
      } 
    }
  };


  return (
    <section className="w-full px-6 md:px-12 py-24 md:py-32 bg-transparent border-t border-[#1F1F1F] flex flex-col items-start">
      {/* Section Tag */}
      <span className="font-mono text-xs md:text-sm text-emerald-500 tracking-[0.2em] mb-4 uppercase">
        {sectionLabel}
      </span>

      {/* Heading & Subtitle */}
      <h2 className="font-clash font-bold text-[36px] sm:text-[52px] md:text-[68px] leading-none text-white uppercase tracking-tight mb-6">
        {title}
      </h2>
      <p className="font-sans font-medium text-[15px] md:text-[18px] leading-relaxed text-neutral-400 max-w-[680px] mb-16">
        {subtitle}
      </p>

      {/* Vertical Timeline */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="flex flex-col w-full pl-3 md:pl-4"
      >
        {stages.map((stageItem, index) => (
          <motion.div 
            key={index}
            variants={itemVariants}
            className="relative flex flex-col items-start pl-8 pb-12 last:pb-0 border-l border-neutral-800 w-full group"
          >
            {/* Green Dot centered on the vertical line */}
            <div className="absolute w-3 h-3 bg-emerald-500 rounded-full -left-[6.5px] top-1.5 flex items-center justify-center">
              <div className="absolute w-5 h-5 bg-emerald-500/20 rounded-full animate-ping"></div>
            </div>

            {/* Stage Label */}
            <span className="font-mono text-[11px] md:text-[12px] text-emerald-500 tracking-[0.1em] mb-2 uppercase select-none">
              {stageItem.stage}
            </span>
            {/* Stage Title */}
            <h4 className="font-clash font-bold text-[22px] sm:text-[26px] text-white uppercase tracking-tight mb-3 group-hover:text-emerald-500 transition-colors duration-300">
              {stageItem.title}
            </h4>
            {/* Stage Description */}
            <p className="font-sans font-medium text-[14px] md:text-[16px] leading-relaxed text-neutral-400 group-hover:text-neutral-300 transition-colors duration-300 max-w-[640px]">
              {stageItem.text}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Guarantees Badges Grid */}
      <div className="flex flex-wrap gap-4 w-full justify-start items-center border-t border-[#1F1F1F] pt-10">
        {guarantees.map((guarantee, idx) => (
          <div 
            key={idx}
            className="flex items-center gap-2.5 bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] shadow-xl rounded-full px-5 py-2.5 hover:bg-white/[0.06] hover:border-white/[0.1] transition-all duration-300 group cursor-default"
          >
            {/* Pulse Indicator */}
            {guarantee.hasPulse ? (
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981]"></span>
              </span>
            ) : (
              <span className="h-2 w-2 rounded-full bg-[#1f1f1f] group-hover:bg-neutral-400 transition-colors duration-300"></span>
            )}
            
            <span className="font-sans font-medium text-[12px] md:text-[13px] tracking-wide text-neutral-300 group-hover:text-white transition-colors duration-300">
              {guarantee.text}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
