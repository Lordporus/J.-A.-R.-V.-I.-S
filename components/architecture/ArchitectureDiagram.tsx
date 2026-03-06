'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { nodes, connections } from '@/lib/architecture-data';

interface ArchitectureDiagramProps {
  activeNode: string | null;
  setActiveNode: (id: string | null) => void;
  mode: 'general' | 'realtime';
}

export default function ArchitectureDiagram({ activeNode, setActiveNode, mode }: ArchitectureDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };

    window.addEventListener('resize', updateDimensions);
    setTimeout(updateDimensions, 50);

    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const createPath = (startX: number, startY: number, endX: number, endY: number) => {
    const dx = endX - startX;
    const dy = endY - startY;
    
    if (Math.abs(dy) > Math.abs(dx)) {
      const controlPointY1 = startY + dy * 0.5;
      const controlPointY2 = startY + dy * 0.5;
      return `M ${startX} ${startY} C ${startX} ${controlPointY1}, ${endX} ${controlPointY2}, ${endX} ${endY}`;
    } else {
      const controlPointX1 = startX + dx * 0.5;
      const controlPointX2 = startX + dx * 0.5;
      return `M ${startX} ${startY} C ${controlPointX1} ${startY}, ${controlPointX2} ${endY}, ${endX} ${endY}`;
    }
  };

  const isNodeActiveOrHovered = (id: string) => {
    if (activeNode === id) return true;
    if (hoveredNode === id) return true;
    if (!activeNode && !hoveredNode) return true;
    return false;
  };

  const isConnectionActive = (conn: any) => {
    if (mode === 'general' && conn.category === 'realtime') return false;
    if (mode === 'realtime' && conn.category === 'realtime') return true;
    
    if (!activeNode && !hoveredNode) {
      return mode === 'general' ? conn.category !== 'realtime' : true;
    }
    
    const target = activeNode || hoveredNode;
    return conn.from === target || conn.to === target;
  };

  return (
    <div ref={containerRef} className="w-full h-full relative font-sans">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_40%,transparent_100%)]" />

      {dimensions.width > 0 && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <defs>
            <linearGradient id="grad-blue-pink" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#60A5FA" /><stop offset="100%" stopColor="#F472B6" /></linearGradient>
            <linearGradient id="grad-pink-purple" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#F472B6" /><stop offset="100%" stopColor="#A78BFA" /></linearGradient>
            <linearGradient id="grad-purple-red" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#A78BFA" /><stop offset="100%" stopColor="#EF4444" /></linearGradient>
            <linearGradient id="grad-purple-purple" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#A78BFA" /><stop offset="100%" stopColor="#C084FC" /></linearGradient>
            <linearGradient id="grad-purple-yellow" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stopColor="#C084FC" /><stop offset="100%" stopColor="#FBBF24" /></linearGradient>
            <linearGradient id="grad-yellow-blue" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#FBBF24" /><stop offset="100%" stopColor="#38BDF8" /></linearGradient>
            <linearGradient id="grad-blue-teal" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#38BDF8" /><stop offset="100%" stopColor="#2DD4BF" /></linearGradient>
            <linearGradient id="grad-purple-green" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stopColor="#C084FC" /><stop offset="100%" stopColor="#34D399" /></linearGradient>
            <linearGradient id="grad-purple-orange" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#C084FC" /><stop offset="100%" stopColor="#F97316" /></linearGradient>
            <linearGradient id="grad-orange-cyan" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#F97316" /><stop offset="100%" stopColor="#22D3EE" /></linearGradient>
            <linearGradient id="grad-orange-indigo" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#F97316" /><stop offset="100%" stopColor="#818CF8" /></linearGradient>
            <linearGradient id="grad-purple-slate" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#C084FC" /><stop offset="100%" stopColor="#94A3B8" /></linearGradient>
          </defs>

          {connections.map((conn) => {
            const fromNode = nodes.find(n => n.id === conn.from)!;
            const toNode = nodes.find(n => n.id === conn.to)!;
            
            const startX = (fromNode.x / 100) * dimensions.width;
            const startY = (fromNode.y / 100) * dimensions.height;
            const endX = (toNode.x / 100) * dimensions.width;
            const endY = (toNode.y / 100) * dimensions.height;

            const path = createPath(startX, startY, endX, endY);
            const active = isConnectionActive(conn);
            const opacity = active ? 0.8 : 0.1;

            return (
              <g key={`${conn.from}-${conn.to}`} className="transition-opacity duration-500" style={{ opacity }}>
                <path d={path} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                {active && (
                  <motion.path
                    d={path}
                    fill="none"
                    stroke={`url(#${conn.gradient})`}
                    strokeWidth="2"
                    strokeDasharray="8 8"
                    initial={{ strokeDashoffset: 0 }}
                    animate={{ strokeDashoffset: -32 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  />
                )}
                {active && (
                  <>
                    <circle r="4" fill="#fff" filter="drop-shadow(0 0 6px rgba(255,255,255,0.8))">
                      <animateMotion dur="2.5s" repeatCount="indefinite" path={path} />
                    </circle>
                    <circle r="2" fill="#fff">
                      <animateMotion dur="1.8s" repeatCount="indefinite" path={path} begin="1s" />
                    </circle>
                  </>
                )}
              </g>
            );
          })}
        </svg>
      )}

      {dimensions.width > 0 && nodes.map((node, i) => {
        const px = (node.x / 100) * dimensions.width;
        const py = (node.y / 100) * dimensions.height;
        const active = isNodeActiveOrHovered(node.id);
        const isRealtimeNode = node.category === 'realtime';
        const isDimmedByMode = mode === 'general' && isRealtimeNode;
        const finalOpacity = isDimmedByMode ? 0.2 : (active ? 1 : 0.3);

        return (
          <motion.div
            key={node.id}
            className="absolute flex flex-col items-center justify-center w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 shadow-2xl z-10 cursor-pointer group"
            style={{ left: px, top: py, x: "-50%", y: "-50%" }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: finalOpacity, 
              scale: active && !isDimmedByMode ? 1.05 : 1,
              borderColor: active && !isDimmedByMode ? node.color : 'rgba(255,255,255,0.1)',
              boxShadow: active && !isDimmedByMode ? `0 0 30px ${node.glow}` : '0 20px 40px rgba(0,0,0,0.4)'
            }}
            transition={{ duration: 0.4, type: 'spring' }}
            onMouseEnter={() => setHoveredNode(node.id)}
            onMouseLeave={() => setHoveredNode(null)}
            onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
          >
            <div 
              className={`absolute inset-0 rounded-2xl transition-opacity duration-500 ${active && !isDimmedByMode ? 'opacity-20' : 'opacity-0'}`}
              style={{ background: `radial-gradient(circle at center, ${node.color}, transparent 70%)` }}
            />
            <div 
              className="relative p-3 rounded-xl bg-white/5 mb-2 border border-white/5 transition-colors duration-300"
              style={{ color: node.color, boxShadow: active && !isDimmedByMode ? `0 0 20px ${node.glow}` : 'none' }}
            >
              <node.icon size={24} strokeWidth={1.5} />
            </div>
            <span className="relative text-[9px] md:text-[10px] font-mono text-gray-400 transition-colors text-center px-1 whitespace-pre-line leading-tight">
              {node.label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
