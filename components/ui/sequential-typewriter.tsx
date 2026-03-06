'use client';

import React, { memo, useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

export type LineType = 'normal' | 'status' | 'bullet' | 'header' | 'final';

export interface TypewriterLine {
  text: string;
  type?: LineType;
  statusText?: string; // e.g., "OK"
  delayAfter?: number; // delay before starting next line
  speed?: number;
}

interface SequentialTypewriterProps {
  lines: TypewriterLine[];
  onComplete?: () => void;
  className?: string;
  cursorChar?: string;
  containerClassName?: string;
  /** When set, animation runs once per session. Back-nav shows final state. */
  persistKey?: string;
}

/**
 * A robust sequential typewriter that handles a queue of lines.
 * Ensures one-time execution and stable state management.
 */
export const SequentialTypewriter = memo(function SequentialTypewriter({
  lines,
  onComplete,
  className = '',
  cursorChar = '█',
  containerClassName = '',
  persistKey,
}: SequentialTypewriterProps) {
  const [visibleLines, setVisibleLines] = useState<{ text: string; isComplete: boolean; showStatus?: boolean }[]>(() =>
    lines.map(() => ({ text: '', isComplete: false, showStatus: false }))
  );
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [finalGlow, setFinalGlow] = useState(false);

  const mountedRef = useRef(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const charIndexRef = useRef(0);
  const lineIndexRef = useRef(0);

  // Deferred persistence check — runs after hydration to avoid SSR mismatch
  useEffect(() => {
    if (!persistKey) return;
    try {
      if (sessionStorage.getItem(persistKey) === 'true') {
        // Jump to finished state instantly (same paint frame, no flicker)
        mountedRef.current = true;
        setVisibleLines(lines.map((l) => ({
          text: l.text,
          isComplete: true,
          showStatus: !!(l.type === 'status' && l.statusText),
        })));
        setCurrentLineIndex(lines.length - 1);
        setIsFinished(true);
      }
    } catch { /* SSR / private browsing */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // Prevent re-running or running before initialization
    if (mountedRef.current || visibleLines.length === 0) return;
    mountedRef.current = true;

    const processNextChar = () => {
      const lineIdx = lineIndexRef.current;
      const charIdx = charIndexRef.current;
      const currentLineConfig = lines[lineIdx];

      if (!currentLineConfig) {
        setIsFinished(true);
        onComplete?.();
        return;
      }

      if (charIdx < currentLineConfig.text.length) {
        // Type next character
        const nextChar = currentLineConfig.text[charIdx];
        setVisibleLines((prev) => {
          const next = [...prev];
          next[lineIdx] = { ...next[lineIdx], text: next[lineIdx].text + nextChar };
          return next;
        });

        charIndexRef.current += 1;

        const speed = currentLineConfig.speed || 40;
        const randomness = speed * 0.25;
        const nextSpeed = speed + (Math.random() - 0.5) * randomness;

        timerRef.current = setTimeout(processNextChar, nextSpeed);
      } else {
        // Line finished typing
        setVisibleLines((prev) => {
          const next = [...prev];
          next[lineIdx] = { ...next[lineIdx], isComplete: true };
          return next;
        });

        const handleNextLine = () => {
          if (lineIndexRef.current + 1 < lines.length) {
            lineIndexRef.current += 1;
            charIndexRef.current = 0;
            setCurrentLineIndex(lineIndexRef.current);

            const delay = currentLineConfig.delayAfter ?? 300;
            timerRef.current = setTimeout(processNextChar, delay);
          } else {
            setIsFinished(true);
            if (currentLineConfig.type === 'final') {
              setFinalGlow(true);
              setTimeout(() => setFinalGlow(false), 1000);
            }
            // Persist completion flag for back-nav
            if (persistKey) {
              try { sessionStorage.setItem(persistKey, 'true'); } catch { /* noop */ }
            }
            onComplete?.();
          }
        };

        if (currentLineConfig.type === 'status' && currentLineConfig.statusText) {
          // Show status "OK" before moving on
          timerRef.current = setTimeout(() => {
            setVisibleLines((prev) => {
              const next = [...prev];
              next[lineIdx] = { ...next[lineIdx], showStatus: true };
              return next;
            });
            handleNextLine();
          }, 150);
        } else {
          handleNextLine();
        }
      }
    };

    // Initial start delay
    timerRef.current = setTimeout(processNextChar, 600);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      // Reset refs so the effect can re-run on remount or Strict Mode double-fire
      mountedRef.current = false;
      charIndexRef.current = 0;
      lineIndexRef.current = 0;
    };
  }, [lines, visibleLines.length, onComplete]);

  return (
    <div className={containerClassName}>
      {visibleLines.map((line, idx) => {
        const config = lines[idx];
        const isCurrentLine = idx === currentLineIndex && !isFinished;

        // Don't render lines that haven't started yet
        if (idx > currentLineIndex && !isFinished) return null;

        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={`flex items-start gap-4 ${config.type === 'bullet' ? 'ml-6' : ''} ${idx > 0 ? 'mt-3' : ''} ${className}`}
          >
            {/* Prefix handling */}
            {config.type === 'bullet' ? (
              <span className="text-gray-500 mt-1.5 shrink-0">•</span>
            ) : config.type !== 'header' ? (
              <span className="text-indigo-400 shrink-0 font-bold">➜</span>
            ) : null}

            <div className="flex items-center gap-2 flex-wrap">
              <motion.span
                animate={config.type === 'final' && finalGlow ? {
                  textShadow: "0 0 15px rgba(52,211,153,0.8)",
                  color: "#6ee7b7"
                } : {}}
                className={`
                  ${config.type === 'final' ? 'text-emerald-400 font-medium' : ''} 
                  ${config.type === 'header' ? 'text-gray-200 font-medium mb-1' : ''}
                  ${config.type === 'bullet' ? 'text-gray-400' : ''}
                `}
              >
                {line.text}
                {isCurrentLine && (
                  <span className="inline-block ml-1 animate-pulse font-bold text-indigo-400" aria-hidden="true">
                    {cursorChar}
                  </span>
                )}
              </motion.span>

              {line.showStatus && config.statusText && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-emerald-400 font-bold drop-shadow-[0_0_8px_rgba(52,211,153,0.5)] ml-1"
                >
                  {config.statusText}
                </motion.span>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
});
