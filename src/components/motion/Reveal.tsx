"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useReady } from "./ReadyProvider";
import { DURATION, EASE, STAGGER } from "./tokens";

type RevealProps = {
  children: ReactNode;
  /** Position in a staggered group (0, 1, 2…). */
  index?: number;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "p" | "span" | "article";
  /** Play after the loader finishes instead of on scroll (used in the hero). */
  onReady?: boolean;
};

const hidden = { opacity: 0, y: 24, filter: "blur(4px)" };
const shown = { opacity: 1, y: 0, filter: "blur(0px)" };

/**
 * Soft fade-up with a hint of blur, played once when entering the viewport.
 * Under prefers-reduced-motion the CSS rule on [data-reveal] shows it instantly.
 */
export function Reveal({
  children,
  index = 0,
  delay = 0,
  className,
  as = "div",
  onReady = false,
}: RevealProps) {
  const { ready } = useReady();
  const Component = motion[as];
  const trigger = onReady
    ? { animate: ready ? shown : hidden }
    : { whileInView: shown, viewport: { once: true, margin: "0px 0px -10% 0px" } };
  return (
    <Component
      data-reveal=""
      className={className}
      initial={hidden}
      {...trigger}
      transition={{ duration: DURATION.base, ease: EASE, delay: delay + index * STAGGER }}
    >
      {children}
    </Component>
  );
}
