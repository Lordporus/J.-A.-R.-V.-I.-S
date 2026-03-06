'use client';

import React, { memo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HeroOrbBackground } from './HeroOrbBackground';
import { SequentialTypewriter, TypewriterLine } from './ui/sequential-typewriter';
import Link from 'next/link';

const TERMINAL_LINES: TypewriterLine[] = [
  { text: "Initializing J.A.R.V.I.S core...", type: "normal" },
  { text: "Connecting to FAISS vector store...", type: "status", statusText: "OK" },
  { text: "Loading Groq Llama 3.3 70B...", type: "status", statusText: "OK" },
  { text: "Starting FastAPI server on port 8000...", type: "normal" },
  { text: "System online. Ready for queries.", type: "final", speed: 45 }
];

export const Terminal = memo(function Terminal() {
  return (
    <div className="p-6 font-mono text-sm text-gray-300 min-h-[260px] will-change-transform">
      <SequentialTypewriter lines={TERMINAL_LINES} persistKey="jarvis_terminal_animation_done" />
    </div>
  );
});

export const Hero = memo(function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-32">
      <HeroOrbBackground />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 will-change-transform"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm font-medium tracking-wide text-gray-300">J.A.R.V.I.S v2.0 Online</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl font-display font-bold tracking-tighter mb-6 will-change-transform"
          >
            Your Personal AI Assistant <br className="hidden md:block" />
            <span className="text-gradient">Reimagined</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl md:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed will-change-transform"
          >
            A production-grade intelligence engine featuring Full RAG, Real-time Web Search, and Edge TTS. Built for scale, speed, and absolute control.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 will-change-transform"
          >
            <Link href="/architecture" className="px-8 py-4 rounded-full bg-white text-black font-semibold tracking-wide hover:bg-gray-200 transition-colors flex items-center gap-2 group w-full sm:w-auto justify-center">
              View Architecture
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button
              onClick={() => {
                document.getElementById('features')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                });
              }}
              className="px-8 py-4 rounded-full glass-panel text-white font-semibold tracking-wide hover:bg-white/10 transition-colors w-full sm:w-auto justify-center"
            >
              Explore Features
            </button>
          </motion.div>
        </div>

        {/* Floating Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 relative max-w-4xl mx-auto animate-float will-change-transform"
        >
          <div className="glass-panel rounded-3xl p-2 border border-white/10 shadow-2xl bg-black/40 backdrop-blur-2xl">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="mx-auto text-xs text-gray-500 font-mono">jarvis-terminal ~ zsh</div>
            </div>
            <Terminal />
          </div>
        </motion.div>
      </div>
    </section>
  );
});
