'use client';

import React, { memo } from 'react';
import { motion } from 'motion/react';

export const Footer = memo(function Footer() {
  return (
    <footer className="relative z-10 bg-[#050505] pt-24 pb-12 overflow-hidden">
      {/* Subtle Top Border Gradient */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 animate-pulse" />
              <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -inset-2 rounded-full border border-indigo-500/30 will-change-transform"
              />
            </div>
            <span className="font-display font-bold tracking-widest text-xl group-hover:text-indigo-400 transition-colors">J.A.R.V.I.S</span>
          </div>

          <div className="flex gap-12 text-sm font-mono uppercase tracking-widest text-gray-500">
            <a href="https://github.com/Lordporus" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">GitHub</a>
            <a href="https://www.linkedin.com/in/purushottam-kumar-773a59219/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">LinkedIn</a>
            <a href="mailto:buildporus@gmail.com" className="hover:text-white transition-colors duration-300">Contact</a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-12 border-t border-white/5">
          <div className="text-xs font-mono text-gray-600 tracking-wider">
            © {new Date().getFullYear()} BUILT BY AN ELITE FULL-STACK ARCHITECT.
          </div>

          <div className="flex items-center gap-2 text-[10px] font-mono text-gray-600 uppercase tracking-[0.2em]">
            <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
            SYSTEMS OPERATIONAL
          </div>
        </div>
      </div>
    </footer>
  );
});
