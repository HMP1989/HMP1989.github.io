import type { ReactNode } from "react";

/** Centered content width with the shared side padding. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1320px] px-pad ${className ?? ""}`}>{children}</div>;
}
