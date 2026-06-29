"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { PORTFOLIO_CONTENT } from "@/constants/content";

export default function Header() {
  const { badge } = PORTFOLIO_CONTENT.hero;

  return (
    <header className="w-full py-5 px-6 md:px-12 flex justify-between items-center border-b border-neutral-900 bg-[#050505] sticky top-0 z-50">
      {/* Brand Logo */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="cursor-pointer group select-none flex items-center"
      >
        <Image 
          src="/logo.png" 
          alt="WE STUDIO Logo" 
          width={54} 
          height={54}
          className="group-hover:scale-[1.05] transition-transform duration-300 ease-out brightness-100"
          priority
        />
      </motion.div>

      {/* Availability Status Badge */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex items-center gap-2 border border-neutral-700 bg-black/60 rounded-full px-4 py-1.5 backdrop-blur-md"
      >
        {/* Pulsing indicator */}
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-green"></span>
        </span>
        <span className="text-[10px] md:text-[11px] font-clash font-semibold uppercase tracking-wider text-neutral-100">
          {badge}
        </span>
      </motion.div>
    </header>
  );
}
