"use client";

import { useMagnetic } from "@/hooks/useMagnetic";
import { cn } from "@/lib/cn";

type Props = {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  dataCursor?: "view" | "open" | "mail" | "drag";
};

export function MagneticButton({
  href,
  onClick,
  children,
  className,
  external,
  dataCursor = "view",
}: Props) {
  const magnetic = useMagnetic<HTMLAnchorElement | HTMLButtonElement>(0.4);
  const classes = cn(
    "magnetic inline-flex min-h-11 w-full items-center justify-center rounded-full border border-white/15 px-5 py-3 text-sm tracking-wide text-white transition hover:border-accent hover:bg-accent-soft sm:w-auto sm:px-6",
    className,
  );

  if (href) {
    return (
      <a
        ref={magnetic.ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={classes}
        data-cursor={dataCursor}
        onMouseMove={
          magnetic.onMouseMove as React.MouseEventHandler<HTMLAnchorElement>
        }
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
      data-cursor={dataCursor}
      onMouseMove={
        magnetic.onMouseMove as React.MouseEventHandler<HTMLButtonElement>
      }
      onMouseLeave={magnetic.onMouseLeave}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}
