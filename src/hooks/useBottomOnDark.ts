"use client";

import { useEffect, useState } from "react";

/**
 * True while the element at the bottom of the viewport is inside a dark
 * section — used by the fixed bottom badge.
 */
export function useBottomOnDark() {
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    const dark = Array.from(document.querySelectorAll<HTMLElement>('[data-theme="dark"]'));
    if (dark.length === 0) return;
    const active = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) active.add(entry.target);
          else active.delete(entry.target);
        }
        setOnDark(active.size > 0);
      },
      { rootMargin: "-94% 0px 0px 0px", threshold: 0 },
    );
    dark.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return onDark;
}
