"use client";

import dynamic from "next/dynamic";
import { Suspense, useEffect, useState } from "react";
import { useUIStore } from "@/store/ui";

const R3FCanvas = dynamic(
  () => import("@react-three/fiber").then((mod) => mod.Canvas),
  { ssr: false },
);

const ChromeSculpture = dynamic(
  () =>
    import("@/components/three/ChromeSculpture").then(
      (mod) => mod.ChromeSculpture,
    ),
  { ssr: false },
);

function WebGLFallback() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(79,140,255,0.18),transparent_55%),linear-gradient(180deg,#0a0a0a,#050505)]" />
  );
}

export function HeroCanvas() {
  const reducedMotion = useUIStore((s) => s.reducedMotion);
  const isTouch = useUIStore((s) => s.isTouch);
  const [supported, setSupported] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
    setReady(true);
  }, []);

  if (!ready) return <WebGLFallback />;
  if (!supported || reducedMotion) return <WebGLFallback />;

  return (
    <div className="absolute inset-0">
      <Suspense fallback={<WebGLFallback />}>
        <R3FCanvas
          dpr={isTouch ? [1, 1.25] : [1, 1.5]}
          camera={{
            position: isTouch ? [0, 0.15, 4.8] : [0, 0.2, 4.2],
            fov: isTouch ? 46 : 42,
          }}
          gl={{
            antialias: !isTouch,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <ChromeSculpture variant="hero" shape="knot" />
        </R3FCanvas>
      </Suspense>
    </div>
  );
}
