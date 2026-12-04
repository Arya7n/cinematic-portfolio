"use client";

import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { AccentCanvas } from "@/components/three/AccentCanvas";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { profile, socials } from "@/data/profile";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line section-block pb-[calc(var(--section-y)+var(--safe-bottom))]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(79,140,255,0.14),transparent_40%)]" />
      <AccentCanvas
        shape="knot"
        className="pointer-events-none absolute -right-10 top-10 h-44 w-44 opacity-60 sm:right-0 sm:top-16 sm:h-56 sm:w-56 lg:h-72 lg:w-72"
      />
      <AccentCanvas
        shape="torus"
        className="pointer-events-none absolute -bottom-8 left-0 hidden h-36 w-36 opacity-40 sm:block lg:left-8 lg:h-48 lg:w-48"
      />
      <div className="section-pad relative">
        <p className="eyebrow mb-4 sm:mb-6">Scene 08 — Outro</p>
        <TextReveal
          as="h2"
          text={profile.contactHeadline}
          className="display relative z-10 max-w-5xl text-[clamp(2.2rem,8vw,6.5rem)]"
        />
        <Reveal>
          <p className="mt-6 max-w-2xl text-base text-silver sm:mt-8 sm:text-lg">
            {profile.contactIntro}
          </p>
          <p className="mt-4 max-w-2xl text-sm text-muted">
            {profile.statusLine}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap">
            <MagneticButton
              href={`mailto:${profile.email}`}
              dataCursor="mail"
            >
              Email {profile.email}
            </MagneticButton>
            <MagneticButton
              href={profile.resume}
              external
              dataCursor="open"
            >
              Download resume
            </MagneticButton>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-3 border-t border-line pt-8 sm:mt-16 sm:gap-4 sm:pt-10 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Email",
              value: profile.email,
              href: `mailto:${profile.email}`,
              cursor: "mail" as const,
            },
            {
              label: "LinkedIn",
              value: "Aryan",
              href: socials.find((s) => s.label === "LinkedIn")?.href ?? "#",
              cursor: "open" as const,
            },
            {
              label: "GitHub",
              value: "Arya7n",
              href: socials.find((s) => s.label === "GitHub")?.href ?? "#",
              cursor: "open" as const,
            },
            {
              label: "Phone",
              value: profile.phone,
              href: profile.phoneHref,
              cursor: "view" as const,
            },
          ].map((item) => (
            <Reveal key={item.label}>
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                data-cursor={item.cursor}
                className="glass block rounded-2xl p-4 transition hover:border-white/25 sm:p-5"
              >
                <p className="eyebrow">{item.label}</p>
                <p className="mt-3 break-all text-base text-white sm:text-lg">
                  {item.value}
                </p>
              </a>
            </Reveal>
          ))}
        </div>

        <footer className="mt-14 flex flex-col gap-4 border-t border-line pt-8 sm:mt-20 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div>
            <p className="display text-xl">{profile.name}</p>
            <p className="mt-1 text-sm text-muted">{profile.title}</p>
          </div>
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Aryan. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  );
}
