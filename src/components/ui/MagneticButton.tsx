"use client";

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
  const classes = cn(
    "group relative inline-flex min-h-11 w-full items-center justify-center overflow-hidden rounded-full border border-white/20 px-5 py-3 text-sm tracking-wide sm:w-auto sm:px-6",
    "transition-[border-color] duration-300 ease-out hover:border-white",
    className,
  );

  const fill = (
    <span
      aria-hidden
      className="absolute inset-0 z-0 origin-bottom scale-y-0 bg-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
    />
  );

  const label = (
    <span className="relative z-10 inline-flex items-center text-white transition-colors duration-300 group-hover:text-[#050505]">
      {children}
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        data-cursor={dataCursor}
        onClick={onClick}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
      >
        {fill}
        {label}
      </a>
    );
  }

  return (
    <button
      className={classes}
      data-cursor={dataCursor}
      onClick={onClick}
      type="button"
    >
      {fill}
      {label}
    </button>
  );
}
