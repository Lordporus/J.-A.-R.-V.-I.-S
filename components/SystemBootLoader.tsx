'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CinematicLoader } from './loader/CinematicLoader';
import { getTotalDuration } from './loader/loader-state-machine';

/* ────────────────────────────────────────
   Boot sequence lines
   ──────────────────────────────────────── */
const BOOT_LINES = [
    'Initializing J.A.R.V.I.S core...',
    'Loading AI modules...',
    'Connecting to FAISS vector store...',
    'Loading Groq Llama inference engine...',
    'Establishing system context...',
    'Starting FastAPI runtime...',
];
const FINAL_LINE = 'System online. Ready.';

/* ────────────────────────────────────────
   Timing constants
   ──────────────────────────────────────── */
const CHAR_DELAY_MS = 40;
const LINE_DELAY_MS = 300;
const MIN_DISPLAY_MS = 1500;

/* ────────────────────────────────────────
   Reduced-motion hook
   ──────────────────────────────────────── */
function usePrefersReducedMotion(): boolean {
    const [reduced, setReduced] = useState(false);
    useEffect(() => {
        const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReduced(mql.matches);
        const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
        mql.addEventListener('change', handler);
        return () => mql.removeEventListener('change', handler);
    }, []);
    return reduced;
}

/* ────────────────────────────────────────
   BootLine — a single typed line
   ──────────────────────────────────────── */
function BootLine({
    text,
    isTyping,
    isDone,
    isFinal,
    reducedMotion,
}: {
    text: string;
    isTyping: boolean;
    isDone: boolean;
    isFinal: boolean;
    reducedMotion: boolean;
}) {
    const [displayed, setDisplayed] = useState('');
    const charIndex = useRef(0);

    useEffect(() => {
        if (!isTyping) return;

        if (reducedMotion) {
            setDisplayed(text);
            return;
        }

        charIndex.current = 0;
        setDisplayed('');

        const interval = setInterval(() => {
            charIndex.current += 1;
            setDisplayed(text.slice(0, charIndex.current));
            if (charIndex.current >= text.length) clearInterval(interval);
        }, CHAR_DELAY_MS);

        return () => clearInterval(interval);
    }, [isTyping, text, reducedMotion]);

    if (!isTyping && !isDone) return null;

    return (
        <div className="flex items-start gap-2 font-mono text-[13px] leading-relaxed sm:text-sm">
            <span className="select-none text-emerald-400/80 shrink-0" aria-hidden="true">
                →
            </span>
            <span
                className={
                    isFinal && isDone
                        ? 'text-emerald-300 drop-shadow-[0_0_6px_rgba(52,211,153,0.5)]'
                        : 'text-gray-300'
                }
            >
                {isDone ? text : displayed}
                {isTyping && !reducedMotion && (
                    <span className="inline-block w-[7px] h-[14px] ml-[2px] align-middle bg-emerald-400 animate-pulse" />
                )}
            </span>
            {isDone && !isFinal && (
                <span className="ml-auto shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-400/10 border border-emerald-400/20">
                    OK
                </span>
            )}
        </div>
    );
}

/* ────────────────────────────────────────
   SystemBootLoader
   ──────────────────────────────────────── */
