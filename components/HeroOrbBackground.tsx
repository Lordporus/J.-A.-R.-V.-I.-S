'use client';

import React, { memo, useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Icosahedron, Points, PointMaterial } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

// --- CONFIGURATION ---
const CONFIG = {
  colors: {
    core: '#06b6d4', // Cyan
    shell1: '#6366f1', // Indigo
    shell2: '#a855f7', // Purple
    particles: '#ffffff',
  },
  particleCount: 100,
  baseRadius: 2.2,
};

// Generate spherical particle positions once outside the component to keep it pure
const particlesPosition = new Float32Array(CONFIG.particleCount * 3);
for (let i = 0; i < CONFIG.particleCount; i++) {
  const u = Math.random();
  const v = Math.random();
  const theta = u * 2.0 * Math.PI;
  const phi = Math.acos(2.0 * v - 1.0);
  const r = CONFIG.baseRadius + Math.random() * 1.5;
  const sinPhi = Math.sin(phi);
  particlesPosition[i * 3] = r * sinPhi * Math.cos(theta);
  particlesPosition[i * 3 + 1] = r * sinPhi * Math.sin(theta);
  particlesPosition[i * 3 + 2] = r * Math.cos(phi);
}

function Orb() {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const shell1Ref = useRef<THREE.Mesh>(null);
  const shell2Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  useFrame((state, delta) => {
    if (document.hidden) return;
    if (!groupRef.current || !coreRef.current || !shell1Ref.current || !shell2Ref.current || !particlesRef.current) return;

    // Time-based rotation for the cinematic feel
    shell1Ref.current.rotation.x += delta * 0.15;
    shell1Ref.current.rotation.y += delta * 0.2;

    shell2Ref.current.rotation.x -= delta * 0.1;
    shell2Ref.current.rotation.y -= delta * 0.15;

    particlesRef.current.rotation.y += delta * 0.05;
    particlesRef.current.rotation.z += delta * 0.02;

    // Mouse interaction (Parallax tilt)
    // state.pointer is normalized between -1 and 1
    const targetX = (state.pointer.y * Math.PI) / 6;
    const targetY = (state.pointer.x * Math.PI) / 6;

    // Frame-rate-independent damping: factor = 1 - e^(-speed * delta)
    // Higher speed = more responsive. 10 gives snappy tracking with smooth tail.
    const tiltFactor = 1 - Math.exp(-10 * delta);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, tiltFactor);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, tiltFactor);

    // Magnetic distortion / Scale pulse based on mouse proximity to center
    // Use squared distance to avoid sqrt — clamped the same way
    const distSq = state.pointer.x * state.pointer.x + state.pointer.y * state.pointer.y;
    const intensity = Math.max(0, 1 - Math.sqrt(distSq)); // 1 at center, 0 at edges

    const scaleFactor = 1 - Math.exp(-8 * delta);

    // Core pulses slightly larger when cursor is near
    const targetScale = 1 + intensity * 0.2;
    coreRef.current.scale.setScalar(THREE.MathUtils.lerp(coreRef.current.scale.x, targetScale, scaleFactor));

    // Shells expand slightly as well
    const shellTargetScale = 1 + intensity * 0.1;
    shell1Ref.current.scale.setScalar(THREE.MathUtils.lerp(shell1Ref.current.scale.x, shellTargetScale, scaleFactor));
    shell2Ref.current.scale.setScalar(THREE.MathUtils.lerp(shell2Ref.current.scale.x, shellTargetScale, scaleFactor));
  });

  return (
    <group ref={groupRef}>
      {/* Inner Core */}
      <Sphere ref={coreRef} args={[1, 32, 32]}>
        <meshBasicMaterial color={CONFIG.colors.core} toneMapped={false} />
      </Sphere>

      {/* Shell 1 - Inner Energy Web */}
      <Icosahedron ref={shell1Ref} args={[1.4, 2]}>
        <meshBasicMaterial color={CONFIG.colors.shell1} wireframe transparent opacity={0.4} toneMapped={false} />
      </Icosahedron>

      {/* Shell 2 - Outer Energy Web */}
      <Icosahedron ref={shell2Ref} args={[1.8, 1]}>
        <meshBasicMaterial color={CONFIG.colors.shell2} wireframe transparent opacity={0.2} toneMapped={false} />
      </Icosahedron>

      {/* Particle Aura */}
      <Points ref={particlesRef} positions={particlesPosition} stride={3}>
        <PointMaterial transparent color={CONFIG.colors.particles} size={0.03} sizeAttenuation={true} depthWrite={false} toneMapped={false} opacity={0.6} />
      </Points>
    </group>
  );
}

export const HeroOrbBackground = memo(function HeroOrbBackground() {
  const [isMobile, setIsMobile] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const checkMobile = () => setIsMobile(window.matchMedia('(max-width: 768px)').matches);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="absolute inset-0 z-1 w-full h-full overflow-visible pointer-events-none bg-gradient-to-br from-[#070b14] to-[#0b1020] will-change-transform">
      {isClient && (
        <Canvas
          camera={{ position: [0, 0, isMobile ? 8 : 7], fov: isMobile ? 50 : 45 }}
          dpr={isMobile ? [1, 1] : [1, 1.5]}
          gl={{ antialias: false, powerPreference: 'high-performance' }}
          style={{ width: '100%', height: '100%' }}
        >
          <Orb />
          <EffectComposer enableNormalPass={false}>
            <Bloom luminanceThreshold={0.1} mipmapBlur intensity={isMobile ? 1.0 : 1.5} />
          </EffectComposer>
        </Canvas>
      )}

      {/* Vignette overlay to blend edges into the dark theme */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#070b14_100%)] opacity-80" />

      {/* Subtle noise texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />
    </div>
  );
});
