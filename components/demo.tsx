'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'motion/react';
import { SequentialTypewriter, TypewriterLine } from './ui/sequential-typewriter';
import { AnimatedSection } from './ui/animated-section';

const CHAT_LINES: TypewriterLine[] = [
  { text: "The J.A.R.V.I.S platform operates on a modular AI architecture designed for performance, reliability, and real-time intelligence.", type: "header", speed: 30 },
  { text: "FastAPI functions as the high-performance backend orchestration layer.", type: "bullet", speed: 25 },
  { text: "Groq Llama 3.3 70B provides ultra-low latency inference for reasoning tasks.", type: "bullet", speed: 25 },
  { text: "A local FAISS vector index powers the retrieval layer for document-aware responses.", type: "bullet", speed: 25 },
  { text: "SSE streaming delivers token-level responses to the interface in real time.", type: "bullet", speed: 25 },
  { text: "This architecture enables J.A.R.V.I.S to combine large-scale reasoning, contextual memory, and live information retrieval within a unified intelligence pipeline.", type: "normal", speed: 25 }
];

export function ChatResponse() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const [mountKey, setMountKey] = useState(0);
  const [showFallback, setShowFallback] = useState(false);
  const fallbackTimer = useRef<NodeJS.Timeout | null>(null);

  // Increment key every time the component enters the viewport,
  // which forces SequentialTypewriter to fully unmount then remount
  // with completely fresh internal state (refs, timers, etc.).
  useEffect(() => {
    if (isInView) {
      setShowFallback(false);
      setMountKey((prev) => prev + 1);

      // Safety net: if animation hasn't visibly started within 2s, show full text
      fallbackTimer.current = setTimeout(() => {
        setShowFallback(true);
      }, 2000);
    }

    return () => {
      if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
    };
  }, [isInView]);

  return (
    <div ref={ref} className="bg-white/5 border border-white/10 text-gray-200 px-4 py-3 rounded-2xl rounded-tl-sm text-sm leading-relaxed relative overflow-hidden group min-h-[160px] will-change-transform">
      <div className="relative z-10">
        {isInView ? (
          <SequentialTypewriter
            key={mountKey}
            lines={CHAT_LINES}
            onComplete={() => {
              if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
            }}
          />
        ) : showFallback ? (
          /* Static fallback: ensures tile is never empty */
          <div>
            {CHAT_LINES.map((line, idx) => (
              <div key={idx} className={`flex items-start gap-4 ${line.type === 'bullet' ? 'ml-6' : ''} ${idx > 0 ? 'mt-3' : ''}`}>
                {line.type === 'bullet' && <span className="text-gray-500 mt-1.5 shrink-0">•</span>}
                <span className={`${line.type === 'header' ? 'text-gray-200 font-medium mb-1' : ''} ${line.type === 'bullet' ? 'text-gray-400' : ''}`}>
                  {line.text}
                </span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function Demo() {
  return (
    <AnimatedSection className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            See It In Action
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            Experience the SSE streaming and WebGL interface.
          </p>
        </div>

        <div className="max-w-5xl mx-auto glass-panel rounded-3xl overflow-hidden border-white/10 shadow-2xl">
          {/* Fake Browser Chrome */}
          <div className="bg-black/80 px-4 py-3 border-b border-white/10 flex items-center gap-4">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="bg-white/5 rounded-md px-3 py-1 text-xs text-gray-400 font-mono w-full max-w-md mx-auto text-center">
              localhost:8000
            </div>
          </div>

          {/* Fake App UI */}
          <div className="bg-[#0a0a0a] aspect-video relative flex flex-col">
            {/* Main Chat Area */}
            <div className="flex-1 p-4 md:p-8 overflow-hidden flex flex-col gap-6">
              <div className="flex gap-4 max-w-2xl self-end">
                <div className="bg-indigo-600 text-white px-4 py-3 rounded-2xl rounded-tr-sm text-sm">
                  What architecture powers the J.A.R.V.I.S intelligence engine?
                </div>
              </div>

              <div className="flex gap-4 max-w-3xl">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                  <span className="text-xs font-bold">J</span>
                </div>
                <ChatResponse />
              </div>
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/5 bg-black/40 backdrop-blur-md">
              <div className="max-w-4xl mx-auto relative">
                <input
                  type="text"
                  disabled
                  placeholder="Message J.A.R.V.I.S..."
                  className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-sm text-gray-300 focus:outline-none"
                />
                <div className="absolute right-2 top-2 flex gap-2">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-indigo-400 animate-pulse-glow" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
