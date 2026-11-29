/**
 * Loader → hero hand-off. The loader logo grows and fades into the faint
 * hero watermark; both sides must agree on timing and the final strength.
 */
export const HANDOFF = {
  /** Seconds the loader logo takes to grow into the watermark. */
  duration: 1.8,
  /** Seconds the lilac splash takes to fade, revealing the hero under the logo. */
  backdrop: 0.9,
  /** Opacity of the watermark (letters, butterfly and ring). */
  markOpacity: 0.045,
} as const;

/** The hero watermark box the loader logo flies to. */
export const HERO_MARK_ATTR = "data-hero-mark";
