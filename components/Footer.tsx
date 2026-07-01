"use client";

import React from "react";
import { motion } from "framer-motion";
import { PORTFOLIO_CONTENT } from "@/constants/content";

const LinkedInIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const XIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const FacebookIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Footer() {
  const { copyrightLeft, copyrightRight } = PORTFOLIO_CONTENT.climax;

  return (
    <footer className="w-full bg-transparent text-white py-24 md:py-32 px-6 md:px-12 flex flex-col justify-between border-t border-[#1F1F1F]">
      {/* Huge Typographic Climax */}
      <div className="w-full mb-12">
        <motion.h2 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="font-clash text-[44px] sm:text-[80px] md:text-[130px] lg:text-[160px] font-black leading-[0.8] tracking-tighter text-white select-none uppercase"
        >
          LET&apos;S <br />
          <span className="font-serif font-extralight italic text-[#10b981] mr-1 md:mr-4 lowercase tracking-normal block md:inline-block">
            make
          </span>
          <br className="md:hidden" />
          NOISE.
        </motion.h2>
      </div>

      {/* Social Links Row & Copyright Details */}
      <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-8 pt-8 border-t border-[#1F1F1F]">
        
        {/* Social Icons (Circular buttons) */}
        <div className="flex items-center gap-3">
          <motion.a 
            href="https://www.linkedin.com/in/jean-luc-anicet-ab90853b4/" 
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, rotate: 3 }}
            className="w-10 h-10 rounded-full bg-white/[0.03] backdrop-blur-md text-white flex items-center justify-center border border-white/[0.08] hover:bg-white/[0.1] hover:border-white/[0.2] hover:text-emerald-400 shadow-[0_4px_16px_0_rgba(0,0,0,0.3)] transition-all duration-500"
          >
            <LinkedInIcon size={18} />
          </motion.a>
          
          <motion.a 
            href="https://www.instagram.com/jeanluc.anicet/" 
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, rotate: -3 }}
            className="w-10 h-10 rounded-full bg-white/[0.03] backdrop-blur-md text-white flex items-center justify-center border border-white/[0.08] hover:bg-white/[0.1] hover:border-white/[0.2] hover:text-emerald-400 shadow-[0_4px_16px_0_rgba(0,0,0,0.3)] transition-all duration-500"
          >
            <InstagramIcon size={18} />
          </motion.a>
          
          <motion.a 
            href="https://x.com/JeanLucAnicet" 
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, rotate: 3 }}
            className="w-10 h-10 rounded-full bg-white/[0.03] backdrop-blur-md text-white flex items-center justify-center border border-white/[0.08] hover:bg-white/[0.1] hover:border-white/[0.2] hover:text-emerald-400 shadow-[0_4px_16px_0_rgba(0,0,0,0.3)] transition-all duration-500"
          >
            <XIcon size={16} />
          </motion.a>

          <motion.a
            href="https://www.facebook.com/profile.php?id=61561361852197"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, rotate: -3 }}
            className="w-10 h-10 rounded-full bg-white/[0.03] backdrop-blur-md text-white flex items-center justify-center border border-white/[0.08] hover:bg-white/[0.1] hover:border-white/[0.2] hover:text-emerald-400 shadow-[0_4px_16px_0_rgba(0,0,0,0.3)] transition-all duration-500"
          >
            <FacebookIcon size={18} />
          </motion.a>
        </div>


        {/* Footer Meta Credits */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 font-sans font-medium text-[10px] md:text-[11px] tracking-widest text-neutral-500 uppercase">
          <span>
            {copyrightLeft}
          </span>
          <span className="hidden md:inline-block w-1.5 h-1.5 rounded-full bg-neutral-800"></span>
          <span>
            {copyrightRight}
          </span>
        </div>

      </div>
    </footer>
  );
}