export function SystemBootLoader({ children }: { children: React.ReactNode }) {
    const [loading, setLoading] = useState(true);
    const [terminalVisible, setTerminalVisible] = useState(true);
    const [currentLine, setCurrentLine] = useState(0);
    const [linePhase, setLinePhase] = useState<'typing' | 'done'>('typing');
    const mountedRef = useRef(false);
    const reducedMotion = usePrefersReducedMotion();

    const totalLines = BOOT_LINES.length + 1;

    /* ── Called by CinematicLoader when HERO_REVEAL state is reached ── */
    const handleTransitionReady = useCallback(() => {
        // Start the DOM crossfade to hero
        setLoading(false);
    }, []);

    /* ── Fade terminal panel before the loader ends ── */
    useEffect(() => {
        // Auto-fade the terminal panel once the cinematic animation timeline
        // reaches the sphere expansion stage (~12.5s into the timeline)
        const TERMINAL_FADE_TIME = (getTotalDuration() - 3.5) * 1000; // fade ~3.5s before end
        const timer = setTimeout(() => {
            setTerminalVisible(false);
        }, TERMINAL_FADE_TIME);

        return () => clearTimeout(timer);
    }, []);

    /* ── Advance through boot lines ── */
    const advanceLine = useCallback(() => {
        setLinePhase('done');

        const nextTimeout = setTimeout(() => {
            setCurrentLine((prev) => {
                if (prev < totalLines - 1) {
                    setLinePhase('typing');
                    return prev + 1;
                }
                return prev;
            });
        }, LINE_DELAY_MS);

        return nextTimeout;
    }, [totalLines]);

    /* ── Typewriter orchestration ── */
    useEffect(() => {
        if (mountedRef.current) return;
        mountedRef.current = true;

        if (reducedMotion) {
            setCurrentLine(totalLines - 1);
            setLinePhase('done');
            return;
        }
    }, [reducedMotion, totalLines]);

    /* ── Per-line completion timer ── */
    useEffect(() => {
        if (linePhase !== 'typing') return;

        const lineText =
            currentLine < BOOT_LINES.length ? BOOT_LINES[currentLine] : FINAL_LINE;

        const typingDuration = reducedMotion ? 0 : lineText.length * CHAR_DELAY_MS;
        const timer = setTimeout(() => {
            const nextTimer = advanceLine();
            return () => clearTimeout(nextTimer);
        }, typingDuration);

        return () => clearTimeout(timer);
    }, [currentLine, linePhase, advanceLine, reducedMotion]);

    /* ── For reduced motion: quick exit ── */
    useEffect(() => {
        if (!reducedMotion) return;

        const minTimer = setTimeout(() => {
            setLoading(false);
        }, MIN_DISPLAY_MS);

        return () => clearTimeout(minTimer);
    }, [reducedMotion]);

    const allLines = [...BOOT_LINES, FINAL_LINE];

    return (
        <>
            <AnimatePresence>
                {loading && (
                    <motion.div
                        id="loader"
                        key="boot-loader"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 w-[100vw] h-[100vh] z-[9999] flex items-center justify-center top-0 left-0"
                        role="status"
                        aria-label="System loading"
                        aria-live="polite"
                    >
                        {/* ── Particle tunnel + cinematic background ── */}
                        <div className="absolute inset-0 bg-[#050508]" />
                        <CinematicLoader onTransitionReady={handleTransitionReady} />

                        {/* ── Terminal panel (fades out before hero reveal) ── */}
                        <motion.div
                            className="relative z-10 w-[min(520px,90vw)]"
                            animate={{ opacity: terminalVisible ? 1 : 0, scale: terminalVisible ? 1 : 0.95 }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        >
                            {/* Glow behind panel */}
                            <div className="absolute -inset-8 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.12)_0%,transparent_70%)] blur-2xl" />

                            <div className="relative rounded-xl border border-white/[0.08] bg-white/[0.04] shadow-[0_8px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl overflow-hidden">
                                {/* Title bar */}
                                <header className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
                                    <div className="flex gap-[6px]" aria-hidden="true">
                                        <span className="h-[10px] w-[10px] rounded-full bg-[#ff5f57]" />
                                        <span className="h-[10px] w-[10px] rounded-full bg-[#febc2e]" />
                                        <span className="h-[10px] w-[10px] rounded-full bg-[#28c840]" />
                                    </div>
                                    <span className="ml-2 text-[11px] font-mono text-gray-500 tracking-wide select-none">
                                        jarvis-terminal ~ zsh
                                    </span>
                                </header>

                                {/* Terminal body */}
                                <div className="flex flex-col gap-2 px-4 py-4 sm:px-5 sm:py-5 min-h-[220px]">
                                    {allLines.map((line, i) => {
                                        const isTyping = i === currentLine && linePhase === 'typing';
                                        const isDone =
                                            i < currentLine || (i === currentLine && linePhase === 'done');
                                        const isFinal = i === allLines.length - 1;

                                        return (
                                            <BootLine
                                                key={i}
                                                text={line}
                                                isTyping={isTyping}
                                                isDone={isDone}
                                                isFinal={isFinal}
                                                reducedMotion={reducedMotion}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── App content: staggered fade-in when loader exits ── */}
            <motion.div
                id="app"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: loading ? 0 : 1, y: loading ? 10 : 0 }}
                transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
                {children}
            </motion.div>
        </>
    );
}
