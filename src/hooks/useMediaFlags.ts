"use client";

import { useEffect } from "react";
import { useUIStore } from "@/store/ui";

export function useMediaFlags() {
  const setReducedMotion = useUIStore((s) => s.setReducedMotion);
  const setIsTouch = useUIStore((s) => s.setIsTouch);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");

    const sync = () => {
      setReducedMotion(motionQuery.matches);
      setIsTouch(touchQuery.matches);
    };

    sync();
    motionQuery.addEventListener("change", sync);
    touchQuery.addEventListener("change", sync);
    return () => {
      motionQuery.removeEventListener("change", sync);
      touchQuery.removeEventListener("change", sync);
    };
  }, [setIsTouch, setReducedMotion]);
}
