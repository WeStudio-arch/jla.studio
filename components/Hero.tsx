"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PORTFOLIO_CONTENT } from "@/constants/content";

export default function Hero() {
  const { title, subtitle, cta, subCta } = PORTFOLIO_CONTENT.hero;

  const handleCtaClick = () => {
    // Open direct WhatsApp chat
    const phoneNumber = PORTFOLIO_CONTENT.climax.phone.replace(/\s+/g, '');
    window.open(`https://wa.me/${phoneNumber.replace('+', '')}`, '_blank');
  };

  return (
    <section className="w-full py-24 md:py-32 px-6 md:px-12 flex flex-col items-start bg-transparent overflow-hidden">
      {/* Animated Hero Title */}
      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="font-clash font-bold text-5xl md:text-7xl lg:text-[7rem] leading-[0.9] tracking-tighter text-white max-w-[95%] uppercase select-none mb-8 w-full break-words"
        style={{ textShadow: "0 2px 30px rgba(0,0,0,0.8), 0 0 60px rgba(0,0,0,0.5)" }}
      >
        {title}
      </motion.h1>

      {/* Hero Subtitle */}
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
        className="text-[16px] md:text-[20px] font-sans font-medium leading-relaxed text-neutral-100 max-w-[620px] mb-10"
        style={{ textShadow: "0 1px 8px rgba(0,0,0,0.9), 0 2px 20px rgba(0,0,0,0.7)" }}
      >
        {subtitle}
      </motion.p>

      {/* Call to Action Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        className="flex flex-col items-start gap-4"
      >
        <button 
          onClick={handleCtaClick}
          className="group relative flex items-center gap-3 bg-white text-black font-clash font-bold text-[15px] md:text-[17px] tracking-wide uppercase px-8 py-3.5 rounded-full hover:bg-[#10b981] hover:scale-[1.03] transition-all duration-300 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)] hover:shadow-[4px_4px_0px_0px_#10b981] active:translate-y-1"
        >
          {cta}
          <span className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center bg-black/5 group-hover:bg-black/10 transition-colors">
            <ArrowRight size={16} className="text-black group-hover:translate-x-0.5 transition-transform" />
          </span>
        </button>

        {/* Sub CTA Subtext */}
        <span
          className="text-[12px] md:text-[13px] font-sans tracking-wide text-neutral-300 font-medium"
          style={{ textShadow: "0 1px 6px rgba(0,0,0,0.9)" }}
        >
          {subCta}
        </span>
      </motion.div>
    </section>
  );
}
