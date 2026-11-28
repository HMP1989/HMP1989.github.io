"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/** Lenis smooth scrolling; disabled when the visitor prefers reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      anchors: { offset: -80 },
      autoRaf: true,
    });

    return () => lenis.destroy();
  }, []);

  return null;
}
