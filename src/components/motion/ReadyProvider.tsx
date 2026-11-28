"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type ReadyState = { ready: boolean; setReady: (value: boolean) => void };

const ReadyContext = createContext<ReadyState>({ ready: true, setReady: () => {} });

/** Hero animations start even if the loader never reports back. */
const FALLBACK_MS = 1500;

/**
 * Signals when the loader has finished so hero animations can start.
 * The loader is the normal trigger, but the hero must never stay hidden:
 * a timer releases it after FALLBACK_MS, and a page opened in a background
 * tab (where timers are throttled) is released as soon as it becomes visible.
 */
export function ReadyProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;
    const release = () => setReady(true);
    const onVisible = () => {
      if (document.visibilityState === "visible") release();
    };
    // Restored from the back/forward cache: the loader will not run again.
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) release();
    };

    const timer = window.setTimeout(release, FALLBACK_MS);
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [ready]);

  return (
    <ReadyContext.Provider value={{ ready, setReady }}>{children}</ReadyContext.Provider>
  );
}

export const useReady = () => useContext(ReadyContext);
