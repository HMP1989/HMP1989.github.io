import { Parallax } from "@/components/motion/Parallax";

/** A tiny, faint glass browser window used in the hero. Decorative only. */
export function GlassBrowser({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none select-none ${className ?? ""}`}>
      <Parallax speed={-1}>
        <div dir="ltr" className="glass w-[260px] rounded-2xl p-3 opacity-70 lg:w-[300px]">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-brand/25" />
            <span className="size-2 rounded-full bg-brand/18" />
            <span className="size-2 rounded-full bg-brand/12" />
            <span className="ms-3 h-2 flex-1 rounded-full bg-brand/10" />
          </div>
          <div className="mt-4 space-y-2.5 px-1 pb-2">
            <span className="block h-3 w-2/3 rounded-full bg-brand/16" />
            <span className="block h-2 w-full rounded-full bg-brand/10" />
            <span className="block h-2 w-5/6 rounded-full bg-brand/10" />
            <div className="flex gap-2 pt-2">
              <span className="block h-12 flex-1 rounded-lg bg-white/50" />
              <span className="block h-12 flex-1 rounded-lg bg-white/35" />
            </div>
          </div>
        </div>
      </Parallax>
    </div>
  );
}
