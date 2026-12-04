"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useUIStore } from "@/store/ui";
import { cn } from "@/lib/cn";

export function CustomCursor() {
  const isTouch = useUIStore((s) => s.isTouch);
  const reducedMotion = useUIStore((s) => s.reducedMotion);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const left = useSpring(x, { stiffness: 700, damping: 45, mass: 0.2 });
  const top = useSpring(y, { stiffness: 700, damping: 45, mass: 0.2 });

  useEffect(() => {
    if (isTouch || reducedMotion) {
      document.documentElement.classList.remove("custom-cursor-active");
      return;
    }

    document.documentElement.classList.add("custom-cursor-active");

    const onMove = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, [role='button'], [data-cursor]"),
      );
      setActive(interactive);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [isTouch, reducedMotion, x, y]);

  if (isTouch || reducedMotion) return null;

  return (
    <motion.div
      aria-hidden
      className={cn(
        "pointer-events-none fixed z-[100] -translate-x-1/2 -translate-y-1/2 mix-blend-difference transition-opacity duration-150",
        visible ? "opacity-100" : "opacity-0",
      )}
      style={{ left, top }}
    >
      <span
        className={cn(
          "block rounded-[1px] bg-white transition-[width,height,opacity] duration-200 ease-out",
          active ? "h-2.5 w-2.5 opacity-100" : "h-1.5 w-1.5 opacity-80",
        )}
      />
    </motion.div>
  );
}
