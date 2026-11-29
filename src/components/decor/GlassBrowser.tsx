import { Parallax } from "@/components/motion/Parallax";

/** A faint glass browser window used in the hero. Decorative only. */
export function GlassBrowser({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none -z-5 select-none ${className ?? ""}`}>
      <Parallax speed={-1}>
        <div dir="ltr" className="glass w-[300px] rounded-[24px] p-4 opacity-90 xl:w-[360px]">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-brand/25" />
            <span className="size-2.5 rounded-full bg-brand/18" />
            <span className="size-2.5 rounded-full bg-brand/12" />
            <span className="ms-3 h-2.5 flex-1 rounded-full bg-brand/10" />
          </div>
          <div className="mt-5 space-y-3 px-1 pb-2">
            <span className="block h-3.5 w-2/3 rounded-full bg-brand/16" />
            <span className="block h-2.5 w-full rounded-full bg-brand/10" />
            <span className="block h-2.5 w-5/6 rounded-full bg-brand/10" />
            <span className="block h-7 w-28 rounded-full bg-brand/20" />
            <div className="flex gap-2.5 pt-2">
              <span className="block h-20 flex-1 rounded-xl bg-white/55" />
              <span className="block h-20 flex-1 rounded-xl bg-white/40" />
              <span className="block h-20 flex-1 rounded-xl bg-white/30" />
            </div>
          </div>
        </div>
      </Parallax>
    </div>
  );
}
