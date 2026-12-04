"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";
import { useUIStore } from "@/store/ui";

export type ChromeShape = "knot" | "icosa" | "torus";
export type ChromeVariant = "hero" | "mini";

function useChromeGeometry(shape: ChromeShape, variant: ChromeVariant) {
  return useMemo(() => {
    if (shape === "icosa") {
      const geo = new THREE.IcosahedronGeometry(1, variant === "hero" ? 1 : 0);
      geo.computeVertexNormals();
      return geo;
    }
    if (shape === "torus") {
      const geo = new THREE.TorusGeometry(
        0.85,
        0.28,
        variant === "hero" ? 28 : 16,
        variant === "hero" ? 64 : 36,
      );
      geo.computeVertexNormals();
      return geo;
    }
    const geo = new THREE.TorusKnotGeometry(
      1,
      0.28,
      variant === "hero" ? 180 : 90,
      variant === "hero" ? 32 : 16,
      2,
      3,
    );
    geo.computeVertexNormals();
    return geo;
  }, [shape, variant]);
}

function ChromeMesh({
  shape,
  variant,
  scale = 1,
  speed = 1,
}: {
  shape: ChromeShape;
  variant: ChromeVariant;
  scale?: number;
  speed?: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const reducedMotion = useUIStore((s) => s.reducedMotion);
  const geometry = useChromeGeometry(shape, variant);

  useFrame((state) => {
    if (!mesh.current || reducedMotion) return;
    const t = state.clock.elapsedTime * speed;
    mesh.current.rotation.x = t * 0.18;
    mesh.current.rotation.y = t * 0.26;
    mesh.current.position.y = Math.sin(t * 0.7) * (variant === "hero" ? 0.08 : 0.05);
  });

  return (
    <Float
      speed={reducedMotion ? 0 : variant === "hero" ? 1.2 : 1.6}
      rotationIntensity={variant === "hero" ? 0.2 : 0.35}
      floatIntensity={variant === "hero" ? 0.35 : 0.5}
    >
      <mesh ref={mesh} geometry={geometry} scale={scale}>
        <meshStandardMaterial
          color="#d8dee8"
          metalness={1}
          roughness={variant === "hero" ? 0.12 : 0.16}
          envMapIntensity={variant === "hero" ? 1.4 : 1.15}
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
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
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

export function ChromeSculpture({
  variant = "hero",
  shape = "knot",
}: {
  variant?: ChromeVariant;
  shape?: ChromeShape;
}) {
  const isHero = variant === "hero";

  return (
    <>
      {isHero && <color attach="background" args={["#050505"]} />}
      <ambientLight intensity={isHero ? 0.2 : 0.35} />
      <spotLight
        position={[4, 6, 4]}
        angle={0.45}
        penumbra={0.7}
        intensity={isHero ? 2.6 : 1.8}
        color="#ffffff"
      />
      <spotLight
        position={[-5, -2, -3]}
        angle={0.5}
        penumbra={1}
        intensity={isHero ? 1.35 : 1}
        color="#4f8cff"
      />
      {!isHero && (
        <directionalLight position={[1, 2, 3]} intensity={0.45} color="#ffffff" />
      )}
      {isHero && (
        <directionalLight position={[2, 3, -4]} intensity={0.55} color="#a8b7ff" />
      )}
      <ChromeMesh
        shape={shape}
        variant={variant}
        scale={isHero ? 1.15 : shape === "icosa" ? 1.05 : 1}
        speed={isHero ? 1 : 1.15}
      />
      {isHero && <Particles />}
      <Environment
        preset="city"
        environmentIntensity={isHero ? 0.85 : 0.7}
      />
    </>
  );
}
