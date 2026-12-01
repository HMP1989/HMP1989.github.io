import { cubicBezier, motionValue } from "framer-motion";
import { EASE } from "./tokens";

/**
 * Loader → hero hand-off.
 *
 * One clock (`handoffTime`, linear 0 → 1) drives everything, so both sides
 * always agree frame by frame:
 *
 * - The loader logo grows from the splash towards the hero watermark while
 *   the lilac splash fades. Its opacity eases continuously down to the
 *   watermark's own opacity.
 * - The moment the splash is fully gone (`swapAt`), the hero watermark takes
 *   over in the same frame, at the same size, position and opacity, and
 *   finishes the flight itself. It lives inside the hero, behind the headline,
 *   so the logo never passes over the text.
 * - The hero text starts at `textAt`, once the logo has done most of its way.
 */
export const HANDOFF = {
  /** Seconds for the whole flight. */
  duration: 1.3,
  /** Clock value at which the splash is gone and the watermark takes over. */
  swapAt: 0.45,
  /** Clock value at which the logo has reached the watermark opacity. */
  opacityEnd: 0.6,
  /** Clock value at which the hero headline and text start to appear. */
  textAt: 0.7,
  /** Opacity of the watermark (letters, butterfly and ring). */
  markOpacity: 0.045,
  /** Watermark fade-in when there is no hand-off (repeat visit). */
  fadeIn: 1.2,
  /** Watermark fade-in for reduced-motion visitors. */
  reducedFadeIn: 0.4,
} as const;

/** The hero watermark box the loader logo flies to. */
export const HERO_MARK_ATTR = "data-hero-mark";

/** Linear hand-off clock, 0 → 1 over HANDOFF.duration. Stays 0 until the flight starts. */
export const handoffTime = motionValue(0);
/** Watermark fade-in (0 → 1), used when there is no flight; 1 during a flight. */
export const markIntro = motionValue(0);

const ease = cubicBezier(...EASE);
/** Gentle S-curve for the fades, so no single frame drops much opacity. */
const fade = cubicBezier(0.65, 0, 0.35, 1);
const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** Eased share of the way travelled (size and position) at clock `t`. */
export const travelAt = (t: number) => ease(clamp01(t));

/** Logo opacity at clock `t`: 1 on the splash, easing to the watermark opacity. */
export const logoOpacityAt = (t: number) =>
  1 + (HANDOFF.markOpacity - 1) * fade(clamp01(t / HANDOFF.opacityEnd));

/** Splash backdrop opacity at clock `t`: gone exactly at the swap. */
export const backdropOpacityAt = (t: number) => 1 - fade(clamp01(t / HANDOFF.swapAt));

/**
 * Loader logo box and watermark box, measured right before the flight.
 * Both sides interpolate between these with the same `travelAt`, so at any
 * moment they would draw the logo in exactly the same place and size.
 */
export type Box = { cx: number; cy: number; width: number };
export const flight: { from: Box | null; to: Box | null } = { from: null, to: null };

export const boxOf = (el: Element): Box => {
  const r = el.getBoundingClientRect();
  return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, width: r.width };
};
