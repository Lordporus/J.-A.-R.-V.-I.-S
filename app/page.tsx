'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { Hero } from '@/components/hero';
import { Overview } from '@/components/overview';
import { Architecture } from '@/components/architecture';
import { Features } from '@/components/features';
import { ProductionGrade } from '@/components/production-grade';
import { Demo } from '@/components/demo';
import { CTA } from '@/components/cta';
import { Footer } from '@/components/footer';
import { TechStackStrip } from '@/components/tech-stack-strip';

export default function Home() {
  const { scrollYProgress } = useScroll();

  // Global background shift
  const background = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      "radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.05) 0%, transparent 50%)",
      "radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.05) 0%, transparent 50%)",
      "radial-gradient(circle at 50% 100%, rgba(99, 102, 241, 0.05) 0%, transparent 50%)"
    ]
  );

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-indigo-500/30 relative">
      {/* Global Background Layer */}
      <motion.div
        style={{ background }}
        className="fixed inset-0 pointer-events-none z-0"
      />

      <div className="relative z-10">
        <Hero />
        <Overview />
        <Architecture />
        <Features />
        <TechStackStrip />
        <ProductionGrade />
        <Demo />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}
