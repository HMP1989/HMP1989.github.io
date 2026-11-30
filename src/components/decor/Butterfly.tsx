import { useId } from "react";
import { LOGO_BUTTERFLY_PATH, LOGO_BUTTERFLY_VIEWBOX } from "@/components/ui/logo-path";

/**
 * The logo's butterfly, slowly opening and closing its wings while the body
 * stays still. The logo draws it as one outline, so the shape is drawn twice:
 * once clipped to a band around the body and antennae (static), and once with
 * that band cut out (the wings), which is squashed toward the body line.
 *
 * The body runs from the head (≈1181, 463) to the tail (≈1290, 541), about
 * 36° below horizontal; the flap scales perpendicular to that line.
 */
const ANGLE = 36;
const PIVOT = "1235 502";

/** Head, antennae and body (logo coordinates). */
const BODY_BAND = "M1052 325 L1128 325 L1160 415 L1210 440 L1312 512 L1306 560 L1262 560 L1160 492 L1052 492 Z";
/** Everything except the body band, via even-odd: the wings. */
const WINGS_AREA = `M1040 140 H1500 V570 H1040 Z ${BODY_BAND}`;

export function Butterfly({ className, color = "var(--brand)" }: { className?: string; color?: string }) {
  const id = useId().replace(/:/g, "");
  const body = `${id}-body`;
  const wings = `${id}-wings`;

  return (
    <svg aria-hidden="true" viewBox={LOGO_BUTTERFLY_VIEWBOX} className={`pointer-events-none overflow-visible ${className ?? ""}`}>
      <defs>
        <clipPath id={body} clipPathUnits="userSpaceOnUse">
          <path d={BODY_BAND} />
        </clipPath>
        <clipPath id={wings} clipPathUnits="userSpaceOnUse">
          <path d={WINGS_AREA} clipRule="evenodd" />
        </clipPath>
      </defs>

      {/* Wings: rotate so the body lies flat, squash vertically, rotate back. */}
      <g transform={`rotate(${ANGLE} ${PIVOT})`}>
        <g className="butterfly-flap">
          <g transform={`rotate(${-ANGLE} ${PIVOT})`}>
            <path d={LOGO_BUTTERFLY_PATH} fill={color} fillRule="evenodd" clipPath={`url(#${wings})`} />
          </g>
        </g>
      </g>

      {/* Body and antennae, never moving. */}
      <path d={LOGO_BUTTERFLY_PATH} fill={color} fillRule="evenodd" clipPath={`url(#${body})`} />
    </svg>
  );
}
