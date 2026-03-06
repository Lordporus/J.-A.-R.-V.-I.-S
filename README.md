# J.A.R.V.I.S — Your Personal AI Assistant Reimagined

## Overview

J.A.R.V.I.S is a production-grade AI assistant showcase website built to demonstrate a full-stack intelligence engine featuring RAG (Retrieval-Augmented Generation), real-time web search, voice synthesis, and enterprise-level architecture.

This project serves as a freelance-ready portfolio piece and client demonstration platform highlighting modern frontend engineering, interactive UI design, and AI system architecture.

---

## Live Demo

Vercel Deployment Link:

```
Add your Vercel URL here
```

---

## Features

- **Cinematic Boot Sequence** — Terminal-style startup animation with character-by-character typing
- **Interactive Architecture Diagram** — 3D-perspective nodes with animated SVG data flow connections
- **Live Chat Demo** — Typewriter-animated AI response simulation inside a mock browser window
- **Production-Grade Reliability Card** — 3D tilt card with proximity-aware glow showcasing system hardening features
- **WebGL Animated Orb** — GPU-accelerated gradient orb background in the hero section
- **Particle Cursor Trail** — Canvas-based particle system following mouse movement
- **Infinite Tech Stack Marquee** — Auto-scrolling technology strip with hover-reveal interactions
- **Scroll-Linked Animations** — Parallax background gradients and viewport-triggered section entrances
- **Magnetic Hover Buttons** — Cursor-attraction effect on CTA buttons
- **Accessibility-First** — Full `prefers-reduced-motion` support across all animated components
- **Responsive Design** — Optimized for desktop, tablet, and mobile viewports
- **Dedicated Architecture Page** — Deep-dive `/architecture` route with interactive diagram and side panel

---

## Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| Next.js 15 | React meta-framework (App Router) |
| React 19 | UI component library |
| TypeScript 5.9 | Type-safe development |
| Tailwind CSS 4 | Utility-first styling |
| Framer Motion | Animations & scroll-linked transforms |
| Lucide React | Icon library |
| Three.js + R3F | WebGL capabilities |

### Fonts

- **Inter** — Body text
- **Space Grotesk** — Display headings

### Backend (AI Assistant — documented, not served by this site)

| Technology | Purpose |
|---|---|
| FastAPI | High-performance Python backend |
| Groq Llama 3.3 70B | Ultra-low latency LLM inference |
| FAISS | Local vector database for RAG |
| LangChain | LLM orchestration |
| Tavily | Real-time web search API |
| Edge TTS | Text-to-speech synthesis |
| Redis | Session caching |
| PostgreSQL | Persistent storage |

### Hosting

- **Vercel** (recommended)
- Docker standalone supported

---

## Project Structure

```
j.a.r.v.i.s-showcase/
│
├── app/
│   ├── layout.tsx              # Root layout (fonts, metadata, global wrappers)
│   ├── page.tsx                # Homepage (composes all sections)
│   ├── globals.css             # Theme tokens, utility classes, animations
│   └── architecture/
│       └── page.tsx            # Dedicated architecture explorer page
│
├── components/
│   ├── hero.tsx                # Hero section + floating terminal mockup
│   ├── overview.tsx            # Intelligence layer overview grid
│   ├── architecture.tsx        # System architecture diagram
│   ├── features.tsx            # Feature breakdown grid (7 tiles)
│   ├── production-grade.tsx    # 3D reliability card
│   ├── demo.tsx                # Chat demo with typewriter animation
│   ├── cta.tsx                 # Call to action section
│   ├── footer.tsx              # Footer with social links
│   ├── tech-stack-strip.tsx    # Scrolling tech marquee
│   ├── ParticleCursor.tsx      # Canvas particle cursor effect
│   ├── HeroOrbBackground.tsx   # WebGL gradient orb
│   ├── SystemBootLoader.tsx    # Boot sequence overlay
│   ├── ui/                     # Shared UI primitives
│   │   ├── enterprise-tile.tsx
│   │   ├── magnetic-button.tsx
│   │   ├── glass-card.tsx
│   │   ├── animated-section.tsx
│   │   └── sequential-typewriter.tsx
│   └── architecture/           # Architecture page sub-components
│
├── hooks/                      # Custom React hooks
├── lib/                        # Utility functions
├── next.config.ts              # Next.js configuration
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── DOCUMENTATION.md            # Full product documentation
└── README.md
```

---

## Installation (Local Development)

Clone the repository:

```bash
git clone https://github.com/Lordporus/j.a.r.v.i.s-showcase.git
```

Navigate to the project folder:

```bash
cd j.a.r.v.i.s-showcase
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open in your browser:

```
http://localhost:3000
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Run production server |
| `npm run lint` | Lint the codebase |
| `npm run clean` | Clean build artifacts |

---

## Deployment

This project deploys seamlessly on **Vercel**:

1. Push the repository to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Next.js — no configuration needed
4. Deploy

Also compatible with:

- **Netlify** (with Next.js adapter)
- **Docker** (standalone output enabled via `next.config.ts`)
- **Self-hosted Node.js**

---

## Author

**Porus**  
Full-Stack AI Engineer & Freelance Developer

- GitHub: [github.com/Lordporus](https://github.com/Lordporus)
- LinkedIn: [linkedin.com/in/purushottam-kumar-773a59219](https://www.linkedin.com/in/purushottam-kumar-773a59219/)
- Email: [buildporus@gmail.com](mailto:buildporus@gmail.com)

---

## License

This project is created for portfolio and demonstration purposes.
