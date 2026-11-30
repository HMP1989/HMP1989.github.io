import { Parallax } from "@/components/motion/Parallax";
import { Butterfly } from "./Butterfly";

/** A faint code card showing <Haniye />. Decorative only. */
export function GlassCode({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none -z-5 select-none ${className ?? ""}`}>
      <Parallax speed={0.8}>
        <div
          dir="ltr"
          lang="en"
          className="glass rounded-[22px] px-7 py-5 font-mono text-[17px] leading-7 opacity-90"
        >
          <Butterfly className="absolute -top-5 -right-4 size-11 rotate-[8deg]" />
          <span className="text-brand/45">{"<"}</span>
          <span className="text-brand/75">Haniye</span>
          <span className="text-brand/45">{" />"}</span>
        </div>
      </Parallax>
    </div>
  );
}
