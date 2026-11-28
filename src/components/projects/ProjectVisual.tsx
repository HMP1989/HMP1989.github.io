import Image from "next/image";
import type { Project } from "@/data/resume.types";

type ProjectVisualProps = { project: Project; dark: boolean };

const hostOf = (url?: string) => {
  if (!url) return "";
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return "";
  }
};

/**
 * Right-hand visual of a featured project card.
 * With screenshots: up to three images layered like overlapping windows.
 * Without: a glass browser + phone mockup carrying the site's address.
 */
export function ProjectVisual({ project, dark }: ProjectVisualProps) {
  const images = project.images?.slice(0, 3) ?? [];
  const tone = dark ? "text-white" : "text-brand";

  if (images.length > 0) {
    const [main, ...rest] = images;
    return (
      // The main image stays in flow so it sets the height; the extra ones
      // overlap its lower edge (with room reserved by the bottom padding).
      <div className="relative pb-10">
        <figure className="overflow-hidden rounded-2xl border border-current/10 shadow-[0_30px_60px_-30px_rgba(13,11,26,0.45)]">
          <Image
            src={main.src}
            alt={main.alt}
            width={main.width}
            height={main.height}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-auto w-full"
          />
        </figure>
        {rest.map((image, i) => (
          <figure
            key={image.src}
            className={`absolute w-[46%] overflow-hidden rounded-2xl border border-current/10 shadow-[0_24px_48px_-24px_rgba(13,11,26,0.5)] ${
              i === 0 ? "bottom-0 end-[-4%]" : "bottom-0 end-[38%]"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 260px, 50vw"
              className="h-auto w-full"
            />
          </figure>
        ))}
      </div>
    );
  }

  const host = hostOf(project.url);
  return (
    <div aria-hidden="true" className={`relative h-full min-h-[320px] select-none ${tone}`}>
      {/* Browser window */}
      <div dir="ltr" className="glass absolute inset-x-0 top-0 rounded-2xl p-4 shadow-[0_30px_60px_-34px_rgba(13,11,26,0.45)]">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-current/30" />
          <span className="size-2.5 rounded-full bg-current/20" />
          <span className="size-2.5 rounded-full bg-current/12" />
          <span className="ms-4 flex h-6 flex-1 items-center rounded-full bg-current/8 px-3 text-[11px] font-medium tracking-wide opacity-70">
            {host}
          </span>
        </div>
        <div className="mt-6 grid grid-cols-[1.2fr_1fr] gap-5 px-1 pb-3">
          <div className="space-y-3 pt-2">
            <span className="block h-4 w-4/5 rounded-full bg-current/22" />
            <span className="block h-4 w-3/5 rounded-full bg-current/22" />
            <span className="block h-2.5 w-full rounded-full bg-current/10" />
            <span className="block h-2.5 w-5/6 rounded-full bg-current/10" />
            <span className="mt-4 block h-8 w-28 rounded-full bg-current/25" />
          </div>
          <span className="block aspect-[4/3] rounded-xl bg-current/12" />
        </div>
        <div className="grid grid-cols-3 gap-3 px-1 pt-2 pb-1">
          <span className="block h-16 rounded-xl bg-white/40" />
          <span className="block h-16 rounded-xl bg-white/30" />
          <span className="block h-16 rounded-xl bg-white/20" />
        </div>
      </div>
      {/* Phone */}
      <div dir="ltr" className="glass absolute end-[6%] -bottom-6 w-[30%] min-w-[120px] rounded-[26px] p-2.5 shadow-[0_30px_60px_-30px_rgba(13,11,26,0.5)]">
        <span className="mx-auto block h-1.5 w-10 rounded-full bg-current/20" />
        <div className="mt-3 space-y-2 px-1.5 pb-3">
          <span className="block aspect-[4/3] rounded-lg bg-current/14" />
          <span className="block h-2.5 w-4/5 rounded-full bg-current/20" />
          <span className="block h-2 w-full rounded-full bg-current/10" />
          <span className="block h-2 w-3/5 rounded-full bg-current/10" />
          <span className="mt-2 block h-6 w-3/5 rounded-full bg-current/25" />
        </div>
      </div>
    </div>
  );
}
