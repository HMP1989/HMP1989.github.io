"use client";

import { motion, useReducedMotion, useScroll } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Vertical timeline whose line fills gently as the visitor scrolls. */
export function Timeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });

  return (
    <ol ref={ref} className="relative space-y-14 ps-10 md:ps-14">
      <span aria-hidden="true" className="absolute start-[7px] top-2 bottom-2 w-px bg-brand/12" />
      <motion.span
        aria-hidden="true"
        className="absolute start-[7px] top-2 bottom-2 w-px origin-top bg-brand/60"
        style={{ scaleY: reduce ? 1 : scrollYProgress }}
      />
      {children}
    </ol>
  );
}
