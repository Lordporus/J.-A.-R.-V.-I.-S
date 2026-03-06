import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { SystemBootLoader } from '@/components/SystemBootLoader';
import { ParticleCursor } from '@/components/ParticleCursor';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'J.A.R.V.I.S | Your Personal AI Assistant Reimagined',
  description: 'Production-grade AI Assistant powered by FastAPI, Groq, Tavily, FAISS, and Edge TTS.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} dark`} suppressHydrationWarning>
      <body className="bg-[#050505] text-white antialiased selection:bg-indigo-500/30 selection:text-indigo-200" suppressHydrationWarning>
        <ParticleCursor />
        <SystemBootLoader>
          {children}
        </SystemBootLoader>
      </body>
    </html>
  );
}
