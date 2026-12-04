"use client";

import { useMagnetic } from "@/hooks/useMagnetic";
import { cn } from "@/lib/cn";

type Props = {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
};

export function MagneticButton({
  href,
  onClick,
  children,
  className,
  external,
}: Props) {
  const magnetic = useMagnetic<HTMLAnchorElement | HTMLButtonElement>(0.45);
  const classes = cn(
    "magnetic inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm tracking-wide text-white transition hover:border-accent hover:bg-accent-soft",
    className,
  );

  if (href) {
    return (
      <a
        ref={magnetic.ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={classes}
        onMouseMove={magnetic.onMouseMove as React.MouseEventHandler<HTMLAnchorElement>}
        onMouseLeave={magnetic.onMouseLeave}
        onClick={onClick}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={magnetic.ref as React.RefObject<HTMLButtonElement>}
      className={classes}
      onMouseMove={magnetic.onMouseMove as React.MouseEventHandler<HTMLButtonElement>}
      onMouseLeave={magnetic.onMouseLeave}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}
