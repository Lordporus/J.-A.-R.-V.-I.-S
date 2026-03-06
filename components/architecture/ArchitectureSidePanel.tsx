'use client';

import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Zap, Info } from 'lucide-react';
import { nodes } from '@/lib/architecture-data';

interface ArchitectureSidePanelProps {
  activeNodeId: string | null;
  onClose: () => void;
}

export default function ArchitectureSidePanel({ activeNodeId, onClose }: ArchitectureSidePanelProps) {
  const node = nodes.find(n => n.id === activeNodeId);

  return (
    <AnimatePresence>
      {node && (
        <motion.div
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute top-0 right-0 bottom-0 w-full md:w-[400px] bg-[#0a0a0a]/95 backdrop-blur-2xl border-l border-white/10 shadow-2xl z-40 overflow-y-auto"
        >
          <div className="p-6 pt-24">
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <div className="flex items-center gap-4 mb-8">
              <div 
                className="p-3 rounded-xl bg-white/5 border border-white/10"
                style={{ color: node.color, boxShadow: `0 0 20px ${node.glow}` }}
              >
                <node.icon size={28} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{node.label.split('\n')[0]}</h2>
                <p className="text-sm font-mono text-gray-400">{node.label.split('\n')[1]?.replace(/[()]/g, '')}</p>
              </div>
            </div>

            <div className="space-y-8">
              <section>
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-2">
                  <Info size={14} /> Role in System
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {node.role}
                </p>
              </section>

              <section>
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-2">
                  <CheckCircle2 size={14} /> Key Decisions
                </h3>
                <ul className="space-y-2">
                  {node.decisions.map((decision, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-300">
                      <span className="text-emerald-500 mt-0.5">•</span>
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-2">
                  <X size={14} /> Alternatives Rejected
                </h3>
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-sm text-red-200/80">
                  {node.alternatives}
                </div>
              </section>

              <section>
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-2">
                  <Zap size={14} /> Performance
                </h3>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-300 font-mono">
                  {node.performance}
                </div>
              </section>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
