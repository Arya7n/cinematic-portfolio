"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "@/data/profile";
import { useUIStore } from "@/store/ui";

export function Preloader() {
  const setPreloaderDone = useUIStore((s) => s.setPreloaderDone);
  const reducedMotion = useUIStore((s) => s.reducedMotion);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      setVisible(false);
      setPreloaderDone(true);
      return;
    }

    let frame = 0;
    let current = 0;
    const tick = () => {
      current = Math.min(100, current + (current < 70 ? 2.4 : current < 90 ? 1.2 : 0.6));
      setProgress(Math.floor(current));
      if (current < 100) {
        frame = window.setTimeout(tick, 18);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          setPreloaderDone(true);
        }, 320);
      }
    };
    frame = window.setTimeout(tick, 80);
    return () => window.clearTimeout(frame);
  }, [reducedMotion, setPreloaderDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-bg px-5 pt-[calc(1.5rem+var(--safe-top))] pb-[calc(1.5rem+var(--safe-bottom))] sm:px-6 sm:py-8 md:px-10"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="flex items-start justify-between">
            <p className="eyebrow text-silver">{profile.name}</p>
            <p className="eyebrow">{profile.shortTitle}</p>
          </div>

          <div className="mx-auto w-full max-w-5xl">
            <motion.p
              className="display text-[clamp(3rem,12vw,9rem)] text-white"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              ARYAN
            </motion.p>
            <div className="mt-8 h-px w-full overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-accent"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-4 flex items-end justify-between">
              <p className="max-w-sm text-sm text-muted md:text-base">
                Cinematic developer portfolio
              </p>
              <p className="display text-5xl text-silver md:text-7xl">
                {String(progress).padStart(3, "0")}
              </p>
            </div>
          </div>

          <p className="eyebrow">Loading experience</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
