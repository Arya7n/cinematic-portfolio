"use client";

import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-line py-24 md:py-36"
    >
      <div className="section-pad">
        <p className="eyebrow mb-6">Scene 07 — Journey</p>
        <TextReveal
          as="h2"
          text="Experience"
          className="display text-[clamp(3rem,8vw,6rem)]"
        />

        <div className="mt-14 md:overflow-x-auto md:pb-4">
          <div className="flex flex-col gap-8 md:min-w-max md:flex-row md:gap-6">
            {experience.map((job, index) => (
              <Reveal key={job.id} delay={index * 0.05}>
                <article className="w-full border border-line bg-bg-elevated/70 p-7 md:w-[34rem]">
                  <div className="flex items-start justify-between gap-4">
                    <p className="mono text-xs text-accent">
                      {job.start} — {job.end}
                    </p>
                    {job.current && (
                      <span className="rounded-full border border-accent/40 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-accent">
                        Present
                      </span>
                    )}
                  </div>
                  <h3 className="display mt-5 text-3xl md:text-4xl">
                    {job.company}
                  </h3>
                  <p className="mt-2 text-silver">{job.role}</p>
                  <ul className="mt-6 space-y-3">
                    {job.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="border-l border-white/10 pl-4 text-sm leading-relaxed text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
