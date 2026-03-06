import { Monitor, Shield, Cpu, Network, Database, Search, Zap, Activity, Volume2, HardDrive, Key, FileText, Layers } from 'lucide-react';

export const nodes = [
  { 
    id: 'user', label: 'Client Interface\n(Next.js)', icon: Monitor, x: 8, y: 50, color: '#60A5FA', glow: 'rgba(96, 165, 250, 0.4)',
    category: 'core',
    role: 'Frontend Application',
    decisions: ['App Router for RSC', 'Framer Motion for animations', 'TailwindCSS for styling'],
    alternatives: 'React SPA (rejected due to SEO and initial load time)',
    performance: 'First Contentful Paint < 0.8s'
  },
  { 
    id: 'auth', label: 'Auth Layer\n(Session+bcrypt)', icon: Shield, x: 22, y: 50, color: '#F472B6', glow: 'rgba(244, 114, 182, 0.4)',
    category: 'core',
    role: 'Security & Identity',
    decisions: ['Stateless JWT sessions', 'bcrypt for password hashing', 'HttpOnly cookies'],
    alternatives: 'NextAuth.js (rejected for custom FastAPI backend integration)',
    performance: 'Auth verification < 10ms'
  },
  { 
    id: 'core', label: 'J.A.R.V.I.S Core\n(FastAPI)', icon: Cpu, x: 36, y: 50, color: '#A78BFA', glow: 'rgba(167, 139, 250, 0.4)',
    category: 'core',
    role: 'Primary API Gateway',
    decisions: ['Async Python', 'Pydantic validation', 'Dependency Injection'],
    alternatives: 'Express.js (rejected due to Python AI ecosystem)',
    performance: 'Request overhead < 5ms'
  },
  { 
    id: 'session', label: 'Session Manager\n(Redis)', icon: Key, x: 36, y: 25, color: '#EF4444', glow: 'rgba(239, 68, 68, 0.4)',
    category: 'core',
    role: 'State Management',
    decisions: ['In-memory caching', 'Pub/Sub for realtime events'],
    alternatives: 'PostgreSQL (rejected for high-frequency state updates)',
    performance: 'Read/Write < 1ms'
  },
  { 
    id: 'orchestration', label: 'Orchestration\n(LangChain)', icon: Network, x: 50, y: 50, color: '#C084FC', glow: 'rgba(192, 132, 252, 0.4)',
    category: 'core',
    role: 'Agentic Workflow Manager',
    decisions: ['Custom agent loops', 'Tool calling abstraction'],
    alternatives: 'LlamaIndex (rejected for need of lower-level control)',
    performance: 'Routing latency < 15ms'
  },
  { 
    id: 'rewrite', label: 'Query Rewrite\n(LLM)', icon: FileText, x: 64, y: 20, color: '#FBBF24', glow: 'rgba(251, 191, 36, 0.4)',
    category: 'vector',
    role: 'Intent Optimization',
    decisions: ['Zero-shot prompt optimization', 'Contextual expansion'],
    alternatives: 'Keyword extraction (rejected for poor semantic recall)',
    performance: 'Rewrite latency ~150ms'
  },
  { 
    id: 'embedding', label: 'Embedding\n(MiniLM)', icon: Layers, x: 78, y: 20, color: '#38BDF8', glow: 'rgba(56, 189, 248, 0.4)',
    category: 'vector',
    role: 'Vectorization',
    decisions: ['all-MiniLM-L6-v2 model', 'ONNX runtime'],
    alternatives: 'OpenAI text-embedding-3 (rejected for cost and latency)',
    performance: 'Embedding generation < 20ms'
  },
  { 
    id: 'faiss', label: 'Vector Store\n(FAISS)', icon: Database, x: 92, y: 20, color: '#2DD4BF', glow: 'rgba(45, 212, 191, 0.4)',
    category: 'vector',
    role: 'Semantic Memory',
    decisions: ['HNSW index', 'In-memory with disk backup'],
    alternatives: 'Pinecone (rejected for local control and zero network latency)',
    performance: 'Similarity search < 2ms'
  },
  { 
    id: 'tavily', label: 'Realtime Search\n(Tavily)', icon: Search, x: 92, y: 38, color: '#34D399', glow: 'rgba(52, 211, 153, 0.4)',
    category: 'realtime',
    role: 'Live Knowledge Retrieval',
    decisions: ['Tavily Search API', 'Parallel execution with vector search'],
    alternatives: 'Google Custom Search (rejected for lack of LLM-optimized results)',
    performance: 'Search latency ~800ms'
  },
  { 
    id: 'groq', label: 'LLM Engine\n(Groq)', icon: Zap, x: 92, y: 56, color: '#F97316', glow: 'rgba(249, 115, 22, 0.4)',
    category: 'llm',
    role: 'Core Inference',
    decisions: ['Llama 3 70B', 'Groq LPU hardware'],
    alternatives: 'OpenAI GPT-4o (rejected for latency requirements)',
    performance: '800+ tokens per second'
  },
  { 
    id: 'sse', label: 'SSE Streaming\n(FastAPI)', icon: Activity, x: 92, y: 74, color: '#22D3EE', glow: 'rgba(34, 211, 238, 0.4)',
    category: 'output',
    role: 'Realtime Client Updates',
    decisions: ['Server-Sent Events', 'Chunked transfer encoding'],
    alternatives: 'WebSockets (rejected for simpler unidirectional text flow)',
    performance: 'TTFT < 200ms'
  },
  { 
    id: 'tts', label: 'TTS Engine\n(Edge TTS)', icon: Volume2, x: 78, y: 90, color: '#818CF8', glow: 'rgba(129, 140, 248, 0.4)',
    category: 'output',
    role: 'Voice Synthesis',
    decisions: ['Microsoft Edge TTS', 'Streamed audio chunks'],
    alternatives: 'ElevenLabs (rejected for cost at scale)',
    performance: 'Audio TTFT < 400ms'
  },
  { 
    id: 'disk', label: 'Disk Persistence\n(PostgreSQL)', icon: HardDrive, x: 64, y: 90, color: '#94A3B8', glow: 'rgba(148, 163, 184, 0.4)',
    category: 'storage',
    role: 'Long-term Storage',
    decisions: ['Asyncpg driver', 'JSONB for flexible metadata'],
    alternatives: 'MongoDB (rejected for lack of strict relational integrity where needed)',
    performance: 'Write latency < 10ms'
  }
];

export const connections = [
  { from: 'user', to: 'auth', gradient: 'grad-blue-pink' },
  { from: 'auth', to: 'core', gradient: 'grad-pink-purple' },
  { from: 'core', to: 'session', gradient: 'grad-purple-red' },
  { from: 'core', to: 'orchestration', gradient: 'grad-purple-purple' },
  
  // Vector Branch
  { from: 'orchestration', to: 'rewrite', gradient: 'grad-purple-yellow' },
  { from: 'rewrite', to: 'embedding', gradient: 'grad-yellow-blue' },
  { from: 'embedding', to: 'faiss', gradient: 'grad-blue-teal' },
  
  // Realtime Branch
  { from: 'orchestration', to: 'tavily', gradient: 'grad-purple-green', category: 'realtime' },
  
  // LLM Branch
  { from: 'orchestration', to: 'groq', gradient: 'grad-purple-orange' },
  
  // Output Branches (from Groq/Orchestration)
  { from: 'groq', to: 'sse', gradient: 'grad-orange-cyan' },
  { from: 'groq', to: 'tts', gradient: 'grad-orange-indigo' },
  
  // Storage Branch
  { from: 'orchestration', to: 'disk', gradient: 'grad-purple-slate' }
];
