import { useId } from "react";
import { LOGO_BUTTERFLY_PATH, LOGO_BUTTERFLY_VIEWBOX } from "@/components/ui/logo-path";

/*
 * The logo's butterfly with wings that can beat while the body stays still.
 * The logo draws it as one outline, so the shape is drawn twice: once clipped
 * to a band around the body and antennae (static), and once with that band
 * cut out (the wings), which a CSS class squashes toward the body line.
 *
 * The body runs from the head (≈1181, 463) to the tail (≈1290, 541), about
 * 36° below horizontal; the flap scales perpendicular to that line, pivoting
 * at (1235, 502). Everything is in logo coordinates, so the parts drop into
 * the full logo as well as into a stand-alone butterfly.
 */
const ANGLE = 36;
const PIVOT = "1235 502";

/** Head, antennae and body. */
const BODY_BAND = "M1052 325 L1128 325 L1160 415 L1210 440 L1312 512 L1306 560 L1262 560 L1160 492 L1052 492 Z";
/** Everything except the body band, via even-odd: the wings. */
const WINGS_AREA = `M1040 140 H1500 V570 H1040 Z ${BODY_BAND}`;

type PartsProps = {
  color: string;
  /** Class on the wing group that carries the flap animation (pivot 1235px 502px). */
  wingsClassName: string;
};

/** Body (still) and wings (animatable) as SVG content in logo coordinates. */
export function ButterflyParts({ color, wingsClassName }: PartsProps) {
  const id = useId().replace(/:/g, "");
  const body = `${id}-body`;
  const wings = `${id}-wings`;

  return (
    <g>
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
        <g className={wingsClassName}>
          <g transform={`rotate(${-ANGLE} ${PIVOT})`}>
            <path d={LOGO_BUTTERFLY_PATH} fill={color} fillRule="evenodd" clipPath={`url(#${wings})`} />
          </g>
        </g>
      </g>

      {/* Body and antennae, never moving. */}
      <path d={LOGO_BUTTERFLY_PATH} fill={color} fillRule="evenodd" clipPath={`url(#${body})`} />
    </g>
  );
}

/** Stand-alone butterfly with a slow, endless wing beat. Decorative. */
export function Butterfly({ className, color = "var(--brand)" }: { className?: string; color?: string }) {
  return (
    <svg aria-hidden="true" viewBox={LOGO_BUTTERFLY_VIEWBOX} className={`pointer-events-none overflow-visible ${className ?? ""}`}>
      <ButterflyParts color={color} wingsClassName="butterfly-flap" />
    </svg>
  );
}
