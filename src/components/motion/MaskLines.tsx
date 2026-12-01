"use client";

import { motion } from "framer-motion";
import { useReady } from "./ReadyProvider";
import { DURATION, EASE } from "./tokens";

const HIDDEN_Y = "115%";

type MaskLinesProps = {
  lines: string[];
  className?: string;
  lineClassName?: string[];
};

/**
 * Each line rises from below inside an overflow-hidden mask. It starts a
 * little further down than its own height (HIDDEN_Y): glyph parts that reach
 * above the tight line box (the dots on i, Persian dots) would otherwise peek
 * through the mask's bottom padding before the reveal starts.
 */
export function MaskLines({ lines, className, lineClassName = [] }: MaskLinesProps) {
  const { ready } = useReady();
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            data-mask-line=""
            className={`block ${lineClassName[i] ?? ""}`}
            initial={{ y: HIDDEN_Y }}
            animate={ready ? { y: "0%" } : { y: HIDDEN_Y }}
            transition={{ duration: DURATION.hero, ease: EASE, delay: i * 0.12 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
