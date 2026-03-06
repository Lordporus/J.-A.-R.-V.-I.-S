# J.A.R.V.I.S — Product Documentation

> **Version:** 2.0  
> **Stack:** Next.js 15 · FastAPI · Groq Llama 3.3 70B · FAISS · Tailwind CSS 4

---

## 1. Product Introduction

**J.A.R.V.I.S** (Just A Rather Very Intelligent System) is a production-grade AI assistant showcase website. It serves as a high-fidelity marketing and technical demonstration site for an AI intelligence engine built on FastAPI, Groq inference, FAISS vector storage, Tavily web search, and Edge TTS.

The website solves a critical portfolio problem: **how to present a complex AI engineering project in a way that feels premium, enterprise-grade, and immediately impressive** — conveying both technical depth and visual polish to potential clients, employers, and collaborators.

---

## 2. Target Users

| Audience | Purpose |
|---|---|
| **Potential Clients** | Evaluate the technical capability and design quality of the developer |
| **Recruiters & Hiring Managers** | Assess full-stack AI engineering proficiency |
| **Technical Collaborators** | Understand system architecture before contributing |
| **Developers** | Clone and run the AI assistant locally via the open-source repository |

---

## 3. Key Features

### 3.1 Cinematic Boot Sequence
A full-screen terminal simulation runs on first page load, typing out each initialization step (FAISS connection, Groq loading, FastAPI startup) character by character before revealing the main website. Respects `prefers-reduced-motion` and only plays once per session via `sessionStorage`.

### 3.2 Hero Section with WebGL Orb
A large animated gradient orb (`HeroOrbBackground`) renders behind the hero text, producing a futuristic ambient glow. The hero includes smooth entrance animations and two CTAs: **View Architecture** (navigates to `/architecture`) and **Explore Features** (smooth scrolls to the feature grid).

### 3.3 Intelligence Layer Overview
A 2×2 grid of enterprise-styled tiles presents the four core intelligence capabilities: Dual Intelligence Modes, Local Vector Database, Voice I/O & WebGL, and Real-time Web Search.

### 3.4 Interactive System Architecture
A three-column visual architecture diagram with animated SVG connection lines shows the Frontend → FastAPI Core → External Services flow. Nodes feature 3D perspective tilt on mouse hover. A detail row beneath explains the RAG Pipeline, Multi-Key Failover, SSE Streaming, and Disk Persistence subsystems.

### 3.5 Feature Breakdown Grid
A responsive 3-column grid of seven enterprise tiles covering: Dual Chat Modes, Document Upload Pipeline, FAISS Vector Persistence, TTS with WebGL Orb, Session Auth, Memory Safety Controls, and Real-time Web Search.

### 3.6 Scrolling Tech Stack Strip
An infinitely scrolling horizontal marquee displays the technology stack (Next.js 15, FastAPI, Groq LPU, FAISS, LangChain, Redis, PostgreSQL, Tavily, Edge TTS, Tailwind CSS) with hover-activated reveal animations.

### 3.7 Production-Grade Reliability Card
A 3D-perspective card with proximity-aware glow explains seven production reliability features via an animated checklist (multi-key fallback, rate limiting, session auth, context trimming, disk persistence, clean architecture, zero cloud dependency).

### 3.8 Live Chat Demo ("See It In Action")
A mock browser window with a chat interface. A sequential typewriter animation types out a realistic AI assistant response demonstrating the system's architecture explanation. Uses `useInView` intersection detection to replay the animation when re-entering the viewport.

### 3.9 Call to Action
A full-width section with magnetic hover buttons linking to the GitHub repository and local run instructions, featuring a sweeping light beam animation.

### 3.10 Dedicated Architecture Page
A separate route (`/architecture`) with an interactive architecture diagram, mode toggle, and expandable side panel for deeper technical exploration.

---

## 4. User Flow

```
First Visit
│
├─ 1. Boot Loader Screen — Terminal typing animation plays
│     (skipped on subsequent visits via sessionStorage)
│
├─ 2. Hero Section — User reads headline, sees animated orb
│     ├─ Click "View Architecture" → navigates to /architecture
│     └─ Click "Explore Features" → smooth scrolls to Feature Grid
│
├─ 3. Overview — Scans 4 intelligence capability tiles
│
├─ 4. Architecture — Views 3-column system diagram with SVG animations
│
├─ 5. Feature Breakdown — Explores 7 detailed feature tiles
│
├─ 6. Tech Stack Strip — Sees scrolling technology marquee
│
├─ 7. Production-Grade — Reads reliability checklist on 3D card
│
├─ 8. Demo — Watches typewriter chat simulation
│
├─ 9. CTA — Clicks "View on GitHub" or "Run Locally"
│
└─ 10. Footer — Accesses GitHub, LinkedIn, and Contact links
```

