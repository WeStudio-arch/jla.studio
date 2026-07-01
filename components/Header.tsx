"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { PORTFOLIO_CONTENT } from "@/constants/content";

export default function Header() {
  const { badge } = PORTFOLIO_CONTENT.hero;

  // Split "AVAILABLE FOR" and "Q3 2026" dynamically to apply separate styles
  const splitIndex = badge.indexOf("Q3 2026");
  const firstPart = splitIndex !== -1 ? badge.slice(0, splitIndex).trim() : badge;
  const secondPart = splitIndex !== -1 ? badge.slice(splitIndex).trim() : "";

  return (
    <header className="w-full py-5 border-b border-white/[0.05] bg-transparent backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto w-full px-6 md:px-12 flex justify-between items-center">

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

        {/* ── Liquid Glass Pill — Right ─────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex justify-end"
        >
          <div
            className="animate-pill-breathe relative flex items-center gap-3 rounded-full pl-4 pr-1 py-1 select-none overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.08) 100%)",
              backdropFilter: "blur(24px) saturate(180%)",
              WebkitBackdropFilter: "blur(24px) saturate(180%)",
              border: "1px solid rgba(255,255,255,0.14)",
              boxShadow:
                "0 0 10px rgba(16,185,129,0.12), 0 4px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.18)",
            }}
          >
            {/* Top edge highlight (glass refraction) */}
            <span
              className="absolute top-0 left-[10%] right-[10%] h-px rounded-full pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)",
              }}
            />

            {/* Diagonal shimmer sweep — permanent */}
            <span
              className="animate-liquid-shimmer absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%)",
              }}
            />

            {/* Active Green Indicator */}
            <span className="relative flex h-3 w-3 flex-shrink-0 z-10">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-45"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#10b981]"></span>
            </span>

            {/* Main Text Label */}
            <span className="relative z-10 text-[10px] md:text-[11px] font-clash font-bold tracking-wider text-white/80 uppercase leading-none hidden sm:inline-flex sm:items-center">
              {firstPart}
            </span>

            {/* Highlighted Nested Pill */}
            {secondPart && (
              <span
                className="relative z-10 text-emerald-300 text-[10px] md:text-[11px] font-clash font-bold tracking-wider px-3.5 py-1.5 rounded-full uppercase leading-none"
                style={{
                  background: "rgba(16,185,129,0.12)",
                  border: "1px solid rgba(16,185,129,0.30)",
                }}
              >
                {secondPart}
              </span>
            )}
          </div>
        </motion.div>

      </div>
    </header>
  );
}
