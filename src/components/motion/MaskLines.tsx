"use client";

import { motion } from "framer-motion";
import { useReady } from "./ReadyProvider";
import { DURATION, EASE } from "./tokens";

type MaskLinesProps = {
  lines: string[];
  className?: string;
  lineClassName?: string[];
};

/** Each line rises from below (y: 100% → 0) inside an overflow-hidden mask. */
export function MaskLines({ lines, className, lineClassName = [] }: MaskLinesProps) {
  const { ready } = useReady();
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            data-mask-line=""
            className={`block ${lineClassName[i] ?? ""}`}
            initial={{ y: "100%" }}
            animate={ready ? { y: "0%" } : { y: "100%" }}
            transition={{ duration: DURATION.hero, ease: EASE, delay: i * 0.12 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
