'use client';

import React, { memo, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { Server, Database, Cloud, Cpu, Shield } from 'lucide-react';
import { useMouseProximity } from '@/hooks/useMouseProximity';

const SERVICES = [
  { icon: <Cloud size={20} />, title: 'Groq API', desc: 'Llama 3.3 70B', color: 'text-pink-400' },
  { icon: <Database size={20} />, title: 'FAISS + MiniLM', desc: 'Local Vector Store', color: 'text-emerald-400' },
  { icon: <Shield size={20} />, title: 'Tavily Search', desc: 'Real-time Web Data', color: 'text-blue-400' },
];

const DETAILS = [
  { title: 'RAG Pipeline', desc: 'Documents are chunked, embedded via HuggingFace MiniLM, and stored in FAISS for semantic retrieval.', color: 'text-indigo-400' },
  { title: 'Multi-Key Failover', desc: 'Automatic rotation and fallback across multiple API keys ensures zero downtime during rate limits.', color: 'text-purple-400' },
  { title: 'SSE Streaming', desc: 'Server-Sent Events provide real-time token streaming to the frontend for immediate perceived response.', color: 'text-pink-400' },
  { title: 'Disk Persistence', desc: 'Vector indices and session states are persisted to disk, ensuring continuity across server restarts.', color: 'text-emerald-400' },
];

interface ArchitectureNodeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  initialX?: number;
  initialY?: number;
  initialScale?: number;
}

const ArchitectureNode = memo(function ArchitectureNode({
  children,
  className = "",
  delay = 0,
  initialX = 0,
  initialY = 12,
  initialScale = 1
}: ArchitectureNodeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Proximity glow — reads from centralized mouse tracker, zero re-renders
  const proximity = useMouseProximity(ref, { maxDistance: 150, disabled: !!shouldReduceMotion });

  const springConfig = { damping: 25, stiffness: 120 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(springY, [-0.5, 0.5], [2, -2]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-2, 2]);

  // Derive glow styles from proximity MotionValue (no re-renders)
  const glowOpacity = useTransform(proximity, (v: number) => v > 0 ? 1 : 0);
  const glowBackground = useTransform(
    proximity,
    (v: number) => `radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(99, 102, 241, ${v * 0.1}), transparent 80%)`
  );

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current || shouldReduceMotion) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: initialX, y: initialY, scale: initialScale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
      style={{
        rotateX: shouldReduceMotion ? 0 : rotateX,
        rotateY: shouldReduceMotion ? 0 : rotateY,
        transformStyle: "preserve-3d",
      }}
      whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
      className={`group relative overflow-hidden will-change-transform transition-shadow duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:border-white/20 ${className}`}
    >
      {!shouldReduceMotion && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: glowBackground,
            opacity: glowOpacity,
          }}
        />
      )}
      <div className="relative z-10" style={{ transform: shouldReduceMotion ? "none" : "translateZ(20px)" }}>
        {children}
      </div>
    </motion.div>
  );
});

export const Architecture = memo(function Architecture() {
  const shouldReduceMotion = useReducedMotion();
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
            Infrastructure
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tighter"
          >
            System <span className="text-gradient">Architecture</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-xl text-gray-400 leading-relaxed max-w-3xl mx-auto"
          >
            A modular, production-ready pipeline designed for low latency, high availability, and secure data handling.
          </motion.p>
        </div>

        <div className="max-w-6xl mx-auto relative">
          {/* Animated Background Lines */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <svg className="w-full h-full opacity-20" viewBox="0 0 1000 400" fill="none">
              <motion.path
                d="M100 200 H900"
                stroke="url(#grad1)"
                strokeWidth="1"
                strokeDasharray="10 10"
                animate={{ strokeDashoffset: [0, -100] }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
              <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
                  <stop offset="50%" stopColor="#6366f1" stopOpacity="1" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">

            {/* Frontend Node */}
            <ArchitectureNode
              initialX={-20}
              className="p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md"
            >
              <div className="absolute -inset-px bg-gradient-to-br from-indigo-500/20 to-transparent rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 text-center">
                <motion.div
                  whileHover={shouldReduceMotion ? {} : { scale: [1, 1.08, 1] }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto mb-6 text-indigo-400 group-hover:scale-110 transition-transform duration-500"
                >
                  <Cpu size={32} />
                </motion.div>
                <h3 className="text-xl font-bold mb-2">Custom Frontend</h3>
                <p className="text-sm text-gray-400">WebGL Orb • SSE Client • Audio Context</p>
              </div>
            </ArchitectureNode>

            {/* Core Node */}
            <ArchitectureNode
              initialScale={0.95}
              className="p-10 rounded-[2.5rem] bg-indigo-500/5 border border-indigo-500/20 backdrop-blur-md shadow-[0_0_50px_rgba(99,102,241,0.1)]"
            >
              <div className="absolute -inset-px bg-gradient-to-br from-indigo-500/30 to-purple-500/30 rounded-[2.5rem] opacity-20 blur-xl animate-pulse" />
              <div className="relative z-10 text-center">
                <motion.div
                  whileHover={shouldReduceMotion ? {} : { scale: [1, 1.08, 1] }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="w-20 h-20 rounded-3xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center mx-auto mb-8 text-indigo-400 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_30px_rgba(99,102,241,0.3)]"
                >
                  <Server size={40} />
                </motion.div>
                <h3 className="text-2xl font-bold mb-4">FastAPI Core</h3>
                <div className="grid grid-cols-2 gap-3 text-[10px] font-mono text-gray-400">
                  <div className="bg-white/5 border border-white/10 rounded-lg p-3 group-hover:border-indigo-500/30 transition-colors">SESSION AUTH</div>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-3 group-hover:border-indigo-500/30 transition-colors">QUERY REWRITE</div>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-3 group-hover:border-indigo-500/30 transition-colors">SSE STREAM</div>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-3 group-hover:border-indigo-500/30 transition-colors">RATE LIMIT</div>
                </div>
              </div>
            </ArchitectureNode>

            {/* Services Node */}
            <div className="space-y-6">
              {SERVICES.map((service, i) => (
                <ArchitectureNode
                  key={i}
                  initialX={20}
                  delay={i * 0.1}
                  className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-5"
                >
                  <motion.div
                    whileHover={shouldReduceMotion ? {} : { scale: [1, 1.08, 1] }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className={`w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center ${service.color} group-hover:scale-110 transition-transform duration-500`}
                  >
                    {service.icon}
                  </motion.div>
                  <div className="text-left">
                    <h4 className="text-sm font-bold">{service.title}</h4>
                    <p className="text-xs text-gray-500">{service.desc}</p>
                  </div>
                </ArchitectureNode>
              ))}
            </div>

          </div>

          {/* Architecture Details */}
          <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {DETAILS.map((detail, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="group"
              >
                <h4 className={`font-bold ${detail.color} mb-3 group-hover:translate-x-1 transition-transform duration-300`}>{detail.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{detail.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});
