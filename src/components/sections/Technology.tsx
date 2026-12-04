"use client";

import { useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { AccentCanvas } from "@/components/three/AccentCanvas";
import { skillCategories } from "@/data/skills";
import { cn } from "@/lib/cn";

export function Technology() {
  const [active, setActive] = useState(skillCategories[0]?.id);

  const activeCategory =
    skillCategories.find((category) => category.id === active) ??
    skillCategories[0];

  return (
    <section id="tech" className="relative overflow-hidden border-t border-line section-block">
      <AccentCanvas
        shape="torus"
        className="pointer-events-none absolute -left-10 bottom-8 h-36 w-36 opacity-55 sm:bottom-16 sm:left-4 sm:h-44 sm:w-44 lg:h-56 lg:w-56"
      />
      <div className="section-pad relative">
        <p className="eyebrow mb-4 sm:mb-6">Scene 04 — Technology</p>
        <TextReveal
          as="h2"
          text="Ecosystem"
          className="display text-[clamp(2.6rem,8vw,6rem)]"
        />
        <Reveal>
          <p className="mt-5 max-w-2xl text-sm text-silver sm:mt-6 sm:text-base">
            Technologies from the live portfolio, grouped for clarity — select a
            category to inspect the constellation.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div className="space-y-1 sm:space-y-2">
            {skillCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                onMouseEnter={() => setActive(category.id)}
                onFocus={() => setActive(category.id)}
                onClick={() => setActive(category.id)}
                data-cursor="view"
                className={cn(
                  "flex w-full items-center justify-between gap-3 border-b border-line px-1 py-3.5 text-left transition sm:py-4",
                  active === category.id
                    ? "text-white"
                    : "text-white/40 hover:text-white/80",
                )}
              >
                <span className="display text-xl sm:text-2xl md:text-3xl">
                  {category.title}
                </span>
                <span className="mono shrink-0 text-xs text-accent">
                  {String(category.items.length).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>

          <Reveal>
            <div className="glass relative min-h-[240px] overflow-hidden rounded-[1.25rem] p-5 sm:min-h-[320px] sm:rounded-[2rem] sm:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(79,140,255,0.14),transparent_45%)]" />
              <AccentCanvas
                shape="knot"
                fade={false}
                className="absolute -right-6 -bottom-8 h-28 w-28 opacity-50 sm:h-36 sm:w-36"
              />
              <p className="eyebrow relative text-accent">{activeCategory.title}</p>
              <div className="relative mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
                {activeCategory.items.map((item, index) => (
                  <span
                    key={item}
                    className="glass-chip rounded-full px-3 py-1.5 text-xs text-silver sm:px-4 sm:py-2 sm:text-sm"
                    style={{
                      transform: `translateY(${(index % 3) * 4}px)`,
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
                aria-hidden
              >
                <line
                  x1="10%"
                  y1="80%"
                  x2="90%"
                  y2="25%"
                  stroke="rgba(79,140,255,0.5)"
                  strokeWidth="1"
                />
                <line
                  x1="15%"
                  y1="30%"
                  x2="85%"
                  y2="75%"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="1"
                />
              </svg>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
