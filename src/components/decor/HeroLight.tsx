"use client";

import { motion, useReducedMotion, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { useReady } from "@/components/motion/ReadyProvider";
import { EASE } from "@/components/motion/tokens";
import {
  HANDOFF,
  HERO_MARK_ATTR,
  flight,
  handoffTime,
  logoOpacityAt,
  markIntro,
  travelAt,
} from "@/components/motion/handoff";
import { LOGO_PATH, LOGO_RING_PATH, LOGO_RING_WIDTH, LOGO_VIEWBOX } from "@/components/ui/logo-path";

/**
 * Hero background, two layers on top of SectionLight:
 *
 * 1. The whole logo as a huge, very faint watermark behind the headline. It
 *    takes over from the loader's logo mid-flight, at the same size, place
 *    and opacity, and finishes the flight itself behind the text (see
 *    handoff.ts). Then a point of light starts traveling along the ring.
 * 2. A lamp behind the curtain: a soft glow that lazily follows the pointer
 *    (desktop with a mouse only; it stays put for touch and reduced motion).
 *
 * The glow is built from stacked translucent strokes, not filter blur.
 */

/** [stroke width, white alpha] pairs stacked into a soft glow around the ring. */
const GLOW = [
  [150, 0.025],
  [110, 0.03],
  [76, 0.035],
  [48, 0.04],
  [26, 0.05],
] as const;

/** Same idea for the traveling point of light. */
const ORBIT = [
  [70, 0.08],
  [44, 0.14],
  [24, 0.3],
  [8, 0.85],
] as const;
/** How quickly the lamp catches up with the pointer each frame (0–1). */
const FOLLOW = 0.06;

export function HeroLight() {
  const { ready } = useReady();
  const reduce = useReducedMotion();
  // `ready` fires at HANDOFF.textAt during a flight; the logo lands a little later.
  const landAt = ready && flight.from ? (1 - HANDOFF.textAt) * HANDOFF.duration : 0;

  // Same clock as the loader logo: hidden until the swap, then it carries on
  // from exactly where the loader logo was.
  const x = useTransform(handoffTime, (t) => backFrom("cx", t));
  const y = useTransform(handoffTime, (t) => backFrom("cy", t));
  const scale = useTransform(handoffTime, (t) => {
    const { from, to } = flight;
    return from && to ? from.width / to.width + (1 - from.width / to.width) * travelAt(t) : 1;
  });
  const opacity = useTransform([handoffTime, markIntro], ([t, intro]: number[]) =>
    t >= HANDOFF.swapAt ? logoOpacityAt(t) * intro : 0,
  );

  // The orbiting light repaints every frame; pause it while the hero is off screen.
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => {
      root.toggleAttribute("data-offscreen", !entry.isIntersecting);
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <PointerLamp />

      <div
        {...{ [HERO_MARK_ATTR]: "" }}
        className="absolute start-1/2 top-1/2 size-[min(110vw,100svh)] md:size-[min(150vw,1000px,100svh)] -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2"
      >
        <svg viewBox={LOGO_VIEWBOX} className="size-full overflow-visible" fill="none" strokeLinecap="round">
          {/* Glow band: many wide, very faint strokes, so no edge shows. */}
          <motion.g
            initial={reduce ? false : { opacity: 0 }}
            animate={ready || reduce ? { opacity: 1 } : undefined}
            transition={{ duration: HANDOFF.fadeIn, ease: EASE }}
          >
            {GLOW.map(([width, alpha]) => (
              <path key={width} d={LOGO_RING_PATH} stroke={`rgba(255,255,255,${alpha})`} strokeWidth={width} />
            ))}
          </motion.g>
          {/* A point of light traveling along the ring, soft halo first.
              It fades in only after the logo has finished growing. */}
          <motion.g
            initial={reduce ? false : { opacity: 0 }}
            animate={ready || reduce ? { opacity: 1 } : undefined}
            transition={{ duration: 1.2, delay: landAt, ease: EASE }}
          >
            {ORBIT.map(([width, alpha]) => (
              <path
                key={width}
                className="hero-ring-orbit"
                d={LOGO_RING_PATH}
                pathLength={1}
                stroke={`rgba(255,255,255,${alpha})`}
                strokeWidth={width}
              />
            ))}
          </motion.g>
        </svg>
        {/* The logo itself, as in the loader but very faint. Its own layer so
            it can carry the flight transform without moving the glow. */}
        <motion.svg
          viewBox={LOGO_VIEWBOX}
          className="absolute inset-0 size-full overflow-visible"
          fill="none"
          strokeLinecap="round"
          style={{ x, y, scale, opacity }}
        >
          <path d={LOGO_PATH} fill="#4829aa" fillRule="evenodd" />
          <path d={LOGO_RING_PATH} stroke="#4829aa" strokeWidth={LOGO_RING_WIDTH} />
        </motion.svg>
      </div>
    </div>
  );
}

/** Offset of the watermark back towards the loader logo, along one axis, at clock `t`. */
function backFrom(axis: "cx" | "cy", t: number) {
  const { from, to } = flight;
  return from && to ? (from[axis] - to[axis]) * (1 - travelAt(t)) : 0;
}

/** Soft glow that eases towards the pointer while the hero is on screen. */
function PointerLamp() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lamp = ref.current;
    const area = lamp?.parentElement;
    if (!lamp || !area) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const start = () => {
      let target = { x: area.clientWidth / 2, y: area.clientHeight * 0.45 };
      const pos = { ...target };
      let frame = 0;
      let onScreen = true;

      const tick = () => {
        pos.x += (target.x - pos.x) * FOLLOW;
        pos.y += (target.y - pos.y) * FOLLOW;
        lamp.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
        const settled = Math.abs(target.x - pos.x) < 0.5 && Math.abs(target.y - pos.y) < 0.5;
        frame = settled || !onScreen ? 0 : requestAnimationFrame(tick);
      };
      const run = () => {
        if (!frame && onScreen) frame = requestAnimationFrame(tick);
      };

      const onMove = (event: PointerEvent) => {
        const rect = area.getBoundingClientRect();
        target = { x: event.clientX - rect.left, y: event.clientY - rect.top };
        lamp.style.opacity = "1";
        run();
      };
      const observer = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        run();
      });

      observer.observe(area);
      window.addEventListener("pointermove", onMove, { passive: true });
      return () => {
        observer.disconnect();
        window.removeEventListener("pointermove", onMove);
        cancelAnimationFrame(frame);
        // Back to rest: the lamp only shows again once the pointer moves.
        lamp.style.opacity = "";
        lamp.style.transform = "";
      };
    };

    // Follow the reduced-motion preference live, like Lenis and LightParallax.
    let stop: (() => void) | null = null;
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

  return <div ref={ref} className="hero-lamp" />;
}
