"use client";

import { animate, motion, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { useReady } from "@/components/motion/ReadyProvider";
import { setPageScrollLocked } from "@/components/motion/SmoothScroll";
import { EASE } from "@/components/motion/tokens";
import {
  HANDOFF,
  HERO_MARK_ATTR,
  backdropOpacityAt,
  boxOf,
  flight,
  handoffTime,
  logoOpacityAt,
  markIntro,
  travelAt,
} from "@/components/motion/handoff";

/** Mark fades in, then the ring draws around it (see .loader-logo in CSS). */
const SHOW_MS = 1200;
const SEEN_KEY = "hmp-loader-seen";

/**
 * Lilac splash: the HMP mark and butterfly fade in, then the ring slowly
 * draws itself around them. On exit the logo grows towards the hero
 * watermark while the splash fades; once the splash is gone the watermark
 * (inside the hero, behind the text) takes over in the same frame and
 * finishes the flight. See handoff.ts for the shared clock.
 *
 * Shown once per session; skipped for reduced-motion visitors, who get a
 * short fade of the watermark instead.
 */
export function Loader({ label }: { label: string }) {
  const { setReady } = useReady();
  const [visible, setVisible] = useState(true);
  const logoRef = useRef<HTMLDivElement>(null);

  const backdrop = useTransform(handoffTime, backdropOpacityAt);
  const opacity = useTransform(handoffTime, (t) => (t < HANDOFF.swapAt ? logoOpacityAt(t) : 0));
  const x = useTransform(handoffTime, (t) => towards("cx", t));
  const y = useTransform(handoffTime, (t) => towards("cy", t));
  const scale = useTransform(handoffTime, (t) =>
    flight.from && flight.to ? 1 + (flight.to.width / flight.from.width - 1) * travelAt(t) : 1,
  );

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Skipped visits are already hidden by CSS; just release the hero at once.
    // A page opened in a background tab skips the splash too: nobody sees it,
    // and throttled timers would otherwise keep the hero hidden.
    const skip = root.dataset.loader === "skip" || reduce || document.visibilityState === "hidden";

    let textTimer = 0;
    let flightControls: ReturnType<typeof animate> | undefined;
    let fadeControls: ReturnType<typeof animate> | undefined;

    // Page scrolling is paused only while the splash and the flight run, so
    // the logo lands where it was measured. Every way out releases it: the
    // end of the flight, the no-flight path, an error, unmount, and a safety
    // timer in case none of those ever happens.
    let scrollLocked = false;
    const unlockScroll = () => {
      if (!scrollLocked) return;
      scrollLocked = false;
      setPageScrollLocked(false);
    };
    if (!skip) {
      scrollLocked = true;
      setPageScrollLocked(true);
    }
    const safety = window.setTimeout(unlockScroll, SHOW_MS + (HANDOFF.duration + 1) * 1000);

    /** Ends the splash without a flight: the watermark simply fades in. */
    const finishWithoutFlight = () => {
      handoffTime.set(1);
      fadeControls = animate(markIntro, 1, {
        duration: reduce ? HANDOFF.reducedFadeIn : HANDOFF.fadeIn,
        ease: EASE,
      });
      setVisible(false);
      setReady(true);
      unlockScroll();
    };

    const timer = window.setTimeout(
      () => {
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {
          /* storage unavailable — loader simply shows again next time */
        }

        try {
          const svg = logoRef.current?.querySelector("svg");
          const mark = document.querySelector(`[${HERO_MARK_ATTR}]`);
          if (skip || !svg || !mark) {
            finishWithoutFlight();
            return;
          }

          settleWings(logoRef.current);
          const to = boxOf(mark);
          // Opened on a #section link or a restored scroll position: the hero
          // is off screen, so the logo fades out in place instead of flying
          // out of the viewport.
          const heroInView = to.cy >= 0 && to.cy <= window.innerHeight;
          flight.from = heroInView ? boxOf(svg) : null;
          flight.to = heroInView ? to : null;
          markIntro.set(1);
          flightControls = animate(handoffTime, 1, {
            duration: HANDOFF.duration,
            ease: "linear",
            onComplete: () => {
              setVisible(false);
              unlockScroll();
            },
          });
          textTimer = window.setTimeout(() => setReady(true), HANDOFF.textAt * HANDOFF.duration * 1000);
        } catch {
          finishWithoutFlight();
        }
      },
      skip ? 0 : SHOW_MS,
    );
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(textTimer);
      window.clearTimeout(safety);
      flightControls?.stop();
      fadeControls?.stop();
      unlockScroll();
    };
  }, [setReady]);

  if (!visible) return null;

  return (
    <div
      data-loader-overlay=""
      role="status"
      aria-label={label}
      className="loader-failsafe pointer-events-none fixed inset-0 z-[100] grid place-items-center"
    >
      <motion.div className="absolute inset-0 bg-lilac" style={{ opacity: backdrop }} />
      <motion.div ref={logoRef} className="relative" style={{ x, y, scale, opacity }}>
        <div className="loader-logo">
          <Logo flap className="block h-24 w-auto md:h-36" />
        </div>
      </motion.div>
    </div>
  );
}

/** Offset of the loader logo from its splash position, along one axis, at clock `t`. */
function towards(axis: "cx" | "cy", t: number) {
  const { from, to } = flight;
  return from && to ? (to[axis] - from[axis]) * travelAt(t) : 0;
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
  // Done before the watermark takes over (HANDOFF.swapAt), so both look alike.
  wings.style.transition = "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)";
  wings.style.transform = "none";
}

/** Inline script run before first paint: skips the loader on repeat visits. */
export const loaderBootScript = `try{if(sessionStorage.getItem("${SEEN_KEY}"))document.documentElement.dataset.loader="skip"}catch(e){}`;
