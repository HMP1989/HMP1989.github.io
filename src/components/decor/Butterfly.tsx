import { LOGO_BUTTERFLY_PATH, LOGO_BUTTERFLY_VIEWBOX } from "@/components/ui/logo-path";

/**
 * The logo's butterfly, slowly beating its wings. It is drawn in profile, so
 * a flap is a squash perpendicular to the body: the body runs diagonally
 * (about 46°), hence the rotate → scale → rotate-back nesting. Decorative.
 */
const BODY = "1225 470";

export function Butterfly({ className, color = "var(--brand)" }: { className?: string; color?: string }) {
  return (
    <svg aria-hidden="true" viewBox={LOGO_BUTTERFLY_VIEWBOX} className={`pointer-events-none ${className ?? ""}`}>
      <g transform={`rotate(46 ${BODY})`}>
        <g className="butterfly-flap">
          <g transform={`rotate(-46 ${BODY})`}>
            <path d={LOGO_BUTTERFLY_PATH} fill={color} fillRule="evenodd" />
          </g>
        </g>
      </g>
    </svg>
  );
}
