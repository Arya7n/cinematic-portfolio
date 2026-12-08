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
          "[data-hero], [data-hero-bg], [data-hero-3d], [data-hero-char], [data-hero-support]",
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
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-12 sm:pb-16 lg:min-h-screen lg:items-center lg:pb-0"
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
        {/* Sculpture sits in the upper-right on phones and the right half on larger screens. */}
        <div
          data-hero-3d
          className="hero-sculpture absolute top-[4rem] right-0 h-[38svh] w-full opacity-0 lg:top-0 lg:h-full lg:w-[54%]"
        >
          <HeroCanvas />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.2)_0%,rgba(5,5,5,0.1)_35%,rgba(5,5,5,0.92)_78%,#050505_100%)] lg:bg-[linear-gradient(90deg,#050505_0%,rgba(5,5,5,0.78)_32%,rgba(5,5,5,0.1)_62%,rgba(5,5,5,0.35)_100%)]" />
      </div>

      <div className="relative z-10 section-pad w-full pt-[calc(4rem+38svh+var(--safe-top))] pb-2 lg:pt-[calc(5.5rem+var(--safe-top))]">
        <div className="max-w-full lg:max-w-[52%]">
          <div className="min-w-0">
            <p
              data-hero-support
              className="eyebrow mb-4 text-accent opacity-0 sm:mb-6"
            >
              {profile.name} · {profile.shortTitle}
            </p>
            <h1
              aria-label={profile.heroHeadline}
              className="display text-[clamp(2.5rem,11.5vw,4.5rem)] text-white lg:text-[clamp(3rem,6.2vw,6.5rem)]"
            >
              {profile.heroHeadline.split(" ").map((word, wordIndex, words) => (
                <span key={`${word}-${wordIndex}`} aria-hidden="true">
                  {/* Words stay whole; wrapping happens only between words. */}
                  <span className="inline-block whitespace-nowrap">
                    {word.split("").map((char, index) => (
                      <span
                        key={`${char}-${index}`}
                        className="inline-block overflow-hidden"
                      >
                        <span
                          data-hero-char
                          className="inline-block translate-y-[110%] opacity-0"
                        >
                          {char}
                        </span>
                      </span>
                    ))}
                  </span>
                  {wordIndex < words.length - 1 ? " " : null}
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
              <MagneticButton href={profile.resume} dataCursor="open">
                Resume
              </MagneticButton>
            </div>
          </div>

          <div
            data-hero-support
            className="mt-8 flex flex-col gap-4 border-t border-line pt-5 opacity-0 sm:mt-10 sm:pt-6"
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
          </div>
        </div>
      </div>
    </section>
  );
}
