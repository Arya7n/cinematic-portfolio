"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { navigation } from "@/data/navigation";
import { profile, socials } from "@/data/profile";
import { useMagnetic } from "@/hooks/useMagnetic";
import { useUIStore } from "@/store/ui";
import { cn } from "@/lib/cn";

export function Navigation() {
  const navOpen = useUIStore((s) => s.navOpen);
  const setNavOpen = useUIStore((s) => s.setNavOpen);
  const preloaderDone = useUIStore((s) => s.preloaderDone);
  const activeSection = useUIStore((s) => s.activeSection);
  const menuButton = useMagnetic<HTMLButtonElement>(0.4);

  useEffect(() => {
    document.body.style.overflow = navOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [navOpen]);

  const goTo = (href: string) => {
    setNavOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={cn(
          "pointer-events-none fixed inset-x-0 top-0 z-50 section-pad py-5 transition-opacity duration-700",
          preloaderDone ? "opacity-100" : "opacity-0",
        )}
      >
        <div className="pointer-events-auto flex items-center justify-between">
          <a href="#hero" className="display text-lg tracking-tight md:text-xl">
            {profile.name}
          </a>
          <div className="hidden items-center gap-8 md:flex">
            <p className="eyebrow text-silver">
              {profile.location} · {profile.availability}
            </p>
          </div>
          <button
            ref={menuButton.ref}
            className="magnetic eyebrow rounded-full border border-white/15 px-4 py-2 text-silver hover:border-accent hover:text-white"
            onMouseMove={menuButton.onMouseMove}
            onMouseLeave={menuButton.onMouseLeave}
            onClick={() => setNavOpen(!navOpen)}
            aria-expanded={navOpen}
            aria-label="Toggle menu"
          >
            {navOpen ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {navOpen && (
          <motion.nav
            className="fixed inset-0 z-40 flex flex-col justify-between bg-bg/95 px-6 py-28 backdrop-blur-xl md:px-12"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-2">
              {navigation.map((item, index) => (
                <li key={item.id}>
                  <button
                    className={cn(
                      "display text-left text-[clamp(2.5rem,8vw,6rem)] transition-colors",
                      activeSection === item.id
                        ? "text-white"
                        : "text-white/35 hover:text-white",
                    )}
                    onClick={() => goTo(item.href)}
                  >
                    <span className="mono mr-4 text-sm text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-6">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="eyebrow text-silver hover:text-accent"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
