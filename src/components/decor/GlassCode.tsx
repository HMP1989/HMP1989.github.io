import { Parallax } from "@/components/motion/Parallax";

/** A small faint code card showing <Haniye />. Decorative only. */
export function GlassCode({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none select-none ${className ?? ""}`}>
      <Parallax speed={0.8}>
        <div
          dir="ltr"
          className="glass rounded-2xl px-5 py-4 font-mono text-[13px] leading-6 opacity-75"
        >
          <span className="text-brand/45">{"<"}</span>
          <span className="text-brand/70">Haniye</span>
          <span className="text-brand/45">{" />"}</span>
        </div>
      </Parallax>
    </div>
  );
}
