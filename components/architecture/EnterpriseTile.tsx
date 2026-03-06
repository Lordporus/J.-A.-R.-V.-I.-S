'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useInView, animate } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface EnterpriseTileProps {
  node: {
    id: string;
    label: string;
    icon: LucideIcon;
    color: string;
    glow: string;
    category: string;
    role: string;
    decisions: string[];
    performance: string;
  };
  index: number;
  isActive: boolean;
  onClick: () => void;
  isEven: boolean;
}

function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  // Extract number from string (e.g., "< 0.8s", "~150ms", "800+ tokens")
  const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  const prefix = match ? match[1] : "";
  const targetNumber = match ? parseFloat(match[2]) : null;
  const suffix = match ? match[3] : value;

  React.useEffect(() => {
    if (inView && targetNumber !== null && ref.current) {
      const isDecimal = targetNumber % 1 !== 0 || value.includes('.');
      const controls = animate(0, targetNumber, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (v) => {
          if (ref.current) {
            ref.current.textContent = isDecimal ? v.toFixed(1) : Math.round(v).toString();
          }
        }
      });
      return controls.stop;
    }
  }, [inView, targetNumber, value]);

  if (targetNumber === null) {
    return <span>{value}</span>;
  }

  return (
    <span>
      {prefix}<span ref={ref}>0</span>{suffix}
    </span>
  );
}

export function EnterpriseTile({ node, index, isActive, onClick, isEven }: EnterpriseTileProps) {
  const tileRef = useRef<HTMLDivElement>(null);
  
  // 3D Tilt setup
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });
  
  // Max tilt 4 degrees
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-4, 4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tileRef.current) return;
    const rect = tileRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={tileRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1, type: "spring", bounce: 0.3 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 2000,
      }}
      className={`relative flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-12 items-center p-6 md:p-8 rounded-3xl bg-[#0a0a0a]/40 backdrop-blur-xl border transition-colors duration-500 cursor-pointer group ${isActive ? 'border-white/30 bg-[#0a0a0a]/80' : 'border-white/10 hover:border-white/20'}`}
    >
      {/* Border Energy Sweep (Hover Only) */}
      <div 
        className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 overflow-hidden"
        style={{
          padding: '1px',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      >
        <div 
          className="absolute inset-[-100%] animate-[spin_4s_linear_infinite]" 
          style={{ background: `conic-gradient(from 0deg, transparent 0 340deg, ${node.color} 360deg)` }} 
        />
      </div>

      {/* Active Glow */}
      <div 
        className={`absolute inset-0 rounded-3xl transition-opacity duration-700 pointer-events-none z-0 ${isActive ? 'opacity-20' : 'opacity-0'}`}
        style={{ background: `radial-gradient(circle at center, ${node.color}, transparent 70%)` }}
      />

      {/* Visual Side */}
      <div 
        className="w-full md:w-1/2 aspect-video relative rounded-2xl border border-white/10 bg-[#050505] overflow-hidden flex items-center justify-center z-10"
        style={{ transform: "translateZ(30px)" }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:2rem_2rem]" />
        
        {/* Icon Micro Pulse */}
        <motion.div 
          className="relative p-6 rounded-2xl bg-black/50 border border-white/10 backdrop-blur-xl"
          animate={{ 
            boxShadow: [
              `0 0 20px ${node.glow}`, 
              `0 0 40px ${node.glow}`, 
              `0 0 20px ${node.glow}`
            ],
            opacity: [0.8, 1, 0.8]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <node.icon size={48} style={{ color: node.color }} strokeWidth={1.5} />
        </motion.div>
      </div>

      {/* Content Side */}
      <div className="w-full md:w-1/2 space-y-6 z-10" style={{ transform: "translateZ(40px)" }}>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-400 uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: node.color }} />
          {node.category} subsystem
        </div>
        
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          {node.label.split('\n')[0]}
        </h2>
        
        <p className="text-gray-400 text-lg leading-relaxed">
          {node.role}. {node.decisions.join('. ')}.
        </p>

        <div className="grid grid-cols-2 gap-4 pt-4">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 relative overflow-hidden group/box">
            <div className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-2">Performance</div>
            <div className="font-mono text-sm text-emerald-400">
              <AnimatedCounter value={node.performance} />
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 relative overflow-hidden">
            <div className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-2">Tech Stack</div>
            <div className="font-mono text-sm text-gray-300">{node.label.split('\n')[1]?.replace(/[()]/g, '') || node.category}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
