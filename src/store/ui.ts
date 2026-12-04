"use client";

import { create } from "zustand";

type UIState = {
  preloaderDone: boolean;
  navOpen: boolean;
  activeSection: string;
  reducedMotion: boolean;
  isTouch: boolean;
  setPreloaderDone: (value: boolean) => void;
  setNavOpen: (value: boolean) => void;
  setActiveSection: (value: string) => void;
  setReducedMotion: (value: boolean) => void;
  setIsTouch: (value: boolean) => void;
};

export const useUIStore = create<UIState>((set) => ({
  preloaderDone: false,
  navOpen: false,
  activeSection: "hero",
  reducedMotion: false,
  isTouch: false,
  setPreloaderDone: (preloaderDone) => set({ preloaderDone }),
  setNavOpen: (navOpen) => set({ navOpen }),
  setActiveSection: (activeSection) => set({ activeSection }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setIsTouch: (isTouch) => set({ isTouch }),
}));
