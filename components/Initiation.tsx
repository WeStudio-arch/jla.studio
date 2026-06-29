"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, PhoneCall, ArrowUp } from "lucide-react";
import { PORTFOLIO_CONTENT } from "@/constants/content";

export default function Initiation() {
  const { sectionLabel, titleLine1, titleLine2, email, phone, cta } = {
    ...PORTFOLIO_CONTENT.climax,
    cta: PORTFOLIO_CONTENT.hero.cta // Use "Start a project" as CTA text
  };

  const handleEmailClick = () => {
    window.location.href = `mailto:${email}`;
  };

  const handlePhoneClick = () => {
    const cleanPhone = phone.replace(/\s+/g, '');
    window.open(`https://wa.me/${cleanPhone.replace('+', '')}`, '_blank');
  };

  return (
    <section className="w-full px-6 md:px-12 py-20 bg-[#050505] border-t border-neutral-900 flex flex-col items-start">
      {/* Section Tag */}
      <span className="font-clash font-extrabold text-[12px] md:text-[14px] text-neutral-500 tracking-[0.15em] mb-4 uppercase">
        {sectionLabel}
      </span>

      {/* Main Climax Heading */}
      <h2 className="font-clash font-black text-[38px] sm:text-[54px] md:text-[76px] lg:text-[90px] leading-[0.9] text-white uppercase tracking-tight mb-12 select-none">
        {titleLine1} <br />
        <span className="text-neutral-500">{titleLine2}</span>
      </h2>

      {/* Interactive Contact Rows & CTA Grid */}
      <div className="w-full max-w-[480px] flex flex-col gap-4">
        {/* Email Contact Item */}
        <motion.div
          onClick={handleEmailClick}
          whileHover={{ x: 6, borderColor: "#ffffff" }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="flex items-center gap-4 bg-[#0c0c0c] border border-neutral-800 hover:border-neutral-500 rounded-xl p-4.5 cursor-pointer transition-colors duration-300 group"
        >
          <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-colors duration-300">
            <Mail size={18} className="text-neutral-400 group-hover:text-black transition-colors duration-300" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-clash font-bold text-neutral-500 uppercase tracking-widest leading-none mb-1">
              WRITE AN EMAIL
            </span>
            <span className="text-[14px] md:text-[16px] font-sans font-medium text-white group-hover:text-brand-green transition-colors duration-300">
              {email}
            </span>
          </div>
        </motion.div>

        {/* Phone / Whatsapp Item */}
        <motion.div
          onClick={handlePhoneClick}
          whileHover={{ x: 6, borderColor: "#ffffff" }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="flex items-center gap-4 bg-[#0c0c0c] border border-neutral-800 hover:border-neutral-500 rounded-xl p-4.5 cursor-pointer transition-colors duration-300 group"
        >
          <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-colors duration-300">
            <PhoneCall size={18} className="text-neutral-400 group-hover:text-black transition-colors duration-300" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-clash font-bold text-neutral-500 uppercase tracking-widest leading-none mb-1">
              WHATSAPP CHAT
            </span>
            <span className="text-[14px] md:text-[16px] font-sans font-medium text-white group-hover:text-brand-green transition-colors duration-300">
              {phone}
            </span>
          </div>
        </motion.div>

        {/* Start Project CTA Button */}
        <motion.button
          onClick={handlePhoneClick}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="group w-full flex items-center justify-between bg-white text-black font-clash font-semibold text-[15px] tracking-wider uppercase pl-8 pr-4 py-3.5 rounded-full hover:bg-brand-green transition-all duration-300 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)] hover:shadow-[4px_4px_0px_0px_#00ff66] mt-4"
        >
          <span>{cta}</span>
          <span className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center bg-black/5 group-hover:bg-black/15 transition-colors">
            <ArrowUp size={18} className="text-black group-hover:translate-y-[-1px] transition-transform" />
          </span>
        </motion.button>
      </div>
    </section>
  );
}
