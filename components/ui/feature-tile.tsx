'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface FeatureTileProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
  index: number;
}

export function FeatureTile({ icon, title, desc, index }: FeatureTileProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Mouse position for tilt and light effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 100 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Tilt transforms (max 4 degrees)
  const rotateX = useTransform(springY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4, 4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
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
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.1, 
        ease: [0.16, 1, 0.3, 1] 
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative p-8 rounded-3xl bg-[#0a0a0a]/40 backdrop-blur-xl border border-white/10 transition-all duration-500 hover:bg-[#0a0a0a]/60 hover:-translate-y-1 hover:scale-[1.02] hover:border-white/20"
    >
      {/* Enterprise Animated Border Sweep */}
      <div className="absolute inset-0 rounded-3xl pointer-events-none overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div 
          className="absolute inset-[-100%] animate-[spin_4s_linear_infinite]"
          style={{
            background: 'conic-gradient(from 0deg, transparent 0 340deg, rgba(99, 102, 241, 0.4) 360deg)',
          }}
        />
        <div className="absolute inset-[1px] bg-[#0a0a0a] rounded-[23px]" />
      </div>

      {/* Content Container */}
      <div className="relative z-10" style={{ transform: "translateZ(20px)" }}>
        {/* Icon Area */}
        <div className="relative w-14 h-14 mb-6 flex items-center justify-center">
          {/* Breathing Glow */}
          <motion.div
            animate={{
              opacity: [0.1, 0.2, 0.1],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 bg-indigo-500 rounded-2xl blur-xl"
          />
          
          {/* Rotating Halo */}
          <div className="absolute inset-[-4px] rounded-2xl border border-indigo-500/20 opacity-20 group-hover:opacity-40 transition-opacity duration-500 animate-[spin_10s_linear_infinite]" />
          
          {/* Main Icon Container */}
          <div className="relative w-full h-full rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-indigo-400 group-hover:text-white transition-colors duration-300 overflow-hidden">
             {/* Inner Light Ring (expands on hover) */}
             <div className="absolute inset-0 bg-indigo-500/0 group-hover:bg-indigo-500/5 transition-colors duration-500" />
             <div className="relative z-10">
               {icon}
             </div>
          </div>
        </div>

        <h3 className="text-xl font-bold mb-3 text-white tracking-tight group-hover:text-indigo-300 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-300 transition-colors duration-300">
          {desc}
        </p>
      </div>

      {/* Subtle Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
}
