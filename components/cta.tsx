'use client';

import React, { memo } from 'react';
import { motion } from 'motion/react';
import { Github, Terminal } from 'lucide-react';
import { MagneticButton } from './ui/magnetic-button';

export const CTA = memo(function CTA() {
  return (
    <section className="py-40 relative z-10 overflow-hidden">
      {/* Subtle Radial Gradient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.05),transparent_70%)] pointer-events-none" />
      
      {/* Light Beam Accent */}
      <motion.div
        animate={{
          opacity: [0.1, 0.2, 0.1],
          x: [-100, 100],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent rotate-12 pointer-events-none"
      />

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="w-px h-24 bg-gradient-to-b from-transparent via-white/10 to-transparent mx-auto mb-16" />
        
        <motion.h2 
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-8xl font-display font-bold mb-8 tracking-tighter"
        >
          Ready to Explore <br />
          <span className="text-gradient">the Code?</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="text-xl text-gray-400 mb-16 max-w-2xl mx-auto font-light leading-relaxed"
        >
          J.A.R.V.I.S is an open-source demonstration of production-grade AI engineering. Clone the repository and run it locally.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8"
        >
          <MagneticButton className="w-full sm:w-auto">
            <motion.a 
              href="#" 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-10 py-5 rounded-full bg-white text-black font-bold tracking-wide overflow-hidden transition-all duration-300 flex items-center gap-3 w-full sm:w-auto justify-center shadow-[0_0_30px_rgba(255,255,255,0.2)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              <Github className="w-5 h-5" />
              View on GitHub
            </motion.a>
          </MagneticButton>
          
          <MagneticButton className="w-full sm:w-auto">
            <motion.a 
              href="#" 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-10 py-5 rounded-full bg-white/5 border border-white/10 text-white font-bold tracking-wide overflow-hidden transition-all duration-300 flex items-center gap-3 w-full sm:w-auto justify-center backdrop-blur-md hover:bg-white/10 hover:border-white/20 will-change-transform"
            >
              <Terminal className="w-5 h-5" />
              Run Locally
            </motion.a>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
});
