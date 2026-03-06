/**
 * particle-engine.ts
 * 
 * GPU-driven particle system for the cinematic data tunnel effect.
 * Uses BufferGeometry + ShaderMaterial with custom GLSL shaders.
 * All particle motion is computed on the GPU — zero per-particle CPU work per frame.
 */

import * as THREE from 'three';

// ── Configuration ──────────────────────────────────────────────
const PARTICLE_COUNT = 5000;
const TUNNEL_DEPTH = 800;       // Total depth of the particle field along Z
const TUNNEL_RADIUS = 120;      // Cylindrical spread radius
const BASE_SPEED = 80;          // Base particle speed (units/sec)

// ── GLSL Vertex Shader ─────────────────────────────────────────
const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSpawnProgress; // 0→1 fade-in of particles

  attribute float aVelocity;
  attribute float aSize;
  attribute float aGlow;

  varying float vGlow;
  varying float vDepth;

  void main() {
    vGlow = aGlow;

    // Move particle toward camera (positive Z direction)
    float speed = aVelocity * ${BASE_SPEED.toFixed(1)};
    float z = position.z + uTime * speed;

    // Wrap around: when particle passes camera, reset to far end
    z = mod(z + ${(TUNNEL_DEPTH * 0.5).toFixed(1)}, ${TUNNEL_DEPTH.toFixed(1)}) - ${(TUNNEL_DEPTH * 0.5).toFixed(1)};

    // Depth value for fading (0 = far away, 1 = close to camera)
    vDepth = 1.0 - (z + ${(TUNNEL_DEPTH * 0.5).toFixed(1)}) / ${TUNNEL_DEPTH.toFixed(1)};

    vec3 pos = vec3(position.x, position.y, z);
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);

    // Size attenuation — closer particles appear larger
    float sizeAttenuation = (300.0 / -mvPosition.z);
    gl_PointSize = aSize * sizeAttenuation * uSpawnProgress;

    // Clamp point size for mobile GPUs
    gl_PointSize = clamp(gl_PointSize, 0.5, 64.0);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

// ── GLSL Fragment Shader ────────────────────────────────────────
const fragmentShader = /* glsl */ `
  uniform float uSpawnProgress;

  varying float vGlow;
  varying float vDepth;

  void main() {
    // Soft circular point from gl_PointCoord
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;

    // Soft glow falloff — exponential decay from center
    float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
    alpha *= alpha; // sharpen the glow core

    // JARVIS neon cyan: #00d9ff → rgb(0, 0.85, 1.0)
    vec3 coreColor = vec3(0.0, 0.85, 1.0);
    // Slight white-hot center
    vec3 hotColor = vec3(0.7, 0.95, 1.0);
    vec3 color = mix(coreColor, hotColor, alpha * vGlow);

    // Depth-based fade — far particles are dimmer
    float depthFade = smoothstep(0.0, 0.3, vDepth);

    // Final alpha compositing
    float finalAlpha = alpha * vGlow * depthFade * uSpawnProgress;

    gl_FragColor = vec4(color, finalAlpha);
  }
`;

// ── Particle System Factory ─────────────────────────────────────

export interface ParticleSystem {
    points: THREE.Points;
    material: THREE.ShaderMaterial;
    update: (elapsedTime: number, spawnProgress: number) => void;
    dispose: () => void;
}

export function createParticleSystem(): ParticleSystem {
    const geometry = new THREE.BufferGeometry();

    // Allocate attribute arrays
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const velocities = new Float32Array(PARTICLE_COUNT);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const glows = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;

        // Cylindrical distribution with random spread
        // Use sqrt for uniform area distribution
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.sqrt(Math.random()) * TUNNEL_RADIUS;

        positions[i3] = Math.cos(angle) * radius;   // x
        positions[i3 + 1] = Math.sin(angle) * radius;   // y
        positions[i3 + 2] = Math.random() * TUNNEL_DEPTH - TUNNEL_DEPTH * 0.5; // z

        // Per-particle variation
        velocities[i] = 0.4 + Math.random() * 1.2;  // speed multiplier
        sizes[i] = 1.0 + Math.random() * 3.5;   // point size
        glows[i] = 0.3 + Math.random() * 0.7;   // glow intensity
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aVelocity', new THREE.BufferAttribute(velocities, 1));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aGlow', new THREE.BufferAttribute(glows, 1));

    // Set bounding sphere to prevent Three.js frustum culling from hiding our particles
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), TUNNEL_DEPTH);

    const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
            uTime: { value: 0 },
            uSpawnProgress: { value: 0 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);

    function update(elapsedTime: number, spawnProgress: number) {
        material.uniforms.uTime.value = elapsedTime;
        material.uniforms.uSpawnProgress.value = spawnProgress;
    }

    function dispose() {
        geometry.dispose();
        material.dispose();
    }

    return { points, material, update, dispose };
}
