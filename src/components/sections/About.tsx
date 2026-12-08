"use client";

import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { education, profile, stats, strengths } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="relative border-t border-line section-block">
      <div className="section-pad">
        <p className="eyebrow mb-4 sm:mb-6">About</p>
        <TextReveal
          as="h2"
          text="Profile"
          className="display text-[clamp(2.6rem,8vw,6rem)]"
        />

        <div className="mt-8 grid gap-10 sm:mt-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <Reveal>
            <p className="max-w-3xl text-base leading-relaxed text-silver sm:text-xl md:text-2xl md:leading-relaxed">
              {profile.summary}
            </p>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-silver sm:text-base">
              <span className="eyebrow mr-3 text-accent">Now</span>
              {profile.statusLine}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-6 border-t border-line pt-6 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
              <div>
                <p className="eyebrow">Education</p>
                <p className="mt-2 text-lg text-white">{education.degree}</p>
                <p className="mt-1 text-sm text-muted">
                  {education.institution}, {education.location}
                </p>
                <p className="mono mt-2 text-xs text-silver">
                  {education.start} — {education.end} · CGPA {education.gpa}
                </p>
              </div>
              <div>
                <p className="eyebrow">Focus</p>
                <p className="mt-2 text-silver">
                  Full stack · shipping products
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-6 border-y border-line py-8 sm:mt-16 sm:py-10 md:grid-cols-3">
          {stats.map((stat) => (
            <Reveal key={stat.label}>
              <p className="display text-4xl text-white sm:text-5xl md:text-6xl">
                {stat.decimals
                  ? stat.value.toFixed(stat.decimals)
                  : stat.value}
                {stat.suffix}
              </p>
              <p className="eyebrow mt-3">{stat.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 sm:mt-16">
          <p className="eyebrow mb-6 sm:mb-8">What I bring</p>
          <div className="grid gap-8 md:grid-cols-3">
            {strengths.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.05}>
                <p className="mono text-xs text-accent">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="display mt-3 text-2xl sm:text-3xl">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
