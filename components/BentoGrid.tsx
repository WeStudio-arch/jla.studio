"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { PORTFOLIO_CONTENT } from "@/constants/content";

export default function BentoGrid() {
  const items = PORTFOLIO_CONTENT.bento;

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="w-full px-6 md:px-12 py-24 md:py-32 bg-transparent border-t border-[#1F1F1F]">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"
      >
        {items.map((item, index) => {
          const isLarge = index === 0 || index === 3;
          return (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className={`relative flex flex-col justify-between p-8 md:p-10 rounded-[24px] overflow-hidden cursor-pointer group transition-all duration-500 ease-out min-h-[200px] md:min-h-[220px] hover:-translate-y-1 ${
                isLarge ? "md:col-span-2" : "md:col-span-1"
              }`}
              style={{
                background:
                  "linear-gradient(135deg, rgba(8,4,20,0.72) 0%, rgba(8,4,20,0.60) 50%, rgba(8,4,20,0.68) 100%)",
                backdropFilter: "blur(32px) saturate(160%) brightness(0.85)",
                WebkitBackdropFilter: "blur(32px) saturate(160%) brightness(0.85)",
                border: "1px solid rgba(255,255,255,0.14)",
                boxShadow:
                  "0 8px 32px rgba(0,0,0,0.50), inset 0 1px 0 rgba(255,255,255,0.18)",
              }}
            >
              {/* Top edge refraction line */}
              <span
                className="absolute top-0 left-[8%] right-[8%] h-px rounded-full pointer-events-none z-10"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.40), transparent)",
                }}
              />

              {/* Diagonal shimmer sweep on hover */}
              <span
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.10) 50%, transparent 65%)",
                }}
              />

              {/* Hover blue glow border overlay */}
              <span
                className="absolute inset-0 rounded-[24px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  border: "1px solid rgba(59,130,246,0.40)",
                  boxShadow: "0 10px 30px -10px rgba(0,0,0,0.7), inset 0 0 20px rgba(59,130,246,0.18)",
                }}
              />

              {/* Top Row: Watchmaker Label */}
              <div
                className="relative z-10 font-mono font-medium text-[14px] md:text-[16px] text-emerald-300 tracking-[0.2em] mb-6 select-none uppercase"
                style={{ textShadow: "0 0 20px rgba(16,185,129,0.6), 0 1px 3px rgba(0,0,0,0.8)" }}
              >
                {item.id} {"//"} {item.title}
              </div>

              {/* Bottom Section: Description */}
              <div className="relative z-10">
                <p
                  className="font-clash font-medium text-lg md:text-2xl leading-relaxed text-white tracking-tight"
                  style={{ textShadow: "0 2px 12px rgba(0,0,0,0.9), 0 1px 2px rgba(0,0,0,1)" }}
                >
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
