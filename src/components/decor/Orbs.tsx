import type { CSSProperties } from "react";

export type Orb = {
  /** Tailwind classes for size/position, written with logical properties. */
  className: string;
  color: string;
  opacity?: number;
  duration?: number;
  delay?: number;
};

/** Soft blurred gradient orbs that drift slowly (20–30s cycles). Decorative only. */
export function Orbs({ orbs, className = "-z-10" }: { orbs: Orb[]; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {orbs.map((orb, i) => (
        <span
          key={i}
          className={`orb ${orb.className}`}
          style={
            {
              background: `radial-gradient(circle at 50% 50%, ${orb.color}, transparent 70%)`,
              opacity: orb.opacity ?? 0.5,
              animationDelay: `${orb.delay ?? 0}s`,
              "--orb-duration": `${orb.duration ?? 26}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
