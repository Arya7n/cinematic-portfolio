"use client";

import { useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { skillCategories } from "@/data/skills";
import { cn } from "@/lib/cn";

export function Technology() {
  const [active, setActive] = useState(skillCategories[0]?.id);

  const activeCategory =
    skillCategories.find((category) => category.id === active) ??
    skillCategories[0];

  return (
    <section id="tech" className="relative border-t border-line py-24 md:py-36">
      <div className="section-pad">
        <p className="eyebrow mb-6">Scene 04 — Technology</p>
        <TextReveal
          as="h2"
          text="Ecosystem"
          className="display text-[clamp(3rem,8vw,6rem)]"
        />
        <Reveal>
          <p className="mt-6 max-w-2xl text-silver">
            Technologies from the live portfolio, grouped for clarity — hover a
            category to inspect the constellation.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-2">
            {skillCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                onMouseEnter={() => setActive(category.id)}
                onFocus={() => setActive(category.id)}
                onClick={() => setActive(category.id)}
                className={cn(
                  "flex w-full items-center justify-between border-b border-line px-1 py-4 text-left transition",
                  active === category.id
                    ? "text-white"
                    : "text-white/40 hover:text-white/80",
                )}
              >
                <span className="display text-2xl md:text-3xl">
                  {category.title}
                </span>
                <span className="mono text-xs text-accent">
                  {String(category.items.length).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>

          <Reveal>
            <div className="relative min-h-[320px] overflow-hidden rounded-[2rem] border border-line bg-charcoal/80 p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(79,140,255,0.16),transparent_45%)]" />
              <p className="eyebrow relative text-accent">{activeCategory.title}</p>
              <div className="relative mt-8 flex flex-wrap gap-3">
                {activeCategory.items.map((item, index) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-silver"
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
