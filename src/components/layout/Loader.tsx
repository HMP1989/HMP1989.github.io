"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { useReady } from "@/components/motion/ReadyProvider";
import { EASE } from "@/components/motion/tokens";
import { HANDOFF, HERO_MARK_ATTR } from "@/components/motion/handoff";

/** Mark fades in, then the ring draws around it (see .loader-logo in CSS). */
const SHOW_MS = 2300;
const SEEN_KEY = "hmp-loader-seen";

/**
 * Lilac splash: the HMP mark and butterfly fade in, then the ring slowly
 * draws itself around them. On exit the splash fades while the logo itself
 * grows and fades into the hero watermark, so it never "reappears" behind
 * the hero: it is the same logo. Shown once per session; skipped entirely for reduced-motion visitors.
 */
export function Loader({ label }: { label: string }) {
  const { setReady } = useReady();
  const [visible, setVisible] = useState(true);
  const logoRef = useRef<HTMLDivElement>(null);
  // Where the logo flies on exit; measured right before the splash leaves.
  const [target, setTarget] = useState<Target>(NO_MOVE);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Skipped visits are already hidden by CSS; just release the hero at once.
    // A page opened in a background tab skips the splash too: nobody sees it,
    // and throttled timers would otherwise keep the hero hidden.
    const skip = root.dataset.loader === "skip" || reduce || document.visibilityState === "hidden";

    const timer = window.setTimeout(
      () => {
        settleWings(logoRef.current);
        setTarget(measureTarget(logoRef.current));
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
    <AnimatePresence custom={target}>
      {visible && (
        <motion.div
          key="loader"
          data-loader-overlay=""
          role="status"
          aria-label={label}
          className="loader-failsafe pointer-events-none fixed inset-0 z-[100] grid place-items-center"
          // Stays mounted until the logo below has finished its flight.
          exit={{ opacity: 1, transition: { duration: HANDOFF.duration } }}
        >
          <motion.div
            className="absolute inset-0 bg-lilac"
            exit={{ opacity: 0 }}
            transition={{ duration: HANDOFF.backdrop, ease: EASE }}
          />
          <motion.div
            ref={logoRef}
            className="relative"
            custom={target}
            variants={{ exit: (t: Target) => ({ ...t, opacity: HANDOFF.markOpacity }) }}
            exit="exit"
            // Fades faster than it grows, so it is already faint when it
            // passes over the hero headline.
            transition={{ duration: HANDOFF.duration, ease: EASE, opacity: { duration: 0.9, ease: "easeOut" } }}
          >
            <div className="loader-logo">
              <Logo flap className="h-24 w-auto md:h-36" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * The wings beat only while the splash is up. When the logo starts flying
 * into the hero, freeze them where they are and ease them back to fully open,
 * so the logo lands on the (still) watermark looking exactly like it.
 */
function settleWings(logo: HTMLElement | null) {
  const wings = logo?.querySelector<SVGGElement>(".logo-wings");
  if (!wings) return;
  const current = getComputedStyle(wings).transform;
  wings.style.animation = "none";
  wings.style.transform = current === "none" ? "" : current;
  void wings.getBoundingClientRect(); // commit the frozen pose before easing out
  wings.style.transition = "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)";
  wings.style.transform = "none";
}

type Target = { x: number; y: number; scale: number };
const NO_MOVE: Target = { x: 0, y: 0, scale: 1 };

/** Offset and scale that place the loader logo exactly over the hero watermark. */
function measureTarget(logo: HTMLElement | null): Target {
  const mark = document.querySelector(`[${HERO_MARK_ATTR}]`);
  if (!logo || !mark) return NO_MOVE;
  const from = logo.getBoundingClientRect();
  const to = mark.getBoundingClientRect();
  if (!from.width || !to.width) return NO_MOVE;
  return {
    x: to.left + to.width / 2 - (from.left + from.width / 2),
    y: to.top + to.height / 2 - (from.top + from.height / 2),
    scale: to.width / from.width,
  };
}

/** Inline script run before first paint: skips the loader on repeat visits. */
export const loaderBootScript = `try{if(sessionStorage.getItem("${SEEN_KEY}"))document.documentElement.dataset.loader="skip"}catch(e){}`;
