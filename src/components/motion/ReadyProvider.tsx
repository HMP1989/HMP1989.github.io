"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type ReadyState = { ready: boolean; setReady: (value: boolean) => void };

const ReadyContext = createContext<ReadyState>({ ready: true, setReady: () => {} });

/** Hero animations start even if the loader never reports back (matches the CSS loader failsafe). */
const FALLBACK_MS = 3200;

const isVisible = () => typeof document === "undefined" || document.visibilityState === "visible";

/**
 * Signals when the loader has finished so hero animations can start.
 *
 * - The loader is the normal trigger; a timer releases the hero after
 *   FALLBACK_MS in case it never reports back.
 * - Animations never start in a hidden tab: a page opened in the background
 *   waits until it is shown. Motion values started while hidden can stall
 *   (rAF is paused), which left the hero title stuck at translateY(100%).
 * - `MotionConfig reducedMotion="user"` makes every Framer Motion transform
 *   instant for visitors who prefer reduced motion (opacity still fades).
 */
export function ReadyProvider({ children }: { children: ReactNode }) {
  const [requested, setRequested] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onVisibility = () => setVisible(isVisible());
    // Restored from the back/forward cache: the loader will not run again.
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) setRequested(true);
    };

    onVisibility();
    const timer = window.setTimeout(() => setRequested(true), FALLBACK_MS);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  // Once released, stay released even if the tab is hidden again later.
  const [released, setReleased] = useState(false);
  if (requested && visible && !released) setReleased(true);

  return (
    <MotionConfig reducedMotion="user">
      <ReadyContext.Provider value={{ ready: released, setReady: setRequested }}>
        {children}
      </ReadyContext.Provider>
    </MotionConfig>
  );
}

export const useReady = () => useContext(ReadyContext);
