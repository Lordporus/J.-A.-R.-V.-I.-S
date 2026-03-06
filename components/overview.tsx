'use client';

import React, { memo } from 'react';
import { motion } from 'motion/react';
import { EnterpriseTile } from './ui/enterprise-tile';
import { Brain, Database, Mic, Search } from 'lucide-react';

const OVERVIEW_FEATURES = [
  {
    icon: <Brain size={24} />,
    title: 'Dual Intelligence Modes',
    description: 'Seamlessly switch between hybrid RAG for local documents and real-time web search via Tavily.'
  },
  {
    icon: <Database size={24} />,
    title: 'Local Vector Database',
    description: 'Persistent FAISS vector store with MiniLM embeddings for lightning-fast, private document retrieval.'
  },
  {
    icon: <Mic size={24} />,
    title: 'Voice I/O & WebGL',
    description: 'Edge TTS British voice integration paired with a custom WebGL animated orb for immersive interactions.'
  },
  {
    icon: <Search size={24} />,
    title: 'Real-time Web Search',
    description: 'Integrated Tavily search pipeline to augment LLM responses with up-to-the-second internet data.'
  }
];

export const Overview = memo(function Overview() {
  return (
    <section className="py-32 relative z-10 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-mono text-indigo-400 uppercase tracking-widest mb-6"
          >
            Intelligence Layer
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tighter"
          >
            Beyond a Simple <span className="text-gradient">Chatbot</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-xl text-gray-400 leading-relaxed max-w-3xl mx-auto"
          >
            J.A.R.V.I.S is a comprehensive intelligence layer. It combines the reasoning power of Groq&apos;s Llama 3.3 70B with local context and real-time world knowledge, delivered through a highly optimized FastAPI backend.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {OVERVIEW_FEATURES.map((feature, index) => (
            <EnterpriseTile 
              key={index}
              index={index}
              icon={feature.icon}
              title={feature.title}
              desc={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
});
