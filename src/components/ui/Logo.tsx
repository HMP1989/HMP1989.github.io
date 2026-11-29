import { LOGO_PATH, LOGO_RING_PATH, LOGO_RING_WIDTH, LOGO_VIEWBOX } from "./logo-path";

type LogoProps = {
  className?: string;
  /** Accessible name; omit for purely decorative use. */
  title?: string;
};

/** Inline HMP logo. Color follows `--logo-color` (defaults to brand violet). */
export function Logo({ className, title }: LogoProps) {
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
      <path className="logo-mark" fill="var(--logo-color, #4829AA)" fillRule="evenodd" d={LOGO_PATH} />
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
