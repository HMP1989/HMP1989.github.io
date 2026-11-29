import type { ReactNode } from "react";
import { Parallax } from "@/components/motion/Parallax";

/* Extra floating glass piece that adds depth to the skills section. It is
   decorative, hidden from assistive tech and shown on large screens only. */

type DecorProps = { className?: string };

function Float({ className, speed, children }: DecorProps & { speed: number; children: ReactNode }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none -z-5 select-none ${className ?? ""}`}>
      <Parallax speed={speed}>{children}</Parallax>
    </div>
  );
}

/** A tiny terminal for the dark skills section. */
export function GlassTerminal({ className }: DecorProps) {
  return (
    <Float className={className} speed={0.8}>
      <div dir="ltr" className="glass w-[300px] rounded-[22px] p-5 font-mono text-[14px] leading-7 opacity-90">
        <div className="mb-3 flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/12" />
        </div>
        <p className="text-white/55">
          <span className="text-white/35">$ </span>npm run build
        </p>
        <p className="text-[#cfc6f6]/85">✓ Compiled successfully</p>
      </div>
    </Float>
  );
}
