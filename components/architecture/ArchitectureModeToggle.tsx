'use client';

import { motion } from 'motion/react';

interface ArchitectureModeToggleProps {
  mode: 'general' | 'realtime';
  setMode: (mode: 'general' | 'realtime') => void;
}

export default function ArchitectureModeToggle({ mode, setMode }: ArchitectureModeToggleProps) {
  return (
    <div className="flex flex-col items-center gap-4 mb-8 z-20 relative">
      <div className="flex p-1 bg-white/5 backdrop-blur-md rounded-full border border-white/10">
        <button
          onClick={() => setMode('general')}
          className={`relative px-6 py-2 rounded-full text-sm font-medium transition-colors ${mode === 'general' ? 'text-white' : 'text-gray-400 hover:text-white'}`}
        >
          {mode === 'general' && (
            <motion.div
              layoutId="mode-bg"
              className="absolute inset-0 bg-white/10 rounded-full"
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span className="relative z-10">General Mode</span>
        </button>
        <button
          onClick={() => setMode('realtime')}
          className={`relative px-6 py-2 rounded-full text-sm font-medium transition-colors ${mode === 'realtime' ? 'text-white' : 'text-gray-400 hover:text-white'}`}
        >
          {mode === 'realtime' && (
            <motion.div
              layoutId="mode-bg"
              className="absolute inset-0 bg-emerald-500/20 rounded-full"
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span className="relative z-10">Realtime Mode</span>
        </button>
      </div>
      <p className="text-xs font-mono text-gray-500 h-4">
        {mode === 'general' 
          ? 'Standard RAG pipeline with Vector Search and LLM inference.' 
          : 'Dual-intelligence pipeline activating Tavily for live web knowledge.'}
      </p>
    </div>
  );
}
