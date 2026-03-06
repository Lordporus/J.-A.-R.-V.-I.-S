/**
 * sphere-builder.ts
 *
 * Creates the AI core sphere with two visual layers:
 * 1. A glowing mesh sphere (soft radial glow via ShaderMaterial)
 * 2. Fibonacci-distributed surface points (neural network lattice)
 *
 * Both are placed at SPHERE_Z and controlled by the loader state machine.
 */

import * as THREE from 'three';

// ── Configuration ──────────────────────────────────────────────
export const SPHERE_POSITION = new THREE.Vector3(0, 0, -25);
export const SPHERE_RADIUS = 3;
const LATTICE_POINTS = 200;

// ── Fibonacci Sphere Distribution ──────────────────────────────
// Generates evenly-spaced points on a sphere surface
function fibonacciSphere(count: number, radius: number): Float32Array {
    const positions = new Float32Array(count * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5)); // ~2.399

    for (let i = 0; i < count; i++) {
        const y = 1 - (i / (count - 1)) * 2; // -1 to 1
        const radiusAtY = Math.sqrt(1 - y * y);
        const theta = goldenAngle * i;

        const i3 = i * 3;
        positions[i3] = Math.cos(theta) * radiusAtY * radius;
        positions[i3 + 1] = y * radius;
        positions[i3 + 2] = Math.sin(theta) * radiusAtY * radius;
    }

    return positions;
}

// ── Glow Sphere Shaders ────────────────────────────────────────
const glowVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const glowFragmentShader = /* glsl */ `
  uniform float uOpacity;
  uniform float uPulse;

  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    // Fresnel-based glow: brightest at edges (silhouette), darker at center
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = 1.0 - abs(dot(viewDir, vNormal));
    fresnel = pow(fresnel, 2.0);

    // Pulsing intensity
    float pulse = 0.7 + 0.3 * sin(uPulse);

    // JARVIS cyan: #00d9ff
    vec3 color = vec3(0.0, 0.85, 1.0);

    float alpha = fresnel * uOpacity * pulse * 0.6;

    gl_FragColor = vec4(color, alpha);
  }
`;

// ── Sphere Builder ─────────────────────────────────────────────

export interface AISphere {
    group: THREE.Group;
    glowMesh: THREE.Mesh;
    latticePoints: THREE.Points;
    /** Pre-computed lattice target positions (local space) */
    latticePositions: Float32Array;
    /** Update glow opacity and pulse */
    update: (opacity: number, elapsed: number, latticeOpacity: number) => void;
    dispose: () => void;
}

export function createAISphere(): AISphere {
    const group = new THREE.Group();
    group.position.copy(SPHERE_POSITION);

    // ── 1. Glow Mesh ────────────────────────────────────────────
    const glowGeometry = new THREE.SphereGeometry(SPHERE_RADIUS, 32, 32);
    const glowMaterial = new THREE.ShaderMaterial({
        vertexShader: glowVertexShader,
        fragmentShader: glowFragmentShader,
        uniforms: {
            uOpacity: { value: 0 },
            uPulse: { value: 0 },
        },
        transparent: true,
        depthWrite: false,
        side: THREE.FrontSide,
        blending: THREE.AdditiveBlending,
    });
    const glowMesh = new THREE.Mesh(glowGeometry, glowMaterial);
    group.add(glowMesh);

    // ── 2. Inner core (solid small sphere) ──────────────────────
    const coreGeometry = new THREE.SphereGeometry(SPHERE_RADIUS * 0.3, 16, 16);
    const coreMaterial = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0x00d9ff),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    group.add(coreMesh);

    // ── 3. Lattice Points (Fibonacci sphere) ────────────────────
    const latticePositions = fibonacciSphere(LATTICE_POINTS, SPHERE_RADIUS);
    const latticeGeometry = new THREE.BufferGeometry();
    latticeGeometry.setAttribute('position', new THREE.BufferAttribute(latticePositions.slice(), 3));
    latticeGeometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), SPHERE_RADIUS * 2);

    const latticeMaterial = new THREE.PointsMaterial({
        color: 0x00d9ff,
        size: 0.12,
        transparent: true,
        opacity: 0,
        sizeAttenuation: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
    });
    const latticePoints = new THREE.Points(latticeGeometry, latticeMaterial);
    group.add(latticePoints);

    // ── Update ──────────────────────────────────────────────────
    function update(opacity: number, elapsed: number, latticeOpacity: number) {
        // Glow sphere
        glowMaterial.uniforms.uOpacity.value = opacity;
        glowMaterial.uniforms.uPulse.value = elapsed * 3.0;

        // Inner core
        coreMaterial.opacity = opacity * 0.5;

        // Lattice
        latticeMaterial.opacity = latticeOpacity;

        // Slow rotation for the "alive" feeling
        group.rotation.y = elapsed * 0.2;
        group.rotation.x = Math.sin(elapsed * 0.15) * 0.1;
    }

    // ── Dispose ─────────────────────────────────────────────────
    function dispose() {
        glowGeometry.dispose();
        glowMaterial.dispose();
        coreGeometry.dispose();
        coreMaterial.dispose();
        latticeGeometry.dispose();
        latticeMaterial.dispose();
    }

    return { group, glowMesh, latticePoints, latticePositions, update, dispose };
}
