'use client';

import React, { memo, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useMouseProximity } from '@/hooks/useMouseProximity';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverEffect?: boolean;
  delay?: number;
}

export const GlassCard = memo(function GlassCard({ children, className, hoverEffect = true, delay = 0 }: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Proximity glow — reads from centralized mouse tracker, zero re-renders
  const proximity = useMouseProximity(cardRef, { maxDistance: 150, disabled: !!shouldReduceMotion || !hoverEffect });

  const springConfig = { damping: 25, stiffness: 120 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(springY, [-0.5, 0.5], [2, -2]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-2, 2]);

  // Derive glow styles from proximity MotionValue (no re-renders)
  const glowOpacity = useTransform(proximity, (v: number) => v > 0 ? 1 : 0);
  const glowBackground = useTransform(
    proximity,
    (v: number) => `radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255, 255, 255, ${v * 0.05}), transparent 80%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || shouldReduceMotion || !hoverEffect) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: shouldReduceMotion ? 0 : rotateX,
        rotateY: shouldReduceMotion ? 0 : rotateY,
        transformStyle: "preserve-3d",
      }}
      whileHover={hoverEffect && !shouldReduceMotion ? { scale: 1.02 } : {}}
      className={cn(
        'glass-panel rounded-2xl p-6 relative overflow-hidden group will-change-transform transition-shadow duration-300',
        hoverEffect && 'hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:border-white/20',
        className
      )}
    >
      {/* Proximity Glow — driven by MotionValue, zero re-renders */}
      {!shouldReduceMotion && hoverEffect && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: glowBackground,
            opacity: glowOpacity,
          }}
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div className="relative z-10" style={{ transform: shouldReduceMotion ? "none" : "translateZ(20px)" }}>
        {children}
      </div>
    </motion.div>
  );
});
