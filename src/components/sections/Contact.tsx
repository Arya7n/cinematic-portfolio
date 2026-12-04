"use client";

import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { profile, socials } from "@/data/profile";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line py-24 md:py-40"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(79,140,255,0.14),transparent_40%)]" />
      <div className="section-pad relative">
        <p className="eyebrow mb-6">Scene 08 — Outro</p>
        <TextReveal
          as="h2"
          text={profile.contactHeadline}
          className="display max-w-5xl text-[clamp(2.6rem,8vw,6.5rem)]"
        />
        <Reveal>
          <p className="mt-8 max-w-2xl text-lg text-silver">
            {profile.contactIntro}
          </p>
          <p className="mt-4 max-w-2xl text-sm text-muted">
            {profile.statusLine}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-3">
            <MagneticButton href={`mailto:${profile.email}`}>
              Email {profile.email}
            </MagneticButton>
            <MagneticButton href={profile.resume} external>
              Download resume
            </MagneticButton>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-4 border-t border-line pt-10 md:grid-cols-4">
          {[
            { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
            {
              label: "LinkedIn",
              value: "Aryan",
              href: socials.find((s) => s.label === "LinkedIn")?.href ?? "#",
            },
            {
              label: "GitHub",
              value: "Arya7n",
              href: socials.find((s) => s.label === "GitHub")?.href ?? "#",
            },
            {
              label: "Phone",
              value: profile.phone,
              href: profile.phoneHref,
            },
          ].map((item) => (
            <Reveal key={item.label}>
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="block border border-transparent p-2 transition hover:border-line"
              >
                <p className="eyebrow">{item.label}</p>
                <p className="mt-3 text-lg text-white">{item.value}</p>
              </a>
            </Reveal>
          ))}
        </div>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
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
