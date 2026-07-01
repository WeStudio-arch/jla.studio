"use client";

import React from "react";
import { motion } from "framer-motion";
import { PORTFOLIO_CONTENT } from "@/constants/content";

export default function Manifesto() {
  const { sectionLabel, title, paragraph1, paragraph2, location } = PORTFOLIO_CONTENT.manifesto;

  // Helper function to dynamically highlight specific words/phrases
  const highlightText = (text: string) => {
    const phrases = ["WE STUDIO", "antidote", "pure signal"];
    let parts: (string | React.ReactNode)[] = [text];
    let keyCounter = 0;

    phrases.forEach((phrase) => {
      parts = parts.flatMap((part) => {
        if (typeof part !== "string") return part;
        const regex = new RegExp(`(${phrase})`, "g");
        const subparts = part.split(regex);
        return subparts.map((subpart) => {
          if (subpart === phrase) {
            keyCounter++;
            return (
              <span key={`highlight-${keyCounter}`} className="text-white font-medium">
                {subpart}
              </span>
            );
          }
          return subpart;
        });
      });
    });

    return parts;
  };

  return (
    <section className="w-full px-6 md:px-12 py-24 md:py-32 bg-transparent border-t border-[#1F1F1F] flex flex-col items-start relative overflow-hidden">
      <div className="flex flex-row items-start gap-4 md:gap-16 w-full">
        {/* Left Column - Vertical Section Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-8 md:w-12 flex-shrink-0 flex justify-center pt-24 relative select-none"
        >
          {/* Position rotated -90 degrees counter-clockwise around center */}
          <div className="absolute top-24 origin-center -rotate-90 whitespace-nowrap">
            <span className="font-mono text-xs md:text-sm text-emerald-500 tracking-[0.25em] uppercase">
              {sectionLabel}
            </span>
          </div>
        </motion.div>

        {/* Right Column - Content */}
        <div className="flex-grow flex flex-col gap-8">
          {/* Monumental Title */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="font-clash font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.9] tracking-tighter text-white uppercase select-none"
          >
            {title}
          </motion.h2>

          {/* Paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="flex flex-col gap-6 text-lg md:text-2xl text-neutral-400 font-sans font-medium leading-relaxed max-w-[840px]"
          >
            <p>{highlightText(paragraph1)}</p>
            <p>{highlightText(paragraph2)}</p>
          </motion.div>

          {/* Separator and Tactical Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            className="border-t border-[#1F1F1F] pt-6 mt-12 w-full"
          >
            <span className="text-xs font-mono tracking-[0.2em] text-emerald-500 uppercase">
              {location}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
