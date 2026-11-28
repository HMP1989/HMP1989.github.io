"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

let instance: Lenis | null = null;
let locked = false;

/**
 * Pauses page scrolling (used while a modal is open). Works with and without
 * Lenis: the overflow lock covers native scrolling, stop() covers Lenis.
 */
export function setPageScrollLocked(value: boolean) {
  locked = value;
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (locked) instance?.stop();
  else instance?.start();
}

/**
 * Lenis smooth scrolling; turned off (and back on) as the visitor's
 * reduced-motion preference changes. Anchor offsets come from each target's
 * CSS scroll-margin-top, which Lenis reads itself.
 */
export function SmoothScroll() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;

    const sync = () => {
      if (media.matches) {
        lenis?.destroy();
        lenis = null;
        instance = null;
      } else if (!lenis) {
        lenis = new Lenis({
          duration: 1.2,
          easing: (t) => 1 - Math.pow(1 - t, 4),
          anchors: true,
          autoRaf: true,
        });
        instance = lenis;
        // Created while a modal is open (reduced-motion turned off meanwhile).
        if (locked) lenis.stop();
      }
    };

    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      lenis?.destroy();
      instance = null;
    };
  }, []);

  return null;
}
