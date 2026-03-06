'use client';

import React, { memo, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { useMouseProximity } from '@/hooks/useMouseProximity';

interface EnterpriseTileProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
  index: number;
  className?: string;
}

export const EnterpriseTile = memo(function EnterpriseTile({ icon, title, desc, index, className = "" }: EnterpriseTileProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Mouse position for tilt and light effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);

  // Proximity glow — reads from centralized mouse tracker, zero re-renders
  const proximity = useMouseProximity(cardRef, { maxDistance: 150, disabled: !!shouldReduceMotion });

  const springConfig = { damping: 25, stiffness: 120 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Tilt transforms (max 2 degrees as per requirement)
  const rotateX = useTransform(springY, [-0.5, 0.5], [2, -2]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-2, 2]);

  // Derive glow opacity from proximity MotionValue (no re-renders)
  const glowOpacity = useTransform(proximity, (v: number) => v > 0 ? 1 : 0);
  const glowIntensity = useTransform(proximity, (v: number) => v * 0.15);
  const glowBackground = useTransform(
    glowIntensity,
    (v: number) => `radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(99, 102, 241, ${v}), transparent 80%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || shouldReduceMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1]
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: shouldReduceMotion ? 0 : rotateX,
        rotateY: shouldReduceMotion ? 0 : rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`group relative p-8 rounded-3xl bg-[#0a0a0a]/40 backdrop-blur-md border border-white/10 transition-all duration-300 hover:bg-[#0a0a0a]/80 hover:scale-[1.02] hover:border-white/20 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] min-h-[220px] will-change-transform ${className}`}
    >
      {/* Proximity Glow Effect — driven by MotionValue, zero re-renders */}
      {!shouldReduceMotion && (
        <motion.div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          style={{
            background: glowBackground,
            opacity: glowOpacity,
          }}
        />
      )}

      {/* Enterprise Animated Border Sweep */}
      <div className="absolute inset-0 rounded-3xl pointer-events-none overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div
          className="absolute inset-[-100%] animate-[spin_6s_linear_infinite]"
          style={{
            background: 'conic-gradient(from 0deg, transparent 0 340deg, rgba(99, 102, 241, 0.3) 360deg)',
          }}
        />
        <div className="absolute inset-[1px] bg-[#0a0a0a] rounded-[23px]" />
      </div>

      {/* Content Container */}
      <div className="relative z-10" style={{ transform: shouldReduceMotion ? "none" : "translateZ(30px)" }}>
        {/* Icon Area */}
        <div className="relative w-14 h-14 mb-6 flex items-center justify-center">
          {/* Breathing Glow */}
          <motion.div
            animate={shouldReduceMotion ? {} : {
              opacity: [0.1, 0.2, 0.1],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 bg-indigo-500/40 rounded-2xl blur-2xl"
          />

          {/* Rotating Halo */}
          <div className="absolute inset-[-6px] rounded-2xl border border-indigo-500/10 opacity-20 group-hover:opacity-40 transition-opacity duration-700 animate-[spin_12s_linear_infinite]" />

          {/* Main Icon Container */}
          <motion.div
            animate={isHovered && !shouldReduceMotion ? {
              scale: [1, 1.08, 1],
            } : { scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative w-full h-full rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-indigo-400 group-hover:text-white transition-colors duration-300 overflow-hidden shadow-[inset_0_0_15px_rgba(255,255,255,0.05)]"
          >
            {/* Inner Light Ring (expands on hover) */}
            <div className="absolute inset-0 bg-indigo-500/0 group-hover:bg-indigo-500/10 transition-colors duration-500" />
            <div className="relative z-10">
              {icon}
            </div>
          </motion.div>
        </div>

        <h3 className="text-xl font-bold mb-3 text-white tracking-tight group-hover:text-indigo-300 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-300 transition-colors duration-300">
          {desc}
        </p>
      </div>

      {/* Subtle Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
    </motion.div>
  );
});
