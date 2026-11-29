"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useReady } from "@/components/motion/ReadyProvider";
import { EASE } from "@/components/motion/tokens";
import { LOGO_PATH, LOGO_RING_PATH, LOGO_RING_WIDTH, LOGO_VIEWBOX } from "@/components/ui/logo-path";

/**
 * Hero background, two layers on top of SectionLight:
 *
 * 1. The whole logo, carried over from the loader: when the loader fades out,
 *    the HMP letters, butterfly and ring stay and grow from loader size into a
 *    huge, very faint watermark behind the headline. Once it has settled, a
 *    point of light starts travelling along the ring.
 * 2. A lamp behind the curtain: a soft glow that lazily follows the pointer
 *    (desktop with a mouse only; it stays put for touch and reduced motion).
 *
 * The glow is built from stacked translucent strokes, not filter blur.
 */

/** Loader logo height ÷ ring size, so the ring starts where the loader left off. */
const START_SCALE = 0.15;
/** [stroke width, white alpha] pairs stacked into a soft glow around the ring. */
const GLOW = [
  [150, 0.025],
  [110, 0.03],
  [76, 0.035],
  [48, 0.04],
  [26, 0.05],
] as const;
/** Watermark strength of the logo itself (letters, butterfly and ring). */
const MARK = "rgba(72,41,170,0.045)";
/** Seconds the logo takes to grow; the light starts travelling afterwards. */
const GROW = 1.8;
/** Same idea for the travelling point of light. */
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

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <PointerLamp />

      <div className="absolute start-1/2 top-1/2 size-[min(150vw,1000px,100svh)] -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2">
        <motion.svg
          viewBox={LOGO_VIEWBOX}
          className="size-full overflow-visible"
          initial={reduce ? false : { scale: START_SCALE, opacity: 0 }}
          animate={ready || reduce ? { scale: 1, opacity: 1 } : undefined}
          transition={{ duration: GROW, ease: EASE }}
          fill="none"
          strokeLinecap="round"
        >
          {/* Glow band: many wide, very faint strokes, so no edge shows. */}
          {GLOW.map(([width, alpha]) => (
            <path key={width} d={LOGO_RING_PATH} stroke={`rgba(255,255,255,${alpha})`} strokeWidth={width} />
          ))}
          {/* The logo itself, exactly as in the loader but very faint. */}
          <path d={LOGO_PATH} fill={MARK} fillRule="evenodd" />
          <path d={LOGO_RING_PATH} stroke={MARK} strokeWidth={LOGO_RING_WIDTH} />
          {/* A point of light travelling along the ring, soft halo first.
              It fades in only after the logo has finished growing. */}
          <motion.g
            initial={reduce ? false : { opacity: 0 }}
            animate={ready || reduce ? { opacity: 1 } : undefined}
            transition={{ duration: 1.2, delay: reduce ? 0 : GROW, ease: EASE }}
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
        </motion.svg>
      </div>
    </div>
  );
}

/** Soft glow that eases towards the pointer while the hero is on screen. */
function PointerLamp() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lamp = ref.current;
    const area = lamp?.parentElement;
    if (!lamp || !area) return;
    const canFollow = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canFollow || reduce) return;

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
    const start = () => {
      if (!frame && onScreen) frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      const rect = area.getBoundingClientRect();
      target = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      lamp.style.opacity = "1";
      start();
    };
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      start();
    });

    observer.observe(area);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className="hero-lamp" />;
}
