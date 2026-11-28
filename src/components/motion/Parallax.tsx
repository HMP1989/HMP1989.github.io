"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { PARALLAX_MAX } from "./tokens";

type ParallaxProps = {
  children: ReactNode;
  /** Fraction of the max travel (−1…1). Negative moves against the scroll. */
  speed?: number;
  className?: string;
};

/** Very gentle vertical parallax based on the element's own scroll progress. */
export function Parallax({ children, speed = 1, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const travel = reduce ? 0 : (PARALLAX_MAX / 2) * speed;
  const y = useTransform(scrollYProgress, [0, 1], [travel, -travel]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
