"use client";

import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-line section-block"
    >
      <div className="section-pad">
        <p className="eyebrow mb-4 sm:mb-6">Scene 07 — Journey</p>
        <TextReveal
          as="h2"
          text="Experience"
          className="display text-[clamp(2.6rem,8vw,6rem)]"
        />

        <div className="mt-10 sm:mt-14 lg:scroll-x lg:pb-4">
          <div className="flex flex-col gap-5 sm:gap-8 lg:min-w-max lg:flex-row lg:gap-6">
            {experience.map((job, index) => (
              <Reveal key={job.id} delay={index * 0.05}>
                <article className="w-full border border-line bg-bg-elevated/70 p-5 sm:p-7 lg:w-[min(34rem,80vw)]">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <p className="mono text-[11px] text-accent sm:text-xs">
                      {job.start} — {job.end}
                    </p>
                    {job.current && (
                      <span className="rounded-full border border-accent/40 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-accent">
                        Present
                      </span>
                    )}
                  </div>
                  <h3 className="display mt-4 text-[clamp(1.6rem,4vw,2.4rem)] sm:mt-5">
                    {job.company}
                  </h3>
                  <p className="mt-2 text-sm text-silver sm:text-base">
                    {job.role}
                  </p>
                  <ul className="mt-5 space-y-3 sm:mt-6">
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
