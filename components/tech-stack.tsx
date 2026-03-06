import { AnimatedSection } from './ui/animated-section';
import { GlassCard } from './ui/glass-card';
import { Server, Cpu, Search, Database, Brain, Volume2, MonitorPlay, Zap } from 'lucide-react';

export function TechStack() {
  const stack = [
    { name: 'FastAPI', role: 'Backend Framework', color: 'text-indigo-400', icon: Server },
    { name: 'Groq', role: 'LLM Inference', color: 'text-purple-400', icon: Cpu },
    { name: 'Tavily', role: 'Search API', color: 'text-blue-400', icon: Search },
    { name: 'FAISS', role: 'Vector Store', color: 'text-violet-400', icon: Database },
    { name: 'HuggingFace', role: 'Embeddings', color: 'text-fuchsia-400', icon: Brain },
    { name: 'Edge TTS', role: 'Voice Synthesis', color: 'text-pink-400', icon: Volume2 },
    { name: 'Vanilla JS/WebGL', role: 'Frontend UI', color: 'text-sky-400', icon: MonitorPlay },
    { name: 'Uvicorn', role: 'ASGI Server', color: 'text-indigo-300', icon: Zap },
  ];

  return (
    <AnimatedSection className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            The Technology Stack
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            Chosen for speed, reliability, and local control.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {stack.map((tech, i) => {
            const Icon = tech.icon;
            return (
              <GlassCard key={i} delay={i * 0.05} className="p-6 text-center flex flex-col items-center justify-center aspect-square">
                <div className={`mb-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${tech.color}`}>
                  <Icon className="w-10 h-10" />
                </div>
                <h3 className={`text-xl font-bold mb-2 ${tech.color}`}>{tech.name}</h3>
                <p className="text-xs text-gray-400 uppercase tracking-wider">{tech.role}</p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
