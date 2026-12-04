"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useUIStore } from "@/store/ui";
import { cn } from "@/lib/cn";

type CursorMode = "default" | "view" | "open" | "mail" | "drag";

function resolveMode(target: HTMLElement | null): CursorMode {
  if (!target) return "default";
  const tagged = target.closest("[data-cursor]") as HTMLElement | null;
  const value = tagged?.dataset.cursor;
  if (
    value === "view" ||
    value === "open" ||
    value === "mail" ||
    value === "drag"
  ) {
    return value;
  }
  if (target.closest("a[href^='mailto:']")) return "mail";
  if (target.closest("a[target='_blank']")) return "open";
  if (target.closest("a, button, [role='button']")) return "view";
  return "default";
}

const LABELS: Record<CursorMode, string> = {
  default: "",
  view: "VIEW",
  open: "OPEN",
  mail: "MAIL",
  drag: "DRAG",
};

export function CustomCursor() {
  const isTouch = useUIStore((s) => s.isTouch);
  const reducedMotion = useUIStore((s) => s.reducedMotion);
  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const left = useSpring(x, { stiffness: 450, damping: 38, mass: 0.3 });
  const top = useSpring(y, { stiffness: 450, damping: 38, mass: 0.3 });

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
      setMode(resolveMode(event.target as HTMLElement | null));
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

  const active = mode !== "default";
  const label = LABELS[mode];

  return (
    <motion.div
      aria-hidden
      className={cn(
        "pointer-events-none fixed z-[100] -translate-x-1/2 -translate-y-1/2 mix-blend-difference transition-opacity duration-200",
        visible ? "opacity-100" : "opacity-0",
      )}
      style={{ left, top }}
    >
      <div
        className={cn(
          "relative transition-[width,height] duration-300 ease-out",
          active ? "h-16 w-16" : "h-8 w-8",
        )}
      >
        <span
          className={cn(
            "absolute top-0 left-0 border-t border-l border-white transition-all duration-300",
            active ? "h-4 w-4 border-accent" : "h-2.5 w-2.5",
          )}
        />
        <span
          className={cn(
            "absolute top-0 right-0 border-t border-r border-white transition-all duration-300",
            active ? "h-4 w-4 border-accent" : "h-2.5 w-2.5",
          )}
        />
        <span
          className={cn(
            "absolute bottom-0 left-0 border-b border-l border-white transition-all duration-300",
            active ? "h-4 w-4 border-accent" : "h-2.5 w-2.5",
          )}
        />
        <span
          className={cn(
            "absolute right-0 bottom-0 border-r border-b border-white transition-all duration-300",
            active ? "h-4 w-4 border-accent" : "h-2.5 w-2.5",
          )}
        />

        <span
          className={cn(
            "absolute top-1/2 left-1/2 h-px -translate-x-1/2 -translate-y-1/2 bg-white/85 transition-all duration-300",
            active ? "w-5" : "w-3",
          )}
        />
        <span
          className={cn(
            "absolute top-1/2 left-1/2 w-px -translate-x-1/2 -translate-y-1/2 bg-white/85 transition-all duration-300",
            active ? "h-5" : "h-3",
          )}
        />
        <span className="absolute top-1/2 left-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />

        <span
          className={cn(
            "absolute top-full left-1/2 mt-2 -translate-x-1/2 font-mono text-[9px] tracking-[0.28em] whitespace-nowrap text-white transition-all duration-300",
            active ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0",
          )}
        >
          {label}
        </span>
      </div>
    </motion.div>
  );
}
