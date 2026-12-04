"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useUIStore } from "@/store/ui";

export function CustomCursor() {
  const isTouch = useUIStore((s) => s.isTouch);
  const reducedMotion = useUIStore((s) => s.reducedMotion);
  const ringX = useMotionValue(-100);
  const ringY = useMotionValue(-100);
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const springX = useSpring(ringX, { stiffness: 280, damping: 28 });
  const springY = useSpring(ringY, { stiffness: 280, damping: 28 });
  const hovering = useRef(false);

  useEffect(() => {
    if (isTouch || reducedMotion) {
      document.documentElement.classList.remove("custom-cursor-active");
      return;
    }

    document.documentElement.classList.add("custom-cursor-active");

    const move = (event: MouseEvent) => {
      ringX.set(event.clientX - 18);
      ringY.set(event.clientY - 18);
      dotX.set(event.clientX - 3);
      dotY.set(event.clientY - 3);
    };

    const over = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      hovering.current = Boolean(
        target?.closest("a, button, [data-cursor='hover']"),
      );
      document.documentElement.dataset.cursorHover = hovering.current
        ? "true"
        : "false";
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [dotX, dotY, isTouch, reducedMotion, ringX, ringY]);

  if (isTouch || reducedMotion) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] size-9 rounded-full border border-white/35 mix-blend-difference"
        style={{ x: springX, y: springY }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] size-1.5 rounded-full bg-white mix-blend-difference"
        style={{ x: dotX, y: dotY }}
      />
    </>
  );
}
