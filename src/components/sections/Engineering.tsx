"use client";

import { useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { architectureEdges, architectureNodes } from "@/data/architecture";
import { cn } from "@/lib/cn";

export function Engineering() {
  const [active, setActive] = useState(architectureNodes[0]?.id);
  const activeNode =
    architectureNodes.find((node) => node.id === active) ?? architectureNodes[0];

  return (
    <section
      id="engineering"
      className="relative border-t border-line py-24 md:py-36"
    >
      <div className="section-pad">
        <p className="eyebrow mb-6">Scene 06 — Engineering</p>
        <TextReveal
          as="h2"
          text="How I build"
          className="display text-[clamp(3rem,8vw,6rem)]"
        />
        <Reveal>
          <p className="mt-6 max-w-2xl text-silver">
            An architecture visualization grounded in systems I ship: NestJS /
            Express services, Redis + BullMQ, and PostgreSQL / MongoDB data
            layers. Interactive explanations only — not a fabricated production
            diagram.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-line bg-charcoal p-6 md:p-10">
              <div className="flex flex-wrap gap-3">
                {architectureNodes.map((node, index) => (
                  <button
                    key={node.id}
                    type="button"
                    onMouseEnter={() => setActive(node.id)}
                    onFocus={() => setActive(node.id)}
                    onClick={() => setActive(node.id)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm transition",
                      active === node.id
                        ? "border-accent bg-accent-soft text-white"
                        : "border-white/10 text-silver hover:border-white/30",
                    )}
                  >
                    <span className="mono mr-2 text-[10px] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {node.label}
                  </button>
                ))}
              </div>

              <div className="mt-10 hidden md:block">
                <svg viewBox="0 0 800 180" className="h-44 w-full" aria-hidden>
                  {architectureEdges.map(([from, to], index) => {
                    const fromIndex = architectureNodes.findIndex(
                      (n) => n.id === from,
                    );
                    const toIndex = architectureNodes.findIndex(
                      (n) => n.id === to,
                    );
                    const x1 = 70 + fromIndex * 120;
                    const x2 = 70 + toIndex * 120;
                    return (
                      <g key={`${from}-${to}`}>
                        <line
                          x1={x1}
                          y1="90"
                          x2={x2}
                          y2="90"
                          stroke="rgba(79,140,255,0.35)"
                          strokeWidth="2"
                        />
                        <circle
                          cx={70 + index * 40}
                          cy="90"
                          r="3"
                          fill="#4f8cff"
                          className="animate-pulse"
                        >
                          <animate
                            attributeName="cx"
                            values={`${x1};${x2};${x1}`}
                            dur={`${2 + index * 0.3}s`}
                            repeatCount="indefinite"
                          />
                        </circle>
                      </g>
                    );
                  })}
                  {architectureNodes.map((node, index) => (
                    <g key={node.id}>
                      <rect
                        x={30 + index * 120}
                        y="60"
                        width="80"
                        height="60"
                        rx="12"
                        fill={
                          active === node.id
                            ? "rgba(79,140,255,0.2)"
                            : "rgba(255,255,255,0.04)"
                        }
                        stroke={
                          active === node.id
                            ? "#4f8cff"
                            : "rgba(255,255,255,0.12)"
                        }
                      />
                      <text
                        x={70 + index * 120}
                        y="95"
                        textAnchor="middle"
                        fill="#f5f5f5"
                        fontSize="11"
                      >
                        {node.label.split(" ")[0]}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col justify-center border border-line bg-bg-elevated p-8">
              <p className="eyebrow text-accent">Active node</p>
              <h3 className="display mt-4 text-4xl">{activeNode.label}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {activeNode.detail}
              </p>
              <p className="mono mt-8 text-[10px] text-silver">
                Client → API Gateway → Backend Services → Redis / Queue →
                Database / Workers
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
