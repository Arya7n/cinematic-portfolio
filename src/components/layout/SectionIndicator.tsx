"use client";

import { navigation } from "@/data/navigation";
import { useUIStore } from "@/store/ui";
import { cn } from "@/lib/cn";

export function SectionIndicator() {
  const activeSection = useUIStore((s) => s.activeSection);
  const preloaderDone = useUIStore((s) => s.preloaderDone);

  return (
    <div
      className={cn(
        "pointer-events-none fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 flex-col gap-3 xl:flex",
        preloaderDone ? "opacity-100" : "opacity-0",
      )}
    >
      {navigation.map((item) => (
        <a
          key={item.id}
          href={item.href}
          className="pointer-events-auto group flex items-center justify-end gap-3"
          aria-label={item.label}
        >
          <span
            className={cn(
              "eyebrow translate-x-2 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100",
              activeSection === item.id && "translate-x-0 opacity-100 text-accent",
            )}
          >
            {item.label}
          </span>
          <span
            className={cn(
              "block h-px transition-all",
              activeSection === item.id
                ? "w-8 bg-accent"
                : "w-4 bg-white/25 group-hover:w-6 group-hover:bg-white/60",
            )}
          />
        </a>
      ))}
    </div>
  );
}