---

## 5. Technology Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 15.x | React meta-framework (App Router) |
| **React** | 19.x | UI component library |
| **TypeScript** | 5.9 | Type-safe development |
| **Tailwind CSS** | 4.1 | Utility-first styling |
| **Framer Motion** | (`motion` package) | Animations, scroll-linked transforms, `useInView` |
| **Lucide React** | 0.553 | Icon library |
| **Three.js + R3F** | (installed) | WebGL capabilities |

### Fonts
- **Inter** — Body text (`--font-sans`)
- **Space Grotesk** — Display headings (`--font-display`)

### Build & Tooling
| Tool | Purpose |
|---|---|
| **PostCSS** | CSS processing pipeline |
| **@tailwindcss/postcss** | Tailwind 4 integration |
| **tw-animate-css** | Animation utilities |
| **ESLint** | Code quality |

---

## 6. System Workflow

This is a **static showcase website** — it does not connect to a live backend. The website *documents and demonstrates* the architecture of the J.A.R.V.I.S AI assistant rather than running it.

```
┌─────────────┐     ┌──────────────┐     ┌─────────────────┐
│  Browser     │────▶│  Next.js SSR  │────▶│  Static Assets  │
│  (Client)    │◀────│  + RSC        │◀────│  (Vercel CDN)   │
└─────────────┘     └──────────────┘     └─────────────────┘
```

**Data flow within the site:**
1. Next.js App Router serves the homepage (`/`) and architecture page (`/architecture`).
2. All animations and interactions are client-side (`'use client'` components).
3. Scroll position drives background gradient transitions via `useScroll` + `useTransform`.
4. Mouse position drives 3D card tilts via `useMotionValue` + `useSpring`.
5. The `SystemBootLoader` gates content visibility until the boot sequence completes.
6. The `SequentialTypewriter` component drives all typing animations across the site.

---

## 7. Interface Overview

### Layout Structure (`layout.tsx`)
- Dark theme (`bg-[#050505]`) with antialiased white text
- Global `ParticleCursor` canvas overlay for ambient cursor effects
- `SystemBootLoader` wraps all children, gating until boot completes

### Homepage Sections (in render order)
| Component | File | Description |
|---|---|---|
| `Hero` | `hero.tsx` | Headline, subtitle, CTA buttons, floating terminal mockup |
| `Overview` | `overview.tsx` | "Beyond a Simple Chatbot" — 2×2 capability grid |
| `Architecture` | `architecture.tsx` | 3-column system diagram with animated connections |
| `Features` | `features.tsx` | "Feature Breakdown" — 3-column, 7-tile grid |
| `TechStackStrip` | `tech-stack-strip.tsx` | Horizontal infinite scroll marquee |
| `ProductionGrade` | `production-grade.tsx` | 3D reliability card with checklist |
| `Demo` | `demo.tsx` | Mock browser with typewriter chat |
| `CTA` | `cta.tsx` | "Ready to Explore the Code?" with GitHub/Run buttons |
| `Footer` | `footer.tsx` | Brand mark, GitHub/LinkedIn/Contact links |

### Shared UI Primitives (`components/ui/`)
| Component | Purpose |
|---|---|
| `enterprise-tile.tsx` | Reusable card with 3D tilt, proximity glow, hover effects |
| `magnetic-button.tsx` | Button with magnetic cursor attraction effect |
| `glass-card.tsx` | Glassmorphism card with backdrop blur |
| `animated-section.tsx` | Scroll-triggered fade-in wrapper |
| `sequential-typewriter.tsx` | Multi-line sequential typing animation engine |
| `cursor-glow.tsx` | Cursor proximity glow for cards |

---

## 8. Performance & Optimization

### Rendering
- **React.memo** wraps all major sections (`Overview`, `Features`, `Architecture`, `ProductionGrade`, `CTA`, `Footer`) to prevent unnecessary re-renders.
- **`will-change: transform`** is applied to all animated elements to promote GPU compositing layers.
- The global background gradient uses `position: fixed` with `pointer-events: none` to avoid layout participation.

