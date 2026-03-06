'use client';

import React, { memo } from 'react';
import { motion } from 'motion/react';

const TECH_STACK = [
  { name: 'Next.js 15', category: 'Frontend' },
  { name: 'FastAPI', category: 'Backend' },
  { name: 'Groq LPU', category: 'Inference' },
  { name: 'FAISS', category: 'Vector DB' },
  { name: 'LangChain', category: 'Orchestration' },
  { name: 'Redis', category: 'Caching' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'Tavily', category: 'Search' },
  { name: 'Edge TTS', category: 'Voice' },
  { name: 'Tailwind CSS', category: 'Styling' },
];

export const TechStackStrip = memo(function TechStackStrip() {
  return (
    <div className="w-full py-16 border-y border-white/5 bg-black/40 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.02),transparent_70%)] pointer-events-none" />
      
      <div className="container mx-auto px-6 mb-12 relative z-10">
        <h3 className="text-[10px] font-mono text-gray-600 uppercase tracking-[0.4em] text-center">
          Engineered with Industry Standards
        </h3>
      </div>
      
      <div className="relative flex overflow-hidden group">
        <motion.div
          className="flex whitespace-nowrap gap-16 px-8 will-change-transform"
          animate={{
            x: [0, -1000],
          }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...TECH_STACK, ...TECH_STACK, ...TECH_STACK].map((tech, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center min-w-[160px] opacity-40 hover:opacity-100 transition-all duration-500 hover:scale-105 group/tech"
            >
              <span className="text-sm font-bold text-gray-400 group-hover/tech:text-white transition-colors tracking-tight">
                {tech.name}
              </span>
              <span className="text-[9px] font-mono text-gray-600 uppercase tracking-widest mt-1">
                {tech.category}
              </span>
              <div className="w-0 h-px bg-indigo-500/50 group-hover/tech:w-full transition-all duration-700 mt-3" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
});
