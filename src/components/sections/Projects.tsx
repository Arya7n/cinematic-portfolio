"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { featuredProjects, moreProjects } from "@/data/projects";
import { cn } from "@/lib/cn";

export function Projects() {
  return (
    <section id="work" className="relative border-t border-line py-24 md:py-36">
      <div className="section-pad">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-6">Scene 05 — Selected work</p>
            <TextReveal
              as="h2"
              text="Projects"
              className="display text-[clamp(3rem,8vw,6rem)]"
            />
          </div>
          <a
            href="https://github.com/Arya7n"
            target="_blank"
            rel="noreferrer"
            className="eyebrow text-silver hover:text-accent"
          >
            All repositories on GitHub
          </a>
        </div>

        <div className="mt-16 space-y-8">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.id}>
              <Link
                href={`/projects/${project.slug}`}
                className="group grid gap-6 border-t border-line py-10 transition md:grid-cols-[0.2fr_1fr_0.8fr] md:items-end"
                data-cursor="hover"
              >
                <p className="mono text-sm text-accent">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="display text-4xl transition group-hover:text-accent md:text-5xl">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="size-5 opacity-0 transition group-hover:opacity-100" />
                  </div>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 md:justify-end">
                  {project.tech.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 px-3 py-1 text-xs text-silver"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <p className="eyebrow mb-8">More projects</p>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {moreProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.03}>
                <Link
                  href={`/projects/${project.slug}`}
                  className={cn(
                    "group block border border-line bg-bg-elevated/60 p-6 transition hover:border-accent/40",
                  )}
                  data-cursor="hover"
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
