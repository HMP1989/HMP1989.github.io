"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { useReady } from "@/components/motion/ReadyProvider";
import { EASE } from "@/components/motion/tokens";

const SHOW_MS = 1000;
const SEEN_KEY = "hmp-loader-seen";

/**
 * Lilac splash with a softly breathing logo. Shown once per session for
 * about a second; skipped entirely for reduced-motion visitors.
 */
export function Loader({ label }: { label: string }) {
  const { setReady } = useReady();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Skipped visits are already hidden by CSS; just release the hero at once.
    // A page opened in a background tab skips the splash too: nobody sees it,
    // and throttled timers would otherwise keep the hero hidden.
    const skip = root.dataset.loader === "skip" || reduce || document.visibilityState === "hidden";

    const timer = window.setTimeout(
      () => {
        setVisible(false);
        setReady(true);
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {
          /* storage unavailable — loader simply shows again next time */
        }
      },
      skip ? 0 : SHOW_MS,
    );
    return () => window.clearTimeout(timer);
  }, [setReady]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          data-loader-overlay=""
          role="status"
          aria-label={label}
          className="loader-failsafe fixed inset-0 z-[100] grid place-items-center bg-lilac"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="loader-logo">
            <Logo className="animate-breathe h-14 w-auto md:h-16" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Inline script run before first paint: skips the loader on repeat visits. */
export const loaderBootScript = `try{if(sessionStorage.getItem("${SEEN_KEY}"))document.documentElement.dataset.loader="skip"}catch(e){}`;
