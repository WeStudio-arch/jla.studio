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
    <section className="w-full px-6 md:px-12 py-20 bg-[#050505] border-t border-neutral-900 flex flex-col items-start">
      {/* Section Tag */}
      <span className="font-clash font-extrabold text-[12px] md:text-[14px] text-neutral-500 tracking-[0.15em] mb-4 uppercase">
        {sectionLabel}
      </span>

      {/* Heading & Subtitle */}
      <h2 className="font-clash font-black text-[36px] sm:text-[52px] md:text-[68px] leading-none text-white uppercase tracking-tight mb-6">
        {title}
      </h2>
      <p className="font-sans text-[15px] md:text-[18px] font-light leading-relaxed text-neutral-400 max-w-[680px] mb-16">
        {subtitle}
      </p>

      {/* 3-Stage Progress Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 w-full mb-16 relative"
      >
        {stages.map((stageItem, index) => (
          <motion.div 
            key={index}
            variants={itemVariants}
            className="flex flex-col items-start border-l-2 border-neutral-800 pl-6 py-2 hover:border-brand-green transition-colors duration-300 group"
          >
            {/* Stage Label */}
            <span className="font-clash font-bold text-[11px] md:text-[12px] text-brand-green tracking-[0.1em] mb-2 uppercase">
              {stageItem.stage}
            </span>
            {/* Stage Title */}
            <h4 className="font-clash font-black text-[20px] sm:text-[24px] text-white uppercase tracking-tight mb-4 group-hover:text-brand-green transition-colors duration-300">
              {stageItem.title}
            </h4>
            {/* Stage Description */}
            <p className="font-sans text-[13px] md:text-[14px] leading-relaxed text-neutral-400 group-hover:text-neutral-300 transition-colors duration-300">
              {stageItem.text}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Guarantees Badges Grid */}
      <div className="flex flex-wrap gap-4 w-full justify-start items-center border-t border-neutral-900 pt-10">
        {guarantees.map((guarantee, idx) => (
          <div 
            key={idx}
            className="flex items-center gap-2.5 bg-[#0c0c0c] border border-neutral-800 rounded-full px-5 py-2.5 hover:border-neutral-600 transition-all duration-300 group cursor-default"
          >
            {/* Pulse Indicator */}
            {guarantee.hasPulse ? (
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
              </span>
            ) : (
              <span className="h-2 w-2 rounded-full bg-neutral-600 group-hover:bg-neutral-400 transition-colors duration-300"></span>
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
