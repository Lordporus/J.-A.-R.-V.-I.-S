'use client';

import { useEffect, useRef, useCallback } from 'react';

/* ────────────────────────────────────────
   Configuration
   ──────────────────────────────────────── */
const MAX_PARTICLES = 18;
const PARTICLE_LIFE = 400;    // ms
const SPAWN_INTERVAL = 40;     // ms between particle spawns during movement
const BURST_COUNT = 7;
const BASE_SIZE = 3.5;
const HOVER_SIZE_MUL = 1.12;
const BASE_COLOR = { r: 6, g: 182, b: 212 }; // cyan-500 matching hero orb

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    opacity: number;
    birth: number;
    life: number;
}

/**
 * GPU-accelerated canvas overlay that draws a subtle particle trail
 * behind the cursor. Zero React re-renders — everything runs in refs
 * and a single requestAnimationFrame loop.
 */
export function ParticleCursor() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
    const rafRef = useRef<number>(0);
    const mouseRef = useRef({ x: -100, y: -100 });
    const prevRef = useRef({ x: -100, y: -100 });
    const poolRef = useRef<Particle[]>([]);
    const lastSpawn = useRef(0);
    const hovering = useRef(false);
    const dprRef = useRef(1);

    /* ── Spawn a single particle ── */
    const spawn = useCallback((x: number, y: number, spread = 0.6) => {
        const pool = poolRef.current;
        if (pool.length >= MAX_PARTICLES) return;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * spread;
        pool.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: BASE_SIZE + Math.random() * 1.5,
            opacity: 0.7 + Math.random() * 0.3,
            birth: performance.now(),
            life: PARTICLE_LIFE + Math.random() * 100,
        });
    }, []);

    /* ── Burst on click ── */
    const burst = useCallback((x: number, y: number) => {
        for (let i = 0; i < BURST_COUNT; i++) {
            const angle = (Math.PI * 2 * i) / BURST_COUNT + (Math.random() - 0.5) * 0.4;
            const speed = 1.2 + Math.random() * 1.5;
            const pool = poolRef.current;
            if (pool.length >= MAX_PARTICLES + BURST_COUNT) break;
            pool.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: BASE_SIZE + Math.random() * 1.5,
                opacity: 1,
                birth: performance.now(),
                life: 300 + Math.random() * 100,
            });
        }
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;
        ctxRef.current = ctx;

        /* ── Resize handler ── */
        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            dprRef.current = dpr;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        window.addEventListener('resize', resize, { passive: true });

        /* ── Pointer tracking (no state, no re-render) ── */
        const onMove = (e: PointerEvent) => {
            mouseRef.current.x = e.clientX;
            mouseRef.current.y = e.clientY;
        };
        window.addEventListener('pointermove', onMove, { passive: true });

        const onClick = (e: MouseEvent) => {
            burst(e.clientX, e.clientY);
        };
        window.addEventListener('click', onClick, { passive: true });

        /* ── Hover detection via event delegation ── */
        const onOver = (e: PointerEvent) => {
            const el = e.target as HTMLElement;
            hovering.current = !!(
                el.closest('a, button, [role="button"], input, textarea, select, [tabindex]')
            );
        };
        window.addEventListener('pointerover', onOver, { passive: true });
        window.addEventListener('pointerout', () => { hovering.current = false; }, { passive: true });

        /* ── Check reduced motion preference ── */
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        /* ── Animation loop ── */
        const loop = (now: number) => {
            if (!ctxRef.current) return;
            const c = ctxRef.current;

            c.clearRect(0, 0, window.innerWidth, window.innerHeight);

            if (!prefersReduced) {
                const mx = mouseRef.current.x;
                const my = mouseRef.current.y;
                const px = prevRef.current.x;
                const py = prevRef.current.y;

                // Only spawn if cursor actually moved
                const dx = mx - px;
                const dy = my - py;
                const moved = dx * dx + dy * dy > 4; // > 2px movement

                if (moved && now - lastSpawn.current > SPAWN_INTERVAL) {
                    spawn(mx, my, hovering.current ? 0.8 : 0.6);
                    lastSpawn.current = now;
                }

                prevRef.current.x = mx;
                prevRef.current.y = my;

                // Update & draw particles
                const pool = poolRef.current;
                let i = pool.length;
                while (i--) {
                    const p = pool[i];
                    const age = now - p.birth;
                    if (age > p.life) {
                        // Swap with last element and pop (O(1) removal vs O(N) splice)
                        pool[i] = pool[pool.length - 1];
                        pool.pop();
                        continue;
                    }
                    const progress = age / p.life; // 0→1

                    // Physics
                    p.x += p.vx;
                    p.y += p.vy;
                    p.vx *= 0.96;
                    p.vy *= 0.96;

                    // Fade curve: quick fade-in, slow fade-out
                    const alpha = p.opacity * (1 - progress * progress);
                    const size = p.size * (hovering.current ? HOVER_SIZE_MUL : 1) * (1 - progress * 0.3);

                    // Draw glow circle
                    c.beginPath();
                    c.arc(p.x, p.y, size, 0, Math.PI * 2);
                    c.fillStyle = `rgba(${BASE_COLOR.r}, ${BASE_COLOR.g}, ${BASE_COLOR.b}, ${alpha * 0.35})`;
                    c.fill();

                    // Draw core dot
                    c.beginPath();
                    c.arc(p.x, p.y, size * 0.5, 0, Math.PI * 2);
                    c.fillStyle = `rgba(${BASE_COLOR.r}, ${BASE_COLOR.g}, ${BASE_COLOR.b}, ${alpha})`;
                    c.fill();
                }
            }

            rafRef.current = requestAnimationFrame(loop);
        };

        rafRef.current = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(rafRef.current);
            window.removeEventListener('resize', resize);
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('click', onClick);
            window.removeEventListener('pointerover', onOver);
        };
    }, [spawn, burst]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="fixed inset-0 z-[9998] pointer-events-none"
            style={{ willChange: 'transform' }}
        />
    );
}
