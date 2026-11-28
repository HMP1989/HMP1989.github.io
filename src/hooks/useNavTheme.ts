"use client";

import { useEffect } from "react";

const DARK_THEME_COLOR = "#3a1f8c";

/**
 * Watches sections marked `data-theme="dark"` and flags <html> with
 * `data-nav-theme="dark"` while one sits under the middle of the fixed nav
 * bar. CSS then fades the nav background, text, logo and badge, and the
 * browser's theme-color (Safari's top bar) follows along.
 */
export function useNavTheme(navSelector = "header") {
  useEffect(() => {
    const root = document.documentElement;
    const dark = Array.from(document.querySelectorAll<HTMLElement>('[data-theme="dark"]'));
    if (dark.length === 0) return;

    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const lightThemeColor = meta?.content;

    let frame = 0;
    const update = () => {
      frame = 0;
      const nav = document.querySelector<HTMLElement>(navSelector);
      // Probe the vertical middle of the nav bar so the switch happens
      // exactly as a dark section slides under it.
      const probe = (nav?.firstElementChild?.getBoundingClientRect().height ?? 72) / 2;
      const onDark = dark.some((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top <= probe && rect.bottom > probe;
      });
      if (onDark) root.dataset.navTheme = "dark";
      else delete root.dataset.navTheme;
      if (meta && lightThemeColor) meta.content = onDark ? DARK_THEME_COLOR : lightThemeColor;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      delete root.dataset.navTheme;
      if (meta && lightThemeColor) meta.content = lightThemeColor;
    };
  }, [navSelector]);
}
