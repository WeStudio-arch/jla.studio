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
    <section className="w-full px-6 md:px-12 py-16 bg-[#050505] border-t border-neutral-900">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {items.map((item) => (
          <motion.div
            key={item.id}
            variants={itemVariants}
            whileHover={{ 
              y: -5,
              borderColor: "#ffffff",
              boxShadow: "0px 10px 30px rgba(255, 255, 255, 0.03)"
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="flex flex-col justify-between p-8 md:p-10 rounded-2xl bg-[#0c0c0c] border border-neutral-800 hover:border-neutral-500 transition-colors duration-300 min-h-[220px] md:min-h-[240px] cursor-pointer group"
          >
            {/* Top Row: Index */}
            <div className="font-clash font-extrabold text-[16px] md:text-[18px] text-brand-green/80 group-hover:text-brand-green tracking-wider mb-6 transition-colors duration-300">
              {item.id} //
            </div>

            {/* Bottom Section: Title & Copy */}
            <div>
              <h3 className="font-clash font-black text-[24px] sm:text-[28px] md:text-[34px] leading-none text-white uppercase tracking-tight select-none mb-3">
                {item.title}
              </h3>
              <p className="font-sans text-[13px] md:text-[14px] font-normal leading-relaxed text-neutral-400 group-hover:text-neutral-300 transition-colors duration-300">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
