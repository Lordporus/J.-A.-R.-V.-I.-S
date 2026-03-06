'use client';
import Link from 'next/link';
import { Cpu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] border-b border-white/10 bg-black/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl tracking-tighter">
          <Cpu className="text-purple-500" />
          <span>J.A.R.V.I.S.</span>
        </Link>
        <Link href="/architecture" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
          Architecture
        </Link>
      </div>
    </nav>
  );
}
