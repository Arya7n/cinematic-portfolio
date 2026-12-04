"use client";

import { useMediaFlags } from "@/hooks/useMediaFlags";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { SmoothScroll } from "@/components/layout/SmoothScroll";

export function Providers({ children }: { children: React.ReactNode }) {
  useMediaFlags();

  return (
    <SmoothScroll>
      {children}
      <CustomCursor />
    </SmoothScroll>
  );
}
