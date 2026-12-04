"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { navigation } from "@/data/navigation";
import { profile, socials } from "@/data/profile";
import { useUIStore } from "@/store/ui";
import { cn } from "@/lib/cn";

export function Navigation() {
  const navOpen = useUIStore((s) => s.navOpen);
  const setNavOpen = useUIStore((s) => s.setNavOpen);
  const preloaderDone = useUIStore((s) => s.preloaderDone);
  const activeSection = useUIStore((s) => s.activeSection);

  useEffect(() => {
    document.body.style.overflow = navOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [navOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNavOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setNavOpen]);

  const goTo = (href: string) => {
    setNavOpen(false);
    window.setTimeout(() => {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  return (
    <>
      <header
        className={cn(
          "pointer-events-none fixed inset-x-0 top-0 z-50 transition-opacity duration-700",
          preloaderDone ? "opacity-100" : "opacity-0",
        )}
      >
        <div className="glass-nav section-pad pt-[calc(0.9rem+var(--safe-top))] pb-3 sm:py-4">
          <div className="pointer-events-auto flex items-center justify-between gap-3">
            <a
              href="#hero"
              className="display touch-target inline-flex items-center text-base tracking-tight sm:text-lg md:text-xl"
              data-cursor="view"
            >
              {profile.name}
            </a>
            <div className="hidden items-center gap-8 lg:flex">
              <p className="eyebrow glass-chip rounded-full px-4 py-2 text-silver">
                {profile.location} · {profile.availability}
              </p>
            </div>
            <button
              className="eyebrow glass-pill touch-target inline-flex items-center rounded-full px-4 py-2 text-silver transition-[border-color,color,background] duration-300 hover:border-white/40 hover:text-white"
              data-cursor="view"
              onClick={() => setNavOpen(!navOpen)}
              aria-expanded={navOpen}
              aria-label="Toggle menu"
            >
              {navOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {navOpen && (
          <motion.nav
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto px-5 pt-[calc(6.5rem+var(--safe-top))] pb-[calc(1.5rem+var(--safe-bottom))] sm:px-8 md:px-12"
            style={{
              background:
                "linear-gradient(180deg, rgba(8,8,10,0.72) 0%, rgba(5,5,5,0.88) 100%)",
              backdropFilter: "blur(28px) saturate(170%)",
              WebkitBackdropFilter: "blur(28px) saturate(170%)",
            }}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-1 sm:space-y-2">
              {navigation.map((item, index) => (
                <li key={item.id}>
                  <button
                    className={cn(
                      "display touch-target w-full text-left text-[clamp(2rem,9vw,5.5rem)] transition-colors",
                      activeSection === item.id
                        ? "text-white"
                        : "text-white/35 hover:text-white",
                    )}
                    data-cursor="view"
                    onClick={() => goTo(item.href)}
                  >
                    <span className="mono mr-3 text-[0.65rem] text-accent sm:mr-4 sm:text-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-x-5 gap-y-3 border-t border-line pt-6">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="eyebrow touch-target inline-flex items-center text-silver hover:text-accent"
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
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
