"use client";

import { useEffect } from "react";

/**
 * Watches sections marked `data-theme="dark"` and flags <html> with
 * `data-nav-theme="dark"` while one sits under the fixed nav bar.
 * CSS then fades the nav, logo and badge to light colors.
 */
export function useNavTheme() {
  useEffect(() => {
    const root = document.documentElement;
    const dark = Array.from(document.querySelectorAll<HTMLElement>('[data-theme="dark"]'));
    if (dark.length === 0) return;

    const active = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) active.add(entry.target);
          else active.delete(entry.target);
        }
        if (active.size > 0) root.dataset.navTheme = "dark";
        else delete root.dataset.navTheme;
      },
      // A thin band at the top of the viewport, where the nav sits.
      { rootMargin: "0px 0px -94% 0px", threshold: 0 },
    );

    dark.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      delete root.dataset.navTheme;
    };
  }, []);
}
