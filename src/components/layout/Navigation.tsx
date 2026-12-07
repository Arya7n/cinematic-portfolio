"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { navigation } from "@/data/navigation";
import { profile, socials } from "@/data/profile";
import { useUIStore } from "@/store/ui";
import { cn } from "@/lib/cn";

export function Navigation() {
  const router = useRouter();
  const pathname = usePathname();
  const navOpen = useUIStore((s) => s.navOpen);
  const setNavOpen = useUIStore((s) => s.setNavOpen);
  const preloaderDone = useUIStore((s) => s.preloaderDone);
  const activeSection = useUIStore((s) => s.activeSection);
  const onHome = pathname === "/";

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNavOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setNavOpen]);

  // Make sure the menu is closed when arriving on a new page.
  useEffect(() => {
    setNavOpen(false);
  }, [pathname, setNavOpen]);

  const goTo = (href: string) => {
    setNavOpen(false);
    if (!onHome) {
      // Section anchors only exist on the home page.
      router.push(`/${href}`);
      return;
    }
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
            <Link
              href="/#hero"
              onClick={(event) => {
                event.preventDefault();
                goTo("#hero");
              }}
              className="display touch-target inline-flex items-center text-base tracking-tight sm:text-lg md:text-xl"
              data-cursor="view"
            >
              {profile.name}
            </Link>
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
              aria-controls="site-menu"
              aria-label="Toggle menu"
            >
              {navOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {navOpen && (
          <>
            {/* Click anywhere outside the panel to close it. */}
            <motion.button
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              className="fixed inset-0 z-40 cursor-default bg-black/30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setNavOpen(false)}
            />
            {/* Positioning lives on the wrapper because .glass sets position: relative. */}
            <motion.div
              className="fixed top-[calc(4.6rem+var(--safe-top))] right-[var(--pad-x)] z-50 w-[min(14rem,calc(100vw-2rem))]"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
            <nav
              id="site-menu"
              aria-label="Main"
              className="glass rounded-2xl p-2"
              style={{ background: "rgba(10,10,12,0.86)" }}
            >
              <ul>
                {navigation.map((item) => {
                  const active = onHome && activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        className={cn(
                          "touch-target flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors hover:bg-white/10",
                          active ? "text-white" : "text-white/60 hover:text-white",
                        )}
                        data-cursor="view"
                        aria-current={active ? "true" : undefined}
                        onClick={() => goTo(item.href)}
                      >
                        {item.label}
                        {active && (
                          <span className="size-1.5 rounded-full bg-accent" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 border-t border-white/10 px-3 pt-3 pb-2">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="eyebrow text-[10px] text-silver hover:text-white"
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
            </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
