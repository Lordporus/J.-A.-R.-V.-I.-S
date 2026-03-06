'use client';

import { useEffect, useRef } from 'react';
import { MotionValue, motionValue } from 'motion/react';

/* ────────────────────────────────────────
   Singleton global mouse tracker
   
   One passive `pointermove` listener for the entire app.
   Stores the mouse position in a plain object (no React state).
   Components read proximity via MotionValues — zero re-renders.
   ──────────────────────────────────────── */

interface MousePosition {
    x: number;
    y: number;
}

const globalMouse: MousePosition = { x: -9999, y: -9999 };
let listenerCount = 0;
let isListening = false;

function onPointerMove(e: PointerEvent) {
    globalMouse.x = e.clientX;
    globalMouse.y = e.clientY;
}

function addGlobalListener() {
    if (!isListening) {
        window.addEventListener('pointermove', onPointerMove, { passive: true });
        isListening = true;
    }
    listenerCount++;
}

function removeGlobalListener() {
    listenerCount--;
    if (listenerCount <= 0) {
        window.removeEventListener('pointermove', onPointerMove);
        isListening = false;
        listenerCount = 0;
    }
}

/* ────────────────────────────────────────
   useMouseProximity hook

   Returns a MotionValue<number> (0–1) representing how close the
   mouse is to the center of the given ref element.

   - maxDistance: max pixel radius for proximity effect (default 150)
   - disabled: skip updates (e.g. for reduced-motion)

   The MotionValue updates via a single rAF loop — React never
   re-renders for mouse movement.
   ──────────────────────────────────────── */

export function useMouseProximity(
    ref: React.RefObject<HTMLElement | null>,
    { maxDistance = 150, disabled = false }: { maxDistance?: number; disabled?: boolean } = {}
): MotionValue<number> {
    const proximityRef = useRef<MotionValue<number> | null>(null);
    if (!proximityRef.current) {
        proximityRef.current = motionValue(0);
    }
    const proximity = proximityRef.current;

    const rafRef = useRef(0);

    useEffect(() => {
        if (disabled) {
            proximity.set(0);
            return;
        }

        addGlobalListener();

        const tick = () => {
            const el = ref.current;
            if (el) {
                const rect = el.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const dx = globalMouse.x - centerX;
                const dy = globalMouse.y - centerY;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const value = Math.max(0, 1 - distance / maxDistance);
                // Only update if changed significantly (avoid unnecessary work)
                const current = proximity.get();
                if (Math.abs(value - current) > 0.005) {
                    proximity.set(value);
                }
            }
            rafRef.current = requestAnimationFrame(tick);
        };

        rafRef.current = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(rafRef.current);
            removeGlobalListener();
        };
    }, [ref, maxDistance, disabled, proximity]);

    return proximity;
}
