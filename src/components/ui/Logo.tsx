import { ButterflyParts } from "@/components/decor/Butterfly";
import { LOGO_LETTERS_PATH, LOGO_PATH, LOGO_RING_PATH, LOGO_RING_WIDTH, LOGO_VIEWBOX } from "./logo-path";

type LogoProps = {
  className?: string;
  /** Accessible name; omit for purely decorative use. */
  title?: string;
  /** Give the butterfly wings that can beat (class `logo-wings`); used by the loader. */
  flap?: boolean;
};

/** Inline HMP logo. Color follows `--logo-color` (defaults to brand violet). */
export function Logo({ className, title, flap = false }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={LOGO_VIEWBOX}
      className={`logo-svg ${className ?? ""}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {flap ? (
        <g className="logo-mark">
          <path fill="var(--logo-color, #4829AA)" fillRule="evenodd" d={LOGO_LETTERS_PATH} />
          <ButterflyParts color="var(--logo-color, #4829AA)" wingsClassName="logo-wings" />
        </g>
      ) : (
        <path className="logo-mark" fill="var(--logo-color, #4829AA)" fillRule="evenodd" d={LOGO_PATH} />
      )}
      <path
        className="logo-ring"
        fill="none"
        // Normalised length lets CSS draw the ring with a 0→1 dash offset.
        pathLength={1}
        stroke="var(--logo-color, #4829AA)"
        strokeWidth={LOGO_RING_WIDTH}
        strokeLinecap="round"
        d={LOGO_RING_PATH}
      />
    </svg>
  );
}
