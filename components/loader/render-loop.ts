/**
 * render-loop.ts
 *
 * A clean requestAnimationFrame loop manager.
 * Pauses automatically when the browser tab is hidden.
 * Uses performance.now() for high-resolution delta time.
 */

import * as THREE from 'three';

export type FrameCallback = (elapsedTime: number, deltaTime: number) => void;

export interface RenderLoop {
    start: () => void;
    stop: () => void;
}

export function createRenderLoop(
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    renderer: THREE.WebGLRenderer,
    onFrame: FrameCallback
): RenderLoop {
    let animationId: number | null = null;
    let startTime = 0;
    let lastTime = 0;
    let running = false;

    function frame(now: number) {
        if (!running) return;

        animationId = requestAnimationFrame(frame);

        // Skip rendering when tab is hidden
        if (document.hidden) return;

        const elapsed = (now - startTime) / 1000;   // seconds since start
        const delta = Math.min((now - lastTime) / 1000, 0.1); // cap delta to avoid spiral-of-death
        lastTime = now;

        onFrame(elapsed, delta);
        renderer.render(scene, camera);
    }

    // Visibility API: pause/resume when tab focus changes
    function onVisibilityChange() {
        if (document.hidden) {
            // Tab hidden — do nothing, the frame function already skips
        } else {
            // Tab restored — reset lastTime to avoid a huge delta spike
            lastTime = performance.now();
        }
    }

    function start() {
        if (running) return;
        running = true;
        startTime = performance.now();
        lastTime = startTime;
        document.addEventListener('visibilitychange', onVisibilityChange);
        animationId = requestAnimationFrame(frame);
    }

    function stop() {
        running = false;
        if (animationId !== null) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
        document.removeEventListener('visibilitychange', onVisibilityChange);
    }

    return { start, stop };
}
