"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";
import { useUIStore } from "@/store/ui";

function ToroidalKnot() {
  const mesh = useRef<THREE.Mesh>(null);
  const reducedMotion = useUIStore((s) => s.reducedMotion);

  const geometry = useMemo(() => {
    const geo = new THREE.TorusKnotGeometry(1, 0.28, 180, 32, 2, 3);
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state) => {
    if (!mesh.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    mesh.current.rotation.x = t * 0.15;
    mesh.current.rotation.y = t * 0.22;
    mesh.current.position.y = Math.sin(t * 0.6) * 0.08;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.2}
      rotationIntensity={0.2}
      floatIntensity={0.35}
    >
      <mesh ref={mesh} geometry={geometry} scale={1.15}>
        <meshStandardMaterial
          color="#d8dee8"
          metalness={1}
          roughness={0.12}
          envMapIntensity={1.4}
        />
      </mesh>
    </Float>
  );
}

function Particles({ count = 100 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const reducedMotion = useUIStore((s) => s.reducedMotion);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    // Seeded generator keeps render pure and the particle field stable.
    let seed = 0x9e3779b9;
    const random = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (random() - 0.5) * 10;
      arr[i * 3 + 1] = (random() - 0.5) * 8;
      arr[i * 3 + 2] = (random() - 0.5) * 8;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!points.current || reducedMotion) return;
    points.current.rotation.y = state.clock.elapsedTime * 0.02;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color="#9eb7ff"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export function ChromeSculpture() {
  return (
    <>
      <color attach="background" args={["#050505"]} />
      <ambientLight intensity={0.2} />
      <spotLight
        position={[4, 6, 4]}
        angle={0.45}
        penumbra={0.7}
        intensity={2.6}
        color="#ffffff"
      />
      <spotLight
        position={[-5, -2, -3]}
        angle={0.5}
        penumbra={1}
        intensity={1.35}
        color="#4f8cff"
      />
      <directionalLight position={[2, 3, -4]} intensity={0.55} color="#a8b7ff" />
      <ToroidalKnot />
      <Particles />
      <Environment preset="city" environmentIntensity={0.85} />
    </>
  );
}
