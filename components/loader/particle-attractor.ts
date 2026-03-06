/**
 * particle-attractor.ts
 *
 * A CPU-driven particle system that spirals toward the AI sphere and
 * snaps to Fibonacci lattice positions during SPHERE_BUILD.
 *
 * Uses BufferGeometry with needsUpdate=true — only 600 particles,
 * so the CPU→GPU upload per frame is negligible.
 */

import * as THREE from 'three';
import { SPHERE_POSITION, SPHERE_RADIUS } from './sphere-builder';

// ── Configuration ──────────────────────────────────────────────
const ATTRACTOR_COUNT = 600;
const SPAWN_RADIUS = 80;          // How far from center particles spawn
const SPAWN_DEPTH_RANGE = 60;     // Z spread around the sphere

const ATTRACTION_STRENGTH = 12.0; // Radial pull toward sphere center
const SPIRAL_STRENGTH = 5.0;      // Tangential swirl force
const DAMPING = 0.92;             // Velocity decay per frame

// ── Types ──────────────────────────────────────────────────────

interface AttractorParticle {
    x: number; y: number; z: number;      // position
    vx: number; vy: number; vz: number;   // velocity
    targetIndex: number;                    // Fibonacci lattice target
}

export interface ParticleAttractor {
    points: THREE.Points;
    /**
     * Update particle physics.
     * @param attractionProgress 0–1: how strongly particles are attracted
     * @param snapProgress 0–1: how much to lerp toward Fibonacci targets
     * @param delta frame delta in seconds
     */
    update: (attractionProgress: number, snapProgress: number, delta: number) => void;
    /** Set visibility */
    setVisible: (visible: boolean) => void;
    dispose: () => void;
}

// ── Factory ────────────────────────────────────────────────────

export function createParticleAttractor(latticePositions: Float32Array): ParticleAttractor {
    const particles: AttractorParticle[] = [];
    const positionArray = new Float32Array(ATTRACTOR_COUNT * 3);
    const latticeCount = latticePositions.length / 3;

    // Initialize particles at random positions near the sphere region
    for (let i = 0; i < ATTRACTOR_COUNT; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = 5 + Math.random() * SPAWN_RADIUS;
        const ySpread = (Math.random() - 0.5) * SPAWN_RADIUS * 2;

        particles.push({
            x: Math.cos(angle) * radius + SPHERE_POSITION.x,
            y: ySpread + SPHERE_POSITION.y,
            z: SPHERE_POSITION.z + (Math.random() - 0.5) * SPAWN_DEPTH_RANGE,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            vz: (Math.random() - 0.5) * 2,
            targetIndex: i % latticeCount,
        });

        const i3 = i * 3;
        positionArray[i3] = particles[i].x;
        positionArray[i3 + 1] = particles[i].y;
        positionArray[i3 + 2] = particles[i].z;
    }

    // ── Geometry ──────────────────────────────────────────────
    const geometry = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(positionArray, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage); // hint for frequent updates
    geometry.setAttribute('position', posAttr);
    geometry.boundingSphere = new THREE.Sphere(SPHERE_POSITION.clone(), SPAWN_RADIUS * 2);

    // ── Material ──────────────────────────────────────────────
    const material = new THREE.PointsMaterial({
        color: 0x00d9ff,
        size: 0.15,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    points.visible = false;

    // ── Reusable math objects ─────────────────────────────────
    const _toCenter = new THREE.Vector3();
    const _tangent = new THREE.Vector3();
    const _up = new THREE.Vector3(0, 1, 0);

    // ── Update ────────────────────────────────────────────────
    function update(attractionProgress: number, snapProgress: number, delta: number) {
        const attr = geometry.attributes.position as THREE.BufferAttribute;
        const positions = attr.array as Float32Array;

        // Ease the attraction for smooth ramp-up
        const easedAttraction = easeInOutCubic(attractionProgress);
        const easedSnap = easeInOutCubic(snapProgress);

        for (let i = 0; i < ATTRACTOR_COUNT; i++) {
            const p = particles[i];
            const i3 = i * 3;

            if (easedSnap > 0.01) {
                // ── SPHERE_BUILD: Lerp toward Fibonacci target ──────
                const ti = p.targetIndex * 3;
                const tx = latticePositions[ti] + SPHERE_POSITION.x;
                const ty = latticePositions[ti + 1] + SPHERE_POSITION.y;
                const tz = latticePositions[ti + 2] + SPHERE_POSITION.z;

                // Blend between physics-driven position and target
                const lerpFactor = easedSnap * 0.08; // gradual snap
                p.x += (tx - p.x) * lerpFactor;
                p.y += (ty - p.y) * lerpFactor;
                p.z += (tz - p.z) * lerpFactor;

                // Slow down velocity as we snap
                p.vx *= 1 - easedSnap * 0.15;
                p.vy *= 1 - easedSnap * 0.15;
                p.vz *= 1 - easedSnap * 0.15;
            }

            if (easedAttraction > 0.01 && easedSnap < 0.99) {
                // ── PARTICLE_ATTRACTION: Spiral physics ─────────────

                // Vector from particle to sphere center
                _toCenter.set(
                    SPHERE_POSITION.x - p.x,
                    SPHERE_POSITION.y - p.y,
                    SPHERE_POSITION.z - p.z,
                );
                const dist = _toCenter.length();

                if (dist > 0.01) {
                    _toCenter.normalize();

                    // Stop pulling inward once particle is near the sphere surface
                    const pullStrength = dist > SPHERE_RADIUS * 1.2
                        ? ATTRACTION_STRENGTH * easedAttraction
                        : ATTRACTION_STRENGTH * easedAttraction * 0.1;

                    // Radial attraction force
                    p.vx += _toCenter.x * pullStrength * delta;
                    p.vy += _toCenter.y * pullStrength * delta;
                    p.vz += _toCenter.z * pullStrength * delta;

                    // Tangential spiral force (cross product with UP)
                    _tangent.crossVectors(_toCenter, _up).normalize();
                    const spiralForce = SPIRAL_STRENGTH * easedAttraction * delta;
                    p.vx += _tangent.x * spiralForce;
                    p.vy += _tangent.y * spiralForce;
                    p.vz += _tangent.z * spiralForce;
                }
            }

            // Apply velocity + damping
            p.vx *= DAMPING;
            p.vy *= DAMPING;
            p.vz *= DAMPING;

            p.x += p.vx * delta;
            p.y += p.vy * delta;
            p.z += p.vz * delta;

            // Write back to buffer
            positions[i3] = p.x;
            positions[i3 + 1] = p.y;
            positions[i3 + 2] = p.z;
        }

        attr.needsUpdate = true;

        // Fade opacity based on attraction
        material.opacity = 0.3 + easedAttraction * 0.6;
    }

    function setVisible(visible: boolean) {
        points.visible = visible;
    }

    function dispose() {
        geometry.dispose();
        material.dispose();
    }

    return { points, update, setVisible, dispose };
}

// ── Easing Utility ──────────────────────────────────────────────
function easeInOutCubic(t: number): number {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
