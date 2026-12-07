import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, GitBranch } from "lucide-react";
import type { Project } from "@/types";
import { MagneticButton } from "@/components/ui/MagneticButton";

function BulletSection({
  title,
  items,
  tone,
}: {
  title: string;
  items: string[];
  tone: "accent" | "neutral";
}) {
  return (
    <section className="glass rounded-2xl p-5 sm:p-7">
      <h2 className="display text-2xl sm:text-3xl">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className={
              tone === "accent"
                ? "border-l border-accent/40 pl-4 text-sm text-muted"
                : "border-l border-white/15 pl-4 text-sm text-muted"
            }
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <article className="min-h-[100svh] bg-bg text-white">
      <div className="section-pad pt-[calc(6.5rem+var(--safe-top))] pb-16 sm:pb-20">
        <Link
          href="/#work"
          data-cursor="view"
          className="touch-target inline-flex items-center gap-2 text-sm text-silver transition hover:text-accent"
        >
          <ArrowLeft className="size-4" />
          Back to work
        </Link>

        <p className="eyebrow mt-8 text-accent sm:mt-10">
          {project.featured ? "Featured project" : "Project"}
          {project.status === "in-progress" ? " · In progress" : ""}
        </p>
        <h1 className="display mt-4 max-w-5xl text-[clamp(2.4rem,9vw,7rem)]">
          {project.title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-silver sm:mt-6 sm:text-lg">
          {project.description}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {project.live && (
            <MagneticButton href={project.live} external dataCursor="open">
              Live demo <ArrowUpRight className="ml-2 size-4" />
            </MagneticButton>
          )}
          {project.github && (
            <MagneticButton href={project.github} external dataCursor="open">
              <GitBranch className="mr-2 size-4" /> GitHub
            </MagneticButton>
          )}
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-silver"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.image && (
          <figure className="mt-12 sm:mt-16">
            <div className="glass overflow-hidden rounded-2xl p-1.5 sm:p-2">
              <Image
                src={project.image}
                alt={`${project.title} — screenshot of the live site`}
                width={1440}
                height={900}
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="h-auto w-full rounded-xl"
                priority
              />
            </div>
            {project.live && (
              <figcaption className="mt-3 text-xs text-muted">
                Captured from the live deployment.
              </figcaption>
            )}
          </figure>
        )}

        <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 lg:grid-cols-2 lg:gap-10">
          <section className="glass rounded-2xl p-5 sm:p-7 lg:col-span-2">
            <h2 className="display text-2xl sm:text-3xl">Overview</h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
              {project.overview ?? project.description}
            </p>
          </section>

          {project.architectureNotes?.length ? (
            <BulletSection
              title="Architecture"
              items={project.architectureNotes}
              tone="accent"
            />
          ) : null}

          {project.contribution?.length ? (
            <BulletSection
              title="Contribution"
              items={project.contribution}
              tone="neutral"
            />
          ) : null}

          {project.challenges?.length ? (
            <BulletSection
              title="Technical challenges"
              items={project.challenges}
              tone="neutral"
            />
          ) : null}
        </div>
      </div>
    </article>
  );
}
