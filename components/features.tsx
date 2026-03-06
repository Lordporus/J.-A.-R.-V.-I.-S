'use client';

import React, { memo, useRef } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, UploadCloud, HardDrive, Volume2, Lock, ShieldAlert, Globe } from 'lucide-react';
import { EnterpriseTile } from './ui/enterprise-tile';
import { TechStackStrip } from './tech-stack-strip';

const features = [
  {
    icon: <MessageSquare size={24} />,
    title: 'Dual Chat Modes',
    desc: 'Toggle between standard chat and document-grounded RAG mode instantly. Seamlessly switch contexts without losing history.'
  },
  {
    icon: <UploadCloud size={24} />,
    title: 'Document Upload Pipeline',
    desc: 'Asynchronous processing of PDFs and text files with automatic chunking. High-fidelity extraction and semantic indexing.'
  },
  {
    icon: <HardDrive size={24} />,
    title: 'FAISS Vector Persistence',
    desc: 'Incremental vector updates saved locally. No cloud vector DB dependency. High-performance similarity search with zero latency.'
  },
  {
    icon: <Volume2 size={24} />,
    title: 'TTS with WebGL Orb',
    desc: 'Edge TTS streams audio while a custom WebGL orb reacts to voice frequencies. Immersive multi-modal feedback system.'
  },
  {
    icon: <Lock size={24} />,
    title: 'Session Auth',
    desc: 'Secure cookie-based authentication to isolate user sessions and data. Enterprise-grade security for private intelligence.'
  },
  {
    icon: <ShieldAlert size={24} />,
    title: 'Memory Safety Controls',
    desc: 'MAX_SESSIONS and MAX_TURNS limits prevent memory leaks and abuse. Robust resource management for high-availability.'
  },
  {
    icon: <Globe size={24} />,
    title: 'Real-time Web Search',
    desc: 'Tavily integration for queries requiring up-to-date internet knowledge. Synthesizes live web data with private knowledge.'
  },
];

export const Features = memo(function Features() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="features"
      ref={containerRef}
      className="relative py-32 bg-[#050505] overflow-hidden z-10"
    >
      {/* Static Background Layer */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.03)_0%,transparent_70%)]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-mono text-indigo-400 uppercase tracking-widest mb-6"
          >
            Capabilities
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tighter"
          >
            Feature <span className="text-gradient">Breakdown</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto"
          >
            Every component is engineered for performance, security, and user experience.
            A production-grade intelligence engine built for scale.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((f, i) => (
            <EnterpriseTile
              key={i}
              icon={f.icon}
              title={f.title}
              desc={f.desc}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
});
