import type { ReactNode } from "react";
import { Parallax } from "@/components/motion/Parallax";

/* Extra floating glass pieces that add depth to the sections. All are
   decorative, hidden from assistive tech and shown on large screens only. */

type DecorProps = { className?: string };

function Float({ className, speed, children }: DecorProps & { speed: number; children: ReactNode }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none -z-5 select-none ${className ?? ""}`}>
      <Parallax speed={speed}>{children}</Parallax>
    </div>
  );
}

/** A colour palette card: the site's own violets. */
export function GlassPalette({ className }: DecorProps) {
  const swatches = ["#4829aa", "#7b5cf0", "#b9a8f5", "#e7e3fb"];
  return (
    <Float className={className} speed={1}>
      <div dir="ltr" className="glass w-[220px] rounded-[22px] p-4 opacity-90">
        <span className="block h-2 w-16 rounded-full bg-brand/18" />
        <div className="mt-4 flex gap-2">
          {swatches.map((c) => (
            <span key={c} className="size-9 rounded-xl border border-white/70" style={{ background: c }} />
          ))}
        </div>
      </div>
    </Float>
  );
}

/** A small activity grid, like a contribution graph. */
export function GlassActivity({ className }: DecorProps) {
  // Fixed pattern so server and client render the same thing.
  const levels = [1, 3, 2, 0, 4, 2, 1, 2, 4, 3, 1, 0, 2, 3, 3, 1, 2, 4, 0, 2, 3, 2, 4, 1, 3, 2, 1, 4];
  const shade = ["bg-brand/8", "bg-brand/20", "bg-brand/35", "bg-brand/55", "bg-brand/75"];
  return (
    <Float className={className} speed={-0.8}>
      <div dir="ltr" className="glass w-[280px] rounded-[22px] p-5 opacity-90">
        <span className="block h-2 w-20 rounded-full bg-brand/18" />
        <div className="mt-4 grid grid-cols-7 gap-1.5">
          {levels.map((l, i) => (
            <span key={i} className={`aspect-square rounded-[5px] ${shade[l]}`} />
          ))}
        </div>
      </div>
    </Float>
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
