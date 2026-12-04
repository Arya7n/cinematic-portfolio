import Link from "next/link";
import { ArrowLeft, ArrowUpRight, GitBranch } from "lucide-react";
import type { Project } from "@/types";
import { MagneticButton } from "@/components/ui/MagneticButton";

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

        <div className="mt-12 grid gap-4 sm:mt-16 sm:gap-6 lg:grid-cols-2 lg:gap-10">
          <section className="border border-line p-5 sm:p-7">
            <h2 className="display text-2xl sm:text-3xl">Overview</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {project.overview ?? project.description}
            </p>
          </section>

          <section className="border border-line p-5 sm:p-7">
            <h2 className="display text-2xl sm:text-3xl">Problem</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {project.placeholders?.length
                ? "[Placeholder] Detailed problem framing was not published on the source portfolio."
                : "Solve a concrete developer or product workflow with a shipped end-to-end system."}
            </p>
          </section>

          <section className="border border-line p-5 sm:p-7">
            <h2 className="display text-2xl sm:text-3xl">Architecture</h2>
            {project.architectureNotes?.length ? (
              <ul className="mt-4 space-y-3">
                {project.architectureNotes.map((note) => (
                  <li
                    key={note}
                    className="border-l border-accent/40 pl-4 text-sm text-muted"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-muted">
                [Placeholder] Architecture write-up unavailable from source
                content. Stack: {project.tech.join(", ")}.
              </p>
            )}
          </section>

          <section className="border border-line p-5 sm:p-7">
            <h2 className="display text-2xl sm:text-3xl">Contribution</h2>
            {project.contribution?.length ? (
              <ul className="mt-4 space-y-3">
                {project.contribution.map((item) => (
                  <li
                    key={item}
                    className="border-l border-white/15 pl-4 text-sm text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-muted">
                [Placeholder] Role and contribution details beyond the public
                description were not available on the source portfolio.
              </p>
            )}
          </section>

          <section className="border border-line p-5 sm:p-7">
            <h2 className="display text-2xl sm:text-3xl">Technical challenges</h2>
            {project.challenges?.length ? (
              <ul className="mt-4 space-y-3">
                {project.challenges.map((item) => (
                  <li
                    key={item}
                    className="border-l border-white/15 pl-4 text-sm text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-muted">
                [Placeholder] Challenge notes were not published on the source
                portfolio.
              </p>
            )}
          </section>

          <section className="border border-line p-5 sm:p-7">
            <h2 className="display text-2xl sm:text-3xl">Screenshots</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              [Placeholder] No project screenshots were available on the source
              site. Live demo and GitHub links above are the visual references.
            </p>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm text-accent"
              >
                Open live experience <ArrowUpRight className="size-4" />
              </a>
            )}
          </section>
        </div>
      </div>
    </article>
  );
}
