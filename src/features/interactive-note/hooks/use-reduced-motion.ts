"use client";

import { useEffect, useState } from "react";

function getInitialReducedMotion(respectSetting: boolean): boolean {
  if (typeof window === "undefined" || !respectSetting) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useReducedMotion(respectSetting: boolean): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    getInitialReducedMotion(respectSetting),
  );

  useEffect(() => {
    if (!respectSetting) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, [respectSetting]);

  return respectSetting && prefersReducedMotion;
}
