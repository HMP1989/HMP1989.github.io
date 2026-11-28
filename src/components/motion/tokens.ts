/** Shared motion tokens — calm, short-distance, no bounce. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  hover: 0.5,
  base: 1,
  slow: 1.2,
  hero: 1.3,
} as const;

export const STAGGER = 0.09;

/** Max parallax travel (px) across the whole scroll range. */
export const PARALLAX_MAX = 48;
