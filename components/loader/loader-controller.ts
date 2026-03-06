/**
 * loader-controller.ts
 *
 * Lifecycle glue that wires all loader subsystems into a single cinematic pipeline.
 *
 * Pipeline: Tunnel → Sphere Appear → Particle Attraction → Sphere Build
 *           → Camera Approach → System Online → Hero Reveal
 *
 * Calls onTransitionReady() when the loader reaches HERO_REVEAL state,
 * signaling the React layer to begin the DOM crossfade.
 */

import { initScene, type LoaderScene } from './loader-scene';
import { createParticleSystem, type ParticleSystem } from './particle-engine';
import { createRenderLoop, type RenderLoop } from './render-loop';
import { getState } from './loader-state-machine';
import { createAISphere, type AISphere } from './sphere-builder';
import { createParticleAttractor, type ParticleAttractor } from './particle-attractor';
import { createCameraController, type CameraController } from './camera-controller';

export interface LoaderController {
    init: () => void;
    destroy: () => void;
}

export function createLoaderController(
    canvas: HTMLCanvasElement,
    onTransitionReady?: () => void
): LoaderController {
    let loaderScene: LoaderScene | null = null;
    let particleSystem: ParticleSystem | null = null;
    let aiSphere: AISphere | null = null;
    let attractor: ParticleAttractor | null = null;
    let cameraCtrl: CameraController | null = null;
    let renderLoop: RenderLoop | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let transitionFired = false;

    const SPAWN_DURATION = 2.0;

    function init() {
        loaderScene = initScene(canvas);
        cameraCtrl = createCameraController();

        // ── Particle tunnel ─────────────────────────────────────
        particleSystem = createParticleSystem();
        loaderScene.scene.add(particleSystem.points);

        // ── AI Sphere ───────────────────────────────────────────
        aiSphere = createAISphere();
        aiSphere.group.visible = false;
        loaderScene.scene.add(aiSphere.group);

        // ── Particle Attractor ──────────────────────────────────
        attractor = createParticleAttractor(aiSphere.latticePositions);
        loaderScene.scene.add(attractor.points);

        // ── Render Loop ─────────────────────────────────────────
        renderLoop = createRenderLoop(
            loaderScene.scene,
            loaderScene.camera,
            loaderScene.renderer,
            (elapsed, delta) => {
                if (!particleSystem || !loaderScene || !aiSphere || !attractor || !cameraCtrl) return;

                const si = getState(elapsed);

                // ── Camera ──────────────────────────────────────────
                cameraCtrl.update(si.totalProgress, elapsed, loaderScene.camera, si.state, si.progress);

                // ── Tunnel particles ────────────────────────────────
                const spawnRaw = Math.min(elapsed / SPAWN_DURATION, 1.0);
                const easedSpawn = 1 - Math.pow(1 - spawnRaw, 3);

                let tunnelFade = 1.0;
                if (si.state === 'SPHERE_BUILD') {
                    tunnelFade = Math.max(0.3, 1 - si.progress * 0.7);
                } else if (si.state === 'CAMERA_APPROACH') {
                    tunnelFade = Math.max(0.15, 0.3 - si.progress * 0.15);
                } else if (si.state === 'SYSTEM_ONLINE') {
                    tunnelFade = Math.max(0, 0.15 - si.progress * 0.15);
                } else if (si.state === 'HERO_REVEAL') {
                    tunnelFade = 0;
                }

                particleSystem.update(elapsed, easedSpawn * tunnelFade);

                // ── State-specific updates ──────────────────────────
                switch (si.state) {
                    case 'PARTICLE_TUNNEL':
                        aiSphere.group.visible = false;
                        attractor.setVisible(false);
                        break;

                    case 'SPHERE_APPEAR':
                        aiSphere.group.visible = true;
                        attractor.setVisible(true);
                        aiSphere.update(si.progress, elapsed, 0);
                        attractor.update(si.progress * 0.3, 0, delta);
                        break;

                    case 'PARTICLE_ATTRACTION':
                        aiSphere.group.visible = true;
                        attractor.setVisible(true);
                        aiSphere.update(1.0, elapsed, 0);
                        attractor.update(0.3 + si.progress * 0.7, 0, delta);
                        break;

                    case 'SPHERE_BUILD':
                        aiSphere.group.visible = true;
                        attractor.setVisible(true);
                        aiSphere.update(1.0, elapsed, si.progress);
                        attractor.update(1.0, si.progress, delta);
                        break;

                    case 'CAMERA_APPROACH':
                        aiSphere.group.visible = true;
                        attractor.setVisible(true);
                        aiSphere.update(1.0 + si.progress * 0.5, elapsed, 1.0);
                        attractor.update(1.0, 1.0, delta);
                        break;

                    case 'SYSTEM_ONLINE': {
                        // Sphere expands + brightens, attractor fades
                        aiSphere.group.visible = true;

                        const expansion = 1.0 + easeOutCubic(si.progress) * 2.5;
                        aiSphere.group.scale.setScalar(expansion);

                        const glowIntensity = 1.5 + si.progress * 2.0;
                        aiSphere.update(glowIntensity, elapsed, 1.0 - si.progress * 0.5);

                        // Fade attractor particles
                        attractor.setVisible(si.progress < 0.8);
                        if (si.progress < 0.8) {
                            attractor.update(1.0, 1.0, delta);
                        }
                        break;
                    }

                    case 'HERO_REVEAL': {
                        // Sphere continues expanding, entire scene fades
                        aiSphere.group.visible = true;
                        attractor.setVisible(false);

                        const expansion = 3.5 + easeOutCubic(si.progress) * 4.0;
                        aiSphere.group.scale.setScalar(expansion);
                        aiSphere.update(3.5 - si.progress * 2.0, elapsed, 0.5 - si.progress * 0.5);

                        // Fire the transition callback once
                        if (!transitionFired && onTransitionReady) {
                            transitionFired = true;
                            onTransitionReady();
                        }
                        break;
                    }
                }
            }
        );

        renderLoop.start();

        resizeObserver = new ResizeObserver(() => {
            loaderScene?.resize();
        });
        resizeObserver.observe(canvas);
    }

    function destroy() {
        renderLoop?.stop();
        resizeObserver?.disconnect();
        particleSystem?.dispose();
        aiSphere?.dispose();
        attractor?.dispose();
        loaderScene?.dispose();

        renderLoop = null;
        resizeObserver = null;
        particleSystem = null;
        aiSphere = null;
        attractor = null;
        cameraCtrl = null;
        loaderScene = null;
    }

    return { init, destroy };
}

function easeOutCubic(t: number): number {
    return 1 - Math.pow(1 - t, 3);
}
