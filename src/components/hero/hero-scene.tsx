"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function ParticleField() {
  const points = useRef<THREE.Points>(null!);

  const geometry = useMemo(() => {
    const count = 520;
    const positions = new Float32Array(count * 3);

    for (let index = 0; index < count; index += 1) {
      const seed = (index * 9301 + 49297) % 233280 / 233280;
      const radius = 2.1 + seed * 2.7;
      const angle = ((index * 137.5) % 360) * (Math.PI / 180);
      const height = (((index * 47) % 100) / 100 - 0.5) * 4.4;

      positions[index * 3] = Math.cos(angle) * radius;
      positions[index * 3 + 1] = height;
      positions[index * 3 + 2] = Math.sin(angle) * radius;
    }

    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );

    return buffer;
  }, []);

  useFrame((state, delta) => {
    if (!points.current) return;

    points.current.rotation.y += delta * 0.025;
    points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.08;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        color="#f3c969"
        size={0.018}
        transparent
        opacity={0.65}
        sizeAttenuation
      />
    </points>
  );
}

function CoreObject() {
  const group = useRef<THREE.Group>(null!);

  useFrame((state, delta) => {
    if (!group.current) return;

    group.current.rotation.x += delta * 0.08;
    group.current.rotation.y += delta * 0.12;

    group.current.position.x = THREE.MathUtils.lerp(
      group.current.position.x,
      state.pointer.x * 0.28,
      0.035,
    );

    group.current.position.y = THREE.MathUtils.lerp(
      group.current.position.y,
      state.pointer.y * 0.18,
      0.035,
    );
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.15, 2]} />
        <meshPhysicalMaterial
          color="#e7b949"
          emissive="#6a4a0a"
          emissiveIntensity={0.65}
          roughness={0.2}
          metalness={0.65}
          transmission={0.1}
          transparent
          opacity={0.9}
        />
      </mesh>

      <mesh scale={1.45}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial
          color="#4d9eff"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>

      <pointLight color="#f0bd46" intensity={3} distance={6} />
      <pointLight color="#4d9eff" intensity={2} distance={5} position={[2, 1, 2]} />
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <ParticleField />
      <CoreObject />

    </>
  );
}

export default function HeroScene() {
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 42 }}
      dpr={[1, 1.25]}
      frameloop={reducedMotion ? "demand" : "always"}
      gl={{ antialias: true, alpha: true }}
      fallback={<div className="scene-fallback" />}
    >
      <Scene />
    </Canvas>
  );
}
