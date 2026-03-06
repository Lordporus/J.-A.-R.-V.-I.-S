'use client';

/**
 * CinematicLoader.tsx
 *
 * React wrapper that mounts the Three.js particle tunnel engine
 * into a full-viewport <canvas>. Handles lifecycle (init/destroy),
 * respects prefers-reduced-motion, and exposes a transition callback.
 */

import { useEffect, useRef, useState, memo } from 'react';
import { createLoaderController } from './loader-controller';

interface CinematicLoaderProps {
    /** Called when the loader reaches HERO_REVEAL and the DOM should begin its fade */
    onTransitionReady?: () => void;
}

export const CinematicLoader = memo(function CinematicLoader({ onTransitionReady }: CinematicLoaderProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const controllerRef = useRef<ReturnType<typeof createLoaderController> | null>(null);
    const [reducedMotion, setReducedMotion] = useState(false);

    // Check reduced motion preference
    useEffect(() => {
        const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(mql.matches);
        const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
        mql.addEventListener('change', handler);
        return () => mql.removeEventListener('change', handler);
    }, []);

    // Initialize or destroy the WebGL engine
    useEffect(() => {
        if (reducedMotion) {
            // Skip loader entirely for reduced motion — reveal hero immediately
            onTransitionReady?.();
            return;
        }

        if (!canvasRef.current) return;

        const controller = createLoaderController(canvasRef.current, onTransitionReady);
        controllerRef.current = controller;
        controller.init();

        return () => {
            controller.destroy();
            controllerRef.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [reducedMotion]);

    if (reducedMotion) {
        return (
            <div
                className="absolute inset-0"
                style={{
                    background: 'radial-gradient(ellipse at center, rgba(0, 217, 255, 0.05) 0%, transparent 60%)',
                }}
                aria-hidden="true"
            />
        );
    }

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            style={{ display: 'block' }}
            aria-hidden="true"
        />
    );
});
