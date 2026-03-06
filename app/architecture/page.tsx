'use client';

import { useState } from 'react';
import ArchitectureDiagram from '@/components/architecture/ArchitectureDiagram';
import ArchitectureModeToggle from '@/components/architecture/ArchitectureModeToggle';
import ArchitectureSidePanel from '@/components/architecture/ArchitectureSidePanel';
import { EnterpriseTile } from '@/components/architecture/EnterpriseTile';
import Navbar from '@/components/Navbar';
import { nodes } from '@/lib/architecture-data';

export default function ArchitecturePage() {
  const [mode, setMode] = useState<'general' | 'realtime'>('general');
  const [activeNode, setActiveNode] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-purple-500/30">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
            J.A.R.V.I.S System <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Architecture</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-12">
            An engineering-grade visualization of our dual-intelligence AI pipeline. Designed for sub-second latency, infinite scalability, and real-time knowledge retrieval.
          </p>
          
          <ArchitectureModeToggle mode={mode} setMode={setMode} />
        </div>
      </section>

      {/* Diagram Section */}
      <section className="w-full h-[600px] md:h-[800px] relative border-y border-white/10 bg-[#050505] overflow-hidden">
        <ArchitectureDiagram activeNode={activeNode} setActiveNode={setActiveNode} mode={mode} />
        <ArchitectureSidePanel activeNodeId={activeNode} onClose={() => setActiveNode(null)} />
      </section>

      {/* Detailed Nodes Section */}
      <section className="max-w-6xl mx-auto px-6 py-32 space-y-16">
        {nodes.map((node, index) => {
          const isEven = index % 2 === 0;
          return (
            <EnterpriseTile 
              key={node.id} 
              node={node} 
              index={index} 
              isActive={activeNode === node.id} 
              onClick={() => setActiveNode(node.id)} 
              isEven={isEven} 
            />
          );
        })}
      </section>
    </main>
  );
}
