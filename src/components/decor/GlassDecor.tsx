import type { ReactNode } from "react";
import { Parallax } from "@/components/motion/Parallax";
import { Butterfly } from "./Butterfly";

/* Floating code-themed glass pieces that add depth to the sections. All are
   decorative, hidden from assistive tech and shown on large screens only. */

type DecorProps = { className?: string };

function Float({ className, speed, children }: DecorProps & { speed: number; children: ReactNode }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none -z-5 select-none ${className ?? ""}`}>
      <Parallax speed={speed}>{children}</Parallax>
    </div>
  );
}

/** The logo's butterfly perched on the rounded top-right corner of the card's border. */
function CornerButterfly({ color }: { color?: string }) {
  return <Butterfly color={color} className="absolute -top-[30px] -right-[11px] size-[38px]" />;
}

/** A tiny terminal for the dark skills section. */
export function GlassTerminal({ className }: DecorProps) {
  return (
    <Float className={className} speed={0.8}>
      <div dir="ltr" lang="en" className="glass w-[300px] rounded-[22px] p-5 font-mono text-[14px] leading-7 opacity-90">
        <CornerButterfly color="#cfc6f6" />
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

/** A small code object for the experience section. */
export function GlassCareer({ className, since }: DecorProps & { since: number }) {
  return (
    <Float className={className} speed={-0.8}>
      <div dir="ltr" lang="en" className="glass w-[290px] rounded-[22px] px-6 py-5 font-mono text-[14px] leading-7 opacity-90">
        <CornerButterfly />
        <p>
          <span className="text-brand/45">const </span>
          <span className="text-brand/80">career</span>
          <span className="text-brand/45"> = {"{"}</span>
        </p>
        <p className="ps-5">
          <span className="text-ink/45">since: </span>
          <span className="text-violet/80">{since}</span>
          <span className="text-brand/45">,</span>
        </p>
        <p className="ps-5">
          <span className="text-ink/45">focus: </span>
          <span className="text-violet/80">&quot;front-end&quot;</span>
          <span className="text-brand/45">,</span>
        </p>
        <p className="ps-5">
          <span className="text-ink/45">learning: </span>
          <span className="text-violet/80">true</span>
        </p>
        <p className="text-brand/45">{"};"}</p>
      </div>
    </Float>
  );
}

/** A folder tree of the featured projects, plus how many more there are. */
export function GlassTree({ className, names, more }: DecorProps & { names: string[]; more: number }) {
  return (
    <Float className={className} speed={0.8}>
      <div dir="ltr" lang="en" className="glass w-[270px] rounded-[22px] px-6 py-5 font-mono text-[14px] leading-7 opacity-90">
        <CornerButterfly />
        <p className="text-brand/80">projects/</p>
        {names.map((name, i) => (
          <p key={name} className="text-ink/55">
            <span className="text-brand/35">{i === names.length - 1 && more === 0 ? "└─ " : "├─ "}</span>
            {name}
          </p>
        ))}
        {more > 0 && (
          <p className="text-violet/75">
            <span className="text-brand/35">└─ </span>+{more} more
          </p>
        )}
      </div>
    </Float>
  );
}