### Animation
- **Enterprise easing curve** (`cubic-bezier(0.22, 1, 0.36, 1)`) is standardized as `--ease-enterprise` CSS variable.
- All animations use `transform` and `opacity` only — properties that don't trigger layout or paint.
- `useReducedMotion()` is checked in every interactive component; when enabled, all animations are disabled or made instant.
- Typewriter animations use `setTimeout` chains with randomized delays rather than interval-based rendering.

### Loading
- `SystemBootLoader` ensures the page is visually ready before the boot animation completes, using both `window.onload` and a minimum display timer.
- The `output: 'standalone'` Next.js config enables optimized production builds with minimal file output.
- The `motion` package is explicitly listed in `transpilePackages` for proper tree-shaking.

### Canvas
- `ParticleCursor` runs entirely in `requestAnimationFrame` with raw canvas drawing — zero React state updates during pointer movement.
- Device pixel ratio is capped at `2` to prevent excessive canvas resolution on high-DPI displays.

---

## 9. Deployment Support

### Vercel (Recommended)

This project is fully Vercel-compatible out of the box.

```bash
# 1. Push to GitHub
git push origin main

# 2. Connect to Vercel
#    Import the repository at https://vercel.com/new

# 3. Vercel auto-detects Next.js — no special configuration needed

# 4. Build settings (auto-detected):
#    Framework: Next.js
#    Build Command: next build
#    Output Directory: .next
```

### Self-Hosted / Docker

The `output: 'standalone'` configuration in `next.config.ts` generates a minimal standalone Node.js server:

```bash
# Build
npm run build

# The standalone output is in .next/standalone/
node .next/standalone/server.js
```

### Environment Variables
No environment variables are required for the showcase site. The `.env.example` file documents variables needed for the **full J.A.R.V.I.S AI assistant** backend (API keys, etc.).

---

## 10. Maintenance Guide

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Lint the codebase
npm run lint

# Production build
npm run build

# Clean build artifacts
npm run clean
```

### Project Structure

```
j.a.r.v.i.s-showcase/
├── app/
│   ├── layout.tsx          # Root layout (fonts, metadata, global wrappers)
│   ├── page.tsx            # Homepage (composes all sections)
│   ├── globals.css         # Global styles, theme tokens, utility classes
│   └── architecture/
│       └── page.tsx        # Dedicated architecture explorer page
├── components/
│   ├── hero.tsx            # Hero section + terminal mockup
│   ├── overview.tsx        # Intelligence layer overview
│   ├── architecture.tsx    # System architecture diagram
│   ├── features.tsx        # Feature breakdown grid
│   ├── production-grade.tsx# Reliability card
│   ├── demo.tsx            # Chat demo tile
│   ├── cta.tsx             # Call to action
│   ├── footer.tsx          # Footer with social links
│   ├── tech-stack-strip.tsx# Scrolling tech marquee
│   ├── tech-stack.tsx      # Tech stack section
│   ├── Navbar.tsx          # Navigation bar
│   ├── ParticleCursor.tsx  # Canvas particle trail cursor
│   ├── HeroOrbBackground.tsx# WebGL gradient orb
│   ├── SystemBootLoader.tsx# Boot sequence overlay
│   ├── ui/                 # Shared UI primitives
│   └── architecture/       # Architecture page sub-components
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
├── next.config.ts          # Next.js configuration
├── package.json            # Dependencies and scripts
└── tsconfig.json           # TypeScript configuration
```

### Common Maintenance Tasks

| Task | Instructions |
|---|---|
| **Update footer links** | Edit `components/footer.tsx` — modify `href` attributes |
| **Change demo chat text** | Edit the `CHAT_LINES` array in `components/demo.tsx` |
| **Modify boot sequence** | Edit `BOOT_LINES` array in `components/SystemBootLoader.tsx` |
| **Add a new feature tile** | Add an entry to the `features` array in `components/features.tsx` |
| **Update tech stack** | Edit the `TECH_STACK` array in `components/tech-stack-strip.tsx` |
| **Adjust theme colors** | Modify CSS variables in `app/globals.css` under `@theme` |
| **Change fonts** | Update the `Inter` / `Space_Grotesk` imports in `app/layout.tsx` |

### Dependencies Updates

```bash
# Check for outdated packages
npm outdated

# Update non-breaking changes
npm update

# For major version bumps, test thoroughly after upgrading
```

> **Note:** The `motion` package (Framer Motion) and `tailwindcss` v4 are core to the entire animation and styling system. Major upgrades to either should be tested across all sections before deploying.

---

*Generated from source code analysis. Last updated: March 2026.*
