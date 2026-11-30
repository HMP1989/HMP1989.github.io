"use client";

import { useEffect } from "react";

/** Largest offset (px) a section can push its lights, before the depth factor. */
const MAX_SHIFT = 1100;

/**
 * Makes the background lights float with the scroll. For every section light
 * layer on screen it sets `--light-shift`: how far the section's centre is
 * from the viewport centre (inverted). Each shape multiplies that by its own
 * `--depth`, so shapes drift at different speeds and the background feels
 * layered. One rAF per frame at most; off-screen layers are skipped; nothing
 * runs for reduced-motion visitors, including when the setting changes later.
 */
export function LightParallax() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const layers = [...document.querySelectorAll<HTMLElement>("[data-section-light]")];
    let stop: (() => void) | null = null;

    const start = () => {
      const visible = new Set<HTMLElement>();
      let frame = 0;

      const update = () => {
        frame = 0;
        const middle = window.innerHeight / 2;
        for (const layer of visible) {
          const rect = layer.getBoundingClientRect();
          const offset = rect.top + rect.height / 2 - middle;
          const shift = Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, -offset));
          layer.style.setProperty("--light-shift", `${shift.toFixed(1)}px`);
        }
      };
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };

      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const layer = entry.target as HTMLElement;
          if (entry.isIntersecting) visible.add(layer);
          else visible.delete(layer);
        }
        schedule();
      });
      layers.forEach((layer) => observer.observe(layer));

      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      schedule();
      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        cancelAnimationFrame(frame);
        layers.forEach((layer) => layer.style.removeProperty("--light-shift"));
      };
    };

    // Follow the preference live: stop (and reset) when reduced motion is turned on.
    const sync = () => {
      if (reduced.matches) {
        stop?.();
        stop = null;
      } else if (!stop) {
        stop = start();
      }
    };

    sync();
    reduced.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
      stop?.();
    };
  }, []);

  return null;
}
