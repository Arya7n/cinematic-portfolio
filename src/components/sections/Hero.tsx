"use client";

import { useEffect, useRef } from "react";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { profile, socials } from "@/data/profile";
import { gsap, registerGsap } from "@/lib/gsap";
import { useUIStore } from "@/store/ui";

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const preloaderDone = useUIStore((s) => s.preloaderDone);
  const reducedMotion = useUIStore((s) => s.reducedMotion);

  useEffect(() => {
    if (!preloaderDone || !sectionRef.current) return;
    registerGsap();

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set("[data-hero]", { clearProps: "all", opacity: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        "[data-hero-bg]",
        { opacity: 0 },
        { opacity: 1, duration: 1.2 },
      )
        .fromTo(
          "[data-hero-3d]",
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 1.4 },
          "-=0.6",
        )
        .fromTo(
          "[data-hero-char]",
          { y: "110%", opacity: 0 },
          { y: "0%", opacity: 1, duration: 0.8, stagger: 0.02 },
          "-=0.8",
        )
        .fromTo(
          "[data-hero-support]",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.08 },
          "-=0.4",
        )
        .fromTo(
          "[data-hero-scroll]",
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          "-=0.2",
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [preloaderDone, reducedMotion]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const onMove = (event: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (event.clientX / innerWidth - 0.5) * 2;
      const y = (event.clientY / innerHeight - 0.5) * 2;
      section.style.setProperty("--parallax-x", `${x * 12}px`);
      section.style.setProperty("--parallax-y", `${y * 8}px`);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen items-end overflow-hidden pb-16 md:items-center md:pb-0"
      style={
        {
          "--parallax-x": "0px",
          "--parallax-y": "0px",
        } as React.CSSProperties
      }
    >
      <div
        data-hero-bg
        data-hero
        className="absolute inset-0 opacity-0"
        style={{
          transform:
            "translate3d(var(--parallax-x), var(--parallax-y), 0) scale(1.05)",
        }}
      >
        <div data-hero-3d className="absolute inset-0 opacity-0">
          <HeroCanvas />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(5,5,5,0.55)_70%,#050505_100%)]" />
      </div>

      <div className="relative z-10 section-pad w-full pt-28">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p data-hero-support className="eyebrow mb-6 text-accent opacity-0">
              {profile.name} · {profile.shortTitle}
            </p>
            <h1 className="display text-[clamp(3.2rem,11vw,8.5rem)] text-white">
              {profile.heroHeadline.split("").map((char, index) => (
                <span
                  key={`${char}-${index}`}
                  className="inline-block overflow-hidden"
                >
                  <span
                    data-hero-char
                    className="inline-block translate-y-[110%] opacity-0"
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                </span>
              ))}
            </h1>
            <p
              data-hero-support
              className="mt-6 max-w-xl text-base leading-relaxed text-silver md:text-lg opacity-0"
            >
              {profile.title}. Backend systems, realtime products, and crafted
              interfaces — shipped end to end.
            </p>
            <div
              data-hero-support
              className="mt-8 flex flex-wrap gap-3 opacity-0"
            >
              <MagneticButton href="#work">View selected work</MagneticButton>
              <MagneticButton href="#contact">Get in touch</MagneticButton>
            </div>
          </div>

          <div
            data-hero-support
            className="flex flex-col gap-6 border-t border-line pt-6 opacity-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
          >
            <p className="text-sm leading-relaxed text-muted">
              {profile.location} · {profile.availability}
            </p>
            <div className="flex flex-wrap gap-4">
              {socials.slice(0, 3).map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="eyebrow text-silver transition hover:text-accent"
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  {social.label}
                </a>
              ))}
            </div>
            <div
              data-hero-scroll
              className="mt-4 flex items-center gap-3 opacity-0"
            >
              <span className="eyebrow">Scroll</span>
              <span className="relative h-10 w-px overflow-hidden bg-white/15">
                <span className="absolute inset-x-0 top-0 h-1/2 animate-pulse bg-accent" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
