'use client';

import React, { memo, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { useMouseProximity } from '@/hooks/useMouseProximity';

const PRODUCTION_POINTS = [
  'Multi-key fallback for LLM APIs',
  'Rate limit safety & request throttling',
  'Secure session cookie authentication',
  'Automatic session trimming to prevent context overflow',
  'Disk persistence for vectors and chat history',
  'Clean modular architecture (Routers, Services, Core)',
  'Zero dependency on managed cloud vector databases',
];

export const ProductionGrade = memo(function ProductionGrade() {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Proximity glow — reads from centralized mouse tracker, zero re-renders
  const proximity = useMouseProximity(cardRef, { maxDistance: 150, disabled: !!shouldReduceMotion });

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
    if (!cardRef.current || shouldReduceMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section className="py-32 relative z-10 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
          style={{
            rotateX: shouldReduceMotion ? 0 : rotateX,
            rotateY: shouldReduceMotion ? 0 : rotateY,
            transformStyle: "preserve-3d",
          }}
          whileHover={shouldReduceMotion ? {} : { scale: 1.01 }}
          className="max-w-5xl mx-auto group relative p-1 md:p-px rounded-[3rem] bg-gradient-to-b from-indigo-500/20 to-transparent will-change-transform transition-shadow duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
        >
          <div className="relative rounded-[2.9rem] bg-[#0a0a0a]/90 backdrop-blur-md p-8 md:p-16 overflow-hidden">
            {/* Proximity Glow — driven by MotionValue, zero re-renders */}
            {!shouldReduceMotion && (
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: glowBackground,
                  opacity: glowOpacity,
                }}
              />
            )}

            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row gap-16 items-center" style={{ transform: shouldReduceMotion ? "none" : "translateZ(20px)" }}>
              <div className="flex-1">
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-6"
                >
                  Reliability
                </motion.div>
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 tracking-tight">
                  Why This Is <br />
                  <span className="text-gradient">Production-Grade</span>
                </h2>
                <p className="text-lg text-gray-400 mb-8 leading-relaxed font-light">
                  J.A.R.V.I.S isn&apos;t just a prototype script. It&apos;s built with the resilience and architecture required for real-world deployment.
                </p>
              </div>

              <div className="flex-[1.2] w-full">
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {PRODUCTION_POINTS.map((point, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-start gap-4 group/item will-change-transform"
                    >
                      <motion.div
                        whileHover={shouldReduceMotion ? {} : { scale: [1, 1.08, 1] }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="mt-1 w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 group-hover/item:bg-emerald-500/20 transition-colors"
                      >
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      </motion.div>
                      <span className="text-gray-300 text-sm leading-relaxed group-hover/item:text-white transition-colors">{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
});
