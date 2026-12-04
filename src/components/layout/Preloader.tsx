"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "@/data/profile";
import { useUIStore } from "@/store/ui";

const ease = [0.22, 1, 0.36, 1] as const;
const cinematic = [0.76, 0, 0.24, 1] as const;

export function Preloader() {
  const setPreloaderDone = useUIStore((s) => s.setPreloaderDone);
  const reducedMotion = useUIStore((s) => s.reducedMotion);
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<"intro" | "title" | "hold" | "outro">(
    "intro",
  );

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      setPreloaderDone(true);
      return;
    }

    const timers = [
      window.setTimeout(() => setPhase("title"), 480),
      window.setTimeout(() => setPhase("hold"), 1680),
      window.setTimeout(() => setPhase("outro"), 2480),
      window.setTimeout(() => {
        setVisible(false);
        setPreloaderDone(true);
      }, 3400),
    ];

    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [reducedMotion, setPreloaderDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[90] overflow-hidden bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
        >
          {/* Soft atmospheric wash */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{
              opacity: phase === "outro" ? 0 : 1,
            }}
            transition={{ duration: 1.1, ease }}
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(28,36,56,0.55) 0%, rgba(0,0,0,1) 68%)",
            }}
          />

          {/* Subtle drifting light */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[42%] h-[42vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{
              opacity: phase === "outro" ? 0 : [0, 0.28, 0.18],
              scale: phase === "outro" ? 1.2 : [0.7, 1, 1.05],
            }}
            transition={{ duration: 2.4, ease }}
            style={{
              background:
                "radial-gradient(circle, rgba(79,140,255,0.45), transparent 70%)",
            }}
          />

          {/* Film letterbox */}
          <motion.div
            className="absolute inset-x-0 top-0 z-20 h-[9vh] bg-black sm:h-[11vh]"
            initial={{ y: "-100%" }}
            animate={{
              y: phase === "outro" ? "-100%" : 0,
            }}
            transition={{ duration: 0.9, ease: cinematic }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 z-20 h-[9vh] bg-black sm:h-[11vh]"
            initial={{ y: "100%" }}
            animate={{
              y: phase === "outro" ? "100%" : 0,
            }}
            transition={{ duration: 0.9, ease: cinematic }}
          />

          {/* Center title card */}
          <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
            <motion.div
              className="mb-7 h-px w-16 origin-center bg-white/50 sm:w-24"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{
                scaleX: phase === "intro" ? 0 : phase === "outro" ? 0 : 1,
                opacity: phase === "intro" ? 0 : phase === "outro" ? 0 : 1,
              }}
              transition={{ duration: 0.85, ease, delay: phase === "title" ? 0 : 0 }}
            />

            <div className="overflow-hidden pb-1">
              <motion.p
                className="eyebrow tracking-[0.35em] text-white/55"
                initial={{ y: "120%", opacity: 0 }}
                animate={{
                  y: phase === "intro" ? "120%" : 0,
                  opacity: phase === "outro" ? 0 : phase === "intro" ? 0 : 1,
                }}
                transition={{ duration: 0.9, ease, delay: 0.05 }}
              >
                A cinematic portfolio
              </motion.p>
            </div>

            <div className="mt-5 overflow-hidden">
              <motion.h1
                className="display text-[clamp(3.8rem,14vw,9.5rem)] text-white"
                initial={{ y: "115%", opacity: 0 }}
                animate={{
                  y: phase === "intro" ? "115%" : 0,
                  opacity: phase === "outro" ? 0 : phase === "intro" ? 0 : 1,
                  letterSpacing:
                    phase === "hold" || phase === "outro"
                      ? "-0.055em"
                      : "-0.03em",
                }}
                transition={{ duration: 1.05, ease, delay: 0.12 }}
              >
                {profile.name.toUpperCase()}
              </motion.h1>
            </div>

            <div className="mt-5 overflow-hidden">
              <motion.p
                className="text-sm text-white/45 sm:text-base"
                initial={{ y: "120%", opacity: 0 }}
                animate={{
                  y: phase === "intro" ? "120%" : phase === "title" ? "30%" : 0,
                  opacity:
                    phase === "intro" || phase === "outro"
                      ? 0
                      : phase === "title"
                        ? 0.35
                        : 1,
                }}
                transition={{ duration: 0.95, ease, delay: 0.28 }}
              >
                {profile.shortTitle}
              </motion.p>
            </div>

            <motion.div
              className="mt-10 h-px w-16 origin-center bg-white/50 sm:w-24"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{
                scaleX: phase === "intro" ? 0 : phase === "outro" ? 0 : 1,
                opacity: phase === "intro" ? 0 : phase === "outro" ? 0 : 1,
              }}
              transition={{ duration: 0.85, ease, delay: 0.2 }}
            />
          </div>

          {/* Corner marks */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === "outro" ? 0 : 0.45 }}
            transition={{ duration: 1, ease, delay: 0.4 }}
          >
            <span className="absolute top-[12vh] left-6 h-4 w-4 border-t border-l border-white/40 sm:left-10" />
            <span className="absolute top-[12vh] right-6 h-4 w-4 border-t border-r border-white/40 sm:right-10" />
            <span className="absolute bottom-[12vh] left-6 h-4 w-4 border-b border-l border-white/40 sm:left-10" />
            <span className="absolute right-6 bottom-[12vh] h-4 w-4 border-r border-b border-white/40 sm:right-10" />
          </motion.div>

          {/* Final iris / fade to experience */}
          <motion.div
            aria-hidden
            className="absolute inset-0 z-30 bg-bg"
            initial={{ clipPath: "circle(0% at 50% 50%)" }}
            animate={{
              clipPath:
                phase === "outro"
                  ? "circle(160% at 50% 50%)"
                  : "circle(0% at 50% 50%)",
            }}
            transition={{ duration: 0.95, ease: cinematic }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
