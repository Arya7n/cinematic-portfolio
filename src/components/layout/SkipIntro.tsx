"use client";

import { useEffect } from "react";
import { useUIStore } from "@/store/ui";

/**
 * The opening intro only belongs to the home page. Pages that mount this
 * component mark it as finished so the header becomes visible and the intro
 * does not replay when the visitor navigates to the home page afterwards.
 */
export function SkipIntro() {
  const setPreloaderDone = useUIStore((s) => s.setPreloaderDone);

  useEffect(() => {
    setPreloaderDone(true);
  }, [setPreloaderDone]);

  return null;
}
