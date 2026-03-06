/**
 * camera-controller.ts
 *
 * Cinematic camera fly-through system for the JARVIS loader.
 * Handles the full journey: tunnel drift → sphere approach → final zoom.
 *
 * The camera position is driven by totalProgress (0–1),
 * making motion deterministic and synchronized with the state machine.
 */

import * as THREE from 'three';
import { SPHERE_POSITION } from './sphere-builder';
import type { LoaderState } from './loader-state-machine';

// ── Configuration ──────────────────────────────────────────────

const CAM_START_Z = 0;
const CAM_END_Z = SPHERE_POSITION.z + 8;     // -17: stop in front of sphere
const CAM_FINAL_Z = SPHERE_POSITION.z + 4;   // -21: final zoom during SYSTEM_ONLINE
const TOTAL_TRAVEL = CAM_START_Z - CAM_END_Z; // 17
const FINAL_TRAVEL = CAM_END_Z - CAM_FINAL_Z; // 4

const DRIFT_AMP_X = 0.15;
const DRIFT_AMP_Y = 0.10;

const BASE_FOV = 60;
const MAX_FOV = 75; // immersion effect during SYSTEM_ONLINE

// ── Easing ─────────────────────────────────────────────────────

function cinematicEase(t: number): number {
    if (t < 0.5) return 16 * t * t * t * t * t;
    const p = -2 * t + 2;
    return 1 - (p * p * p * p * p) / 2;
}

function easeOutCubic(t: number): number {
    return 1 - Math.pow(1 - t, 3);
}

// ── Camera Controller ──────────────────────────────────────────

export interface CameraController {
    update: (
        totalProgress: number,
        elapsed: number,
        camera: THREE.PerspectiveCamera,
        state: LoaderState,
        stateProgress: number
    ) => void;
}

export function createCameraController(): CameraController {
    const _lookTarget = new THREE.Vector3();

    function update(
        totalProgress: number,
        elapsed: number,
        camera: THREE.PerspectiveCamera,
        state: LoaderState,
        stateProgress: number
    ) {
        // ── Primary Z movement ──────────────────────────────────
        const easedProgress = cinematicEase(totalProgress);
        let z = CAM_START_Z - TOTAL_TRAVEL * easedProgress;

        // ── SYSTEM_ONLINE: final zoom push ──────────────────────
        if (state === 'SYSTEM_ONLINE' || state === 'HERO_REVEAL') {
            const zoomProgress = state === 'SYSTEM_ONLINE' ? stateProgress : 1.0;
            z = CAM_END_Z - FINAL_TRAVEL * easeOutCubic(zoomProgress);
        }

        // ── Micro-drift (reduced during final stages) ───────────
        const driftScale = (state === 'SYSTEM_ONLINE' || state === 'HERO_REVEAL')
            ? Math.max(0, 1 - stateProgress)
            : 1.0;

        const driftX = (Math.sin(elapsed * 0.7) * DRIFT_AMP_X
            + Math.sin(elapsed * 1.3) * DRIFT_AMP_X * 0.5) * driftScale;
        const driftY = (Math.cos(elapsed * 0.5) * DRIFT_AMP_Y
            + Math.sin(elapsed * 0.9) * DRIFT_AMP_Y * 0.3) * driftScale;

        camera.position.set(driftX, driftY, z);

        // ── FOV: widen during SYSTEM_ONLINE for immersion ───────
        if (state === 'SYSTEM_ONLINE') {
            camera.fov = lerp(BASE_FOV, MAX_FOV, easeOutCubic(stateProgress));
            camera.updateProjectionMatrix();
        } else if (state === 'HERO_REVEAL') {
            camera.fov = MAX_FOV;
            camera.updateProjectionMatrix();
        } else if (camera.fov !== BASE_FOV) {
            camera.fov = BASE_FOV;
            camera.updateProjectionMatrix();
        }

        // ── LookAt: track sphere ────────────────────────────────
        const lookLerp = smoothstep(0.3, 0.7, totalProgress);
        _lookTarget.x = lerp(0, SPHERE_POSITION.x, lookLerp);
        _lookTarget.y = lerp(0, SPHERE_POSITION.y, lookLerp);
        _lookTarget.z = lerp(z - 50, SPHERE_POSITION.z, lookLerp);
        camera.lookAt(_lookTarget);
    }

    return { update };
}

// ── Math Utilities ─────────────────────────────────────────────

function lerp(a: number, b: number, t: number): number {
    return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
    const t = Math.max(0, Math.min((x - edge0) / (edge1 - edge0), 1));
    return t * t * (3 - 2 * t);
}
