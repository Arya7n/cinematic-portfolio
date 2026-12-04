"use client";

import dynamic from "next/dynamic";
import { Suspense, useEffect, useRef, useState } from "react";
import { useUIStore } from "@/store/ui";
import { cn } from "@/lib/cn";
import type { ChromeShape } from "@/components/three/ChromeSculpture";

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

type Props = {
  shape?: ChromeShape;
  className?: string;
  /** Soft fade so the object sits in the layout without a hard box */
  fade?: boolean;
};

export function AccentCanvas({
  shape = "knot",
  className,
  fade = true,
}: Props) {
  const reducedMotion = useUIStore((s) => s.reducedMotion);
  const isTouch = useUIStore((s) => s.isTouch);
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "80px", threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (reducedMotion || !supported) {
    return (
      <div
        ref={ref}
        aria-hidden
        className={cn(
          "pointer-events-none relative overflow-hidden rounded-full",
          "bg-[radial-gradient(circle_at_50%_45%,rgba(180,195,220,0.28),rgba(79,140,255,0.08)_42%,transparent_70%)]",
          className,
        )}
      />
    );
  }

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none relative", className)}
    >
      {fade && (
        <div className="absolute inset-0 z-[1] rounded-[inherit] bg-[radial-gradient(circle_at_center,transparent_30%,rgba(5,5,5,0.55)_78%,rgba(5,5,5,0.92)_100%)]" />
      )}
      {inView && (
        <Suspense fallback={null}>
          <div className="absolute inset-0">
            <R3FCanvas
              dpr={isTouch ? [1, 1.1] : [1, 1.35]}
              camera={{ position: [0, 0.1, 3.4], fov: 40 }}
              gl={{
                antialias: false,
                alpha: true,
                powerPreference: "high-performance",
              }}
              style={{ width: "100%", height: "100%" }}
            >
              <ChromeSculpture variant="mini" shape={shape} />
            </R3FCanvas>
          </div>
        </Suspense>
      )}
    </div>
  );
}
