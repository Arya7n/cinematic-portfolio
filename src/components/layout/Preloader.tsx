"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { profile } from "@/data/profile";
import { useUIStore } from "@/store/ui";
import { cn } from "@/lib/cn";

const PHASES = [
  { at: 0, label: "Boot sequence", code: "01 INIT" },
  { at: 18, label: "Mounting systems", code: "02 CORE" },
  { at: 42, label: "Composing scenes", code: "03 SCENE" },
  { at: 68, label: "Lighting canvas", code: "04 LIGHT" },
  { at: 88, label: "Finalizing", code: "05 SYNC" },
  { at: 100, label: "Ready", code: "06 LIVE" },
] as const;

const DIGITS = Array.from({ length: 10 }, (_, i) => String(i));

function RollingDigit({
  value,
  place,
}: {
  value: number;
  place: "hundreds" | "tens" | "ones";
}) {
  const digit =
    place === "hundreds"
      ? Math.floor(value / 100)
      : place === "tens"
        ? Math.floor((value % 100) / 10)
        : value % 10;

  return (
    <span className="relative inline-block h-[0.9em] w-[0.58em] overflow-hidden">
      <motion.span
        className="absolute inset-x-0 top-0 will-change-transform"
        animate={{ y: `${-digit * 10}%` }}
        transition={{
          type: "spring",
          stiffness: 160,
          damping: 24,
          mass: 0.65,
        }}
      >
        {DIGITS.map((d) => (
          <span
            key={`${place}-${d}`}
            className="flex h-[1em] items-center justify-center leading-none"
          >
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function ProgressTicks({ progress }: { progress: number }) {
  const ticks = 32;
  return (
    <div className="flex h-3 w-full items-end gap-[3px] sm:gap-1">
      {Array.from({ length: ticks }, (_, i) => {
        const threshold = ((i + 1) / ticks) * 100;
        const on = progress >= threshold;
        const near = Math.abs(progress - threshold) < 4;
        return (
          <span
            key={i}
            className={cn(
              "flex-1 rounded-[1px] transition-[height,background-color,opacity] duration-200",
              on ? "bg-accent opacity-100" : "bg-white/12 opacity-70",
              near && on ? "h-full" : on ? "h-[70%]" : "h-[35%]",
              i % 8 === 7 && "bg-white/25",
            )}
          />
        );
      })}
    </div>
  );
}

export function Preloader() {
  const setPreloaderDone = useUIStore((s) => s.setPreloaderDone);
  const reducedMotion = useUIStore((s) => s.reducedMotion);
  const isTouch = useUIStore((s) => s.isTouch);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [stackIndex, setStackIndex] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const parallaxY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const phase = useMemo(() => {
    return [...PHASES].reverse().find((item) => progress >= item.at) ?? PHASES[0];
  }, [progress]);

  const stack = profile.focusStack;

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      setVisible(false);
      setPreloaderDone(true);
      return;
    }

    let frame = 0;
    let current = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const delta = Math.min(32, now - last);
      last = now;

      // Ease: fast start, cinematic settle near the end
      const speed =
        current < 55
          ? 0.085
          : current < 82
            ? 0.045
            : current < 96
              ? 0.022
              : 0.012;

      current = Math.min(100, current + delta * speed);
      setProgress(Math.floor(current));

      if (current < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        window.setTimeout(() => setExiting(true), 420);
        window.setTimeout(() => {
          setVisible(false);
          setPreloaderDone(true);
        }, 1350);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion, setPreloaderDone]);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setStackIndex((prev) => (prev + 1) % stack.length);
    }, 420);
    return () => window.clearInterval(id);
  }, [reducedMotion, stack.length]);

  useEffect(() => {
    if (isTouch || reducedMotion) return;
    const onMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 24;
      const y = (event.clientY / window.innerHeight - 0.5) * 16;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [isTouch, mouseX, mouseY, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[90] overflow-hidden bg-bg"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          {/* Atmosphere */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(79,140,255,0.14),transparent_35%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.04),transparent_40%)]" />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-accent/10 to-transparent"
            animate={{ top: ["-10%", "110%"] }}
            transition={{ duration: 2.4, ease: "linear", repeat: Infinity }}
          />

          <motion.div
            className="relative flex h-full flex-col justify-between px-5 pt-[calc(1.5rem+var(--safe-top))] pb-[calc(1.5rem+var(--safe-bottom))] sm:px-8 md:px-12"
            animate={
              exiting
                ? { y: "-108%", transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] } }
                : { y: 0 }
            }
          >
            {/* Top meta */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow text-accent">{phase.code}</p>
                <p className="mt-2 text-sm text-silver sm:text-base">
                  {profile.name}
                </p>
              </div>
              <div className="text-right">
                <p className="eyebrow">Frame</p>
                <p className="mono mt-2 text-xs text-silver">
                  {String(Math.round(progress * 24)).padStart(4, "0")} / 2400
                </p>
              </div>
            </div>

            {/* Center counter */}
            <div className="relative mx-auto w-full max-w-6xl">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <motion.p
                  key={phase.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="display text-2xl text-white/80 sm:text-3xl md:text-4xl"
                >
                  {phase.label}
                </motion.p>
                <div className="flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-accent animate-pulse" />
                  <p className="eyebrow text-silver">Live load</p>
                </div>
              </div>

              <motion.div
                style={{ x: parallaxX, y: parallaxY }}
                className="display relative flex items-baseline text-[clamp(5.5rem,22vw,14rem)] leading-none text-white"
              >
                <span className="absolute -top-6 left-0 eyebrow text-white/35 sm:-top-8">
                  Progress
                </span>
                <RollingDigit value={progress} place="hundreds" />
                <RollingDigit value={progress} place="tens" />
                <RollingDigit value={progress} place="ones" />
                <span className="ml-2 self-start pt-[0.18em] text-[0.28em] text-accent">
                  %
                </span>
              </motion.div>

              <div className="mt-8 sm:mt-10">
                <ProgressTicks progress={progress} />
                <div className="mt-4 flex items-center justify-between gap-4">
                  <p className="mono text-[10px] text-muted sm:text-xs">
                    00
                  </p>
                  <div className="h-px flex-1 overflow-hidden bg-white/10">
                    <motion.div
                      className="h-full bg-white"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="mono text-[10px] text-muted sm:text-xs">
                    100
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-[1.2fr_0.8fr] sm:items-center">
                <div className="overflow-hidden">
                  <p className="eyebrow mb-2">Systems online</p>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={stack[stackIndex]}
                      initial={{ y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -18, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="display text-xl text-silver sm:text-2xl md:text-3xl"
                    >
                      {stack[stackIndex]}
                    </motion.p>
                  </AnimatePresence>
                </div>
                <div className="sm:text-right">
                  <p className="eyebrow mb-2">Destination</p>
                  <p className="text-sm text-muted sm:text-base">
                    {profile.heroHeadline}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom */}
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Portfolio</p>
                <p className="mt-2 max-w-xs text-sm text-muted">
                  Cinematic experience · Backend-focused engineering
                </p>
              </div>
              <p
                className={cn(
                  "display text-4xl transition-colors duration-300 sm:text-5xl",
                  progress >= 100 ? "text-accent" : "text-white/25",
                )}
              >
                {progress >= 100 ? "GO" : "…"}
              </p>
            </div>
          </motion.div>

          {/* Hard wipe overlay near the end */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-bg"
            initial={{ scaleY: 0 }}
            animate={
              exiting
                ? {
                    scaleY: 1,
                    transition: {
                      delay: 0.35,
                      duration: 0.55,
                      ease: [0.76, 0, 0.24, 1],
                    },
                  }
                : { scaleY: 0 }
            }
            style={{ originY: 1 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
