"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";
import { useUIStore } from "@/store/ui";
import { cn } from "@/lib/cn";

type Props = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  once?: boolean;
};

export function TextReveal({
  text,
  className,
  as: Tag = "p",
  delay = 0,
  once = true,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const reducedMotion = useUIStore((s) => s.reducedMotion);

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el) return;

    const chars = el.querySelectorAll("[data-char]");
    if (reducedMotion) {
      gsap.set(chars, { y: 0, opacity: 1 });
      return;
    }

    const tween = gsap.fromTo(
      chars,
      { y: "110%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.018,
        delay,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once,
        },
      },
    );

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill();
      });
    };
  }, [delay, once, reducedMotion, text]);

  return (
    <Tag
      ref={ref as never}
      aria-label={text}
      className={cn("overflow-hidden", className)}
    >
      {text.split(" ").map((word, wordIndex, words) => (
        <span key={`${word}-${wordIndex}`} aria-hidden="true">
          {/* Words stay whole; wrapping happens only between words. */}
          <span className="inline-block whitespace-nowrap">
            {word.split("").map((char, index) => (
              <span
                key={`${char}-${index}`}
                className="inline-block overflow-hidden"
              >
                <span data-char className="inline-block will-change-transform">
                  {char}
                </span>
              </span>
            ))}
          </span>
          {wordIndex < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
