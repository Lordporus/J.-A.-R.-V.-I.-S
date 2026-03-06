/**
 * loader-scene.ts
 *
 * Initializes a standalone Three.js scene, camera, and renderer
 * for the cinematic loader. Uses a raw WebGL canvas — no R3F —
 * to avoid conflicts with the hero section's R3F context.
 */

import * as THREE from 'three';

export interface LoaderScene {
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    resize: () => void;
    dispose: () => void;
}

export function initScene(canvas: HTMLCanvasElement): LoaderScene {
    // ── Renderer ──────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,                          // transparent background
        antialias: false,                     // skip AA — particles don't need it
        powerPreference: 'high-performance',
    });

    // Clamp DPR to 2 max for mobile safety
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.setClearColor(0x000000, 0);    // fully transparent clear

    // ── Camera ────────────────────────────────────────────────
    const aspect = canvas.clientWidth / canvas.clientHeight;
    const camera = new THREE.PerspectiveCamera(60, aspect, 0.1, 2000);
    camera.position.set(0, 0, 0);
    camera.lookAt(0, 0, -1);

    // ── Scene ─────────────────────────────────────────────────
    const scene = new THREE.Scene();

    // ── Resize Handler ────────────────────────────────────────
    function resize() {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        if (width === 0 || height === 0) return;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
    }

    // ── Dispose ───────────────────────────────────────────────
    function dispose() {
        renderer.dispose();
        renderer.forceContextLoss();
    }

    return { scene, camera, renderer, resize, dispose };
}
