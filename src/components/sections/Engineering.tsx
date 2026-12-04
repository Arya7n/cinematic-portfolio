"use client";

import { useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { AccentCanvas } from "@/components/three/AccentCanvas";
import { architectureEdges, architectureNodes } from "@/data/architecture";
import { cn } from "@/lib/cn";

export function Engineering() {
  const [active, setActive] = useState(architectureNodes[0]?.id);
  const activeNode =
    architectureNodes.find((node) => node.id === active) ?? architectureNodes[0];

  return (
    <section
      id="engineering"
      className="relative overflow-hidden border-t border-line section-block"
    >
      <AccentCanvas
        shape="icosa"
        className="pointer-events-none absolute top-24 -left-8 h-32 w-32 opacity-50 sm:h-44 sm:w-44 lg:left-4"
      />
      <div className="section-pad relative">
        <p className="eyebrow mb-4 sm:mb-6">Scene 06 — Engineering</p>
        <TextReveal
          as="h2"
          text="How I build"
          className="display text-[clamp(2.6rem,8vw,6rem)]"
        />
        <Reveal>
          <p className="mt-5 max-w-2xl text-sm text-silver sm:mt-6 sm:text-base">
            An architecture visualization grounded in systems I ship: NestJS /
            Express services, Redis + BullMQ, and PostgreSQL / MongoDB data
            layers. Interactive explanations only — not a fabricated production
            diagram.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:mt-14 sm:gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div className="glass relative overflow-hidden rounded-[1.25rem] p-4 sm:rounded-[2rem] sm:p-6 md:p-10">
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {architectureNodes.map((node, index) => (
                  <button
                    key={node.id}
                    type="button"
                    onMouseEnter={() => setActive(node.id)}
                    onFocus={() => setActive(node.id)}
                    onClick={() => setActive(node.id)}
                    data-cursor="view"
                    className={cn(
                      "rounded-full border px-3 py-2 text-xs transition sm:px-4 sm:text-sm",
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

              <div className="mt-8 scroll-x md:mt-10 md:overflow-visible">
                <svg
                  viewBox="0 0 800 180"
                  className="h-36 min-w-[36rem] w-full sm:h-44 md:min-w-0"
                  aria-hidden
                >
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
            <div className="glass flex h-full flex-col justify-center rounded-2xl p-5 sm:p-8">
              <p className="eyebrow text-accent">Active node</p>
              <h3 className="display mt-4 text-3xl sm:text-4xl">
                {activeNode.label}
              </h3>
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
