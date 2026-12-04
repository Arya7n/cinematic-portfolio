"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { AccentCanvas } from "@/components/three/AccentCanvas";
import { featuredProjects, moreProjects } from "@/data/projects";
import { cn } from "@/lib/cn";

export function Projects() {
  return (
    <section id="work" className="relative overflow-hidden border-t border-line section-block">
      <AccentCanvas
        shape="torus"
        className="pointer-events-none absolute top-10 -right-8 h-32 w-32 opacity-45 sm:top-16 sm:right-4 sm:h-44 sm:w-44"
      />
      <div className="section-pad relative">
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-6">
          <div>
            <p className="eyebrow mb-4 sm:mb-6">Scene 05 — Selected work</p>
            <TextReveal
              as="h2"
              text="Projects"
              className="display text-[clamp(2.6rem,8vw,6rem)]"
            />
          </div>
          <a
            href="https://github.com/Arya7n"
            target="_blank"
            rel="noreferrer"
            className="eyebrow touch-target inline-flex items-center text-silver hover:text-accent"
            data-cursor="open"
          >
            All repositories on GitHub
          </a>
        </div>

        <div className="mt-10 space-y-2 sm:mt-14 md:mt-16 md:space-y-4">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.id}>
              <Link
                href={`/projects/${project.slug}`}
                className="group grid gap-4 border-t border-line py-7 transition sm:gap-6 sm:py-9 md:grid-cols-[0.15fr_1fr_0.85fr] md:items-end md:py-10"
                data-cursor="view"
              >
                <p className="mono text-xs text-accent sm:text-sm">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className="min-w-0">
                  <div className="flex items-start gap-3">
                    <h3 className="display text-[clamp(1.8rem,5vw,3.2rem)] transition group-hover:text-accent">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="mt-2 size-4 shrink-0 opacity-60 transition group-hover:opacity-100 sm:size-5 md:opacity-0" />
                  </div>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:mt-4 md:text-base">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 md:justify-end">
                  {project.tech.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="glass-chip rounded-full px-3 py-1 text-[11px] text-silver sm:text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 sm:mt-20">
          <p className="eyebrow mb-6 sm:mb-8">More projects</p>
          <div className="grid gap-3 sm:gap-4 md:grid-cols-2 xl:grid-cols-3">
            {moreProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.03}>
                <Link
                  href={`/projects/${project.slug}`}
                  className={cn(
                    "glass group block h-full rounded-2xl p-5 transition hover:border-white/25 sm:p-6",
                  )}
                  data-cursor="view"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="display text-2xl group-hover:text-accent">
                      {project.title}
                    </h3>
                    {project.status === "in-progress" && (
                      <span className="mono text-[10px] text-accent">
                        In progress
                      </span>
                    )}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <p className="mt-5 text-xs text-silver">
                    {project.tech.join(" · ")}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
