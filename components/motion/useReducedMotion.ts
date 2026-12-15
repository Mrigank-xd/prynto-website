"use client";

import { useSyncExternalStore } from "react";

function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** True when the visitor asked their device for less motion. */
export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

/** True for a mouse or trackpad, false for touch screens. */
export const useCanHover = () => useMediaQuery("(hover: hover) and (pointer: fine)");
