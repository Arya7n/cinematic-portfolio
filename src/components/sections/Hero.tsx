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
  const isTouch = useUIStore((s) => s.isTouch);

  useEffect(() => {
    if (!preloaderDone || !sectionRef.current) return;
    registerGsap();

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(
          "[data-hero], [data-hero-bg], [data-hero-3d], [data-hero-char], [data-hero-support], [data-hero-scroll]",
          { clearProps: "all", opacity: 1, y: 0, scale: 1 },
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo("[data-hero-bg]", { opacity: 0 }, { opacity: 1, duration: 1.1 })
        .fromTo(
          "[data-hero-3d]",
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 1.25 },
          "-=0.55",
        )
        .fromTo(
          "[data-hero-char]",
          { y: "110%", opacity: 0 },
          { y: "0%", opacity: 1, duration: 0.75, stagger: 0.016 },
          "-=0.75",
        )
        .fromTo(
          "[data-hero-support]",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.07 },
          "-=0.35",
        )
        .fromTo(
          "[data-hero-scroll]",
          { opacity: 0 },
          { opacity: 1, duration: 0.5 },
          "-=0.15",
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [preloaderDone, reducedMotion]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion || isTouch) return;

    const onMove = (event: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (event.clientX / innerWidth - 0.5) * 2;
      const y = (event.clientY / innerHeight - 0.5) * 2;
      section.style.setProperty("--parallax-x", `${x * 10}px`);
      section.style.setProperty("--parallax-y", `${y * 6}px`);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [isTouch, reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-12 sm:pb-16 md:min-h-screen md:items-center md:pb-0"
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
            "translate3d(var(--parallax-x), var(--parallax-y), 0) scale(1.04)",
        }}
      >
        <div
          data-hero-3d
          className="absolute inset-0 opacity-0 max-md:opacity-70"
        >
          <HeroCanvas />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.35)_0%,rgba(5,5,5,0.2)_40%,rgba(5,5,5,0.88)_100%)] md:bg-[radial-gradient(circle_at_center,transparent_18%,rgba(5,5,5,0.55)_70%,#050505_100%)]" />
      </div>

      <div className="relative z-10 section-pad w-full pt-[calc(5.5rem+var(--safe-top))]">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div className="min-w-0">
            <p
              data-hero-support
              className="eyebrow mb-4 text-accent opacity-0 sm:mb-6"
            >
              {profile.name} · {profile.shortTitle}
            </p>
            <h1 className="display text-[clamp(2.6rem,12vw,8.5rem)] text-white">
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
              className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-silver opacity-0 sm:mt-6 sm:text-base md:text-lg"
            >
              {profile.title}. Building scalable backend systems and modern web
              apps with Node.js, TypeScript, NestJS, React, and Next.js.
            </p>
            <div
              data-hero-support
              className="mt-7 flex w-full flex-col gap-3 opacity-0 xs:flex-row sm:mt-8 sm:flex-row sm:flex-wrap"
            >
              <MagneticButton href="#work" dataCursor="view">
                View selected work
              </MagneticButton>
              <MagneticButton href="#contact" dataCursor="mail">
                Get in touch
              </MagneticButton>
            </div>
          </div>

          <div
            data-hero-support
            className="flex flex-col gap-5 border-t border-line pt-5 opacity-0 sm:gap-6 sm:pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
          >
            <p className="text-sm leading-relaxed text-muted">
              {profile.location} · {profile.availability}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-3">
              {socials.slice(0, 3).map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="eyebrow touch-target inline-flex items-center text-silver transition hover:text-accent"
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  data-cursor={
                    social.label === "Email"
                      ? "mail"
                      : social.href.startsWith("http")
                        ? "open"
                        : "view"
                  }
                >
                  {social.label}
                </a>
              ))}
            </div>
            <div
              data-hero-scroll
              className="mt-2 hidden items-center gap-3 opacity-0 sm:flex"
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
