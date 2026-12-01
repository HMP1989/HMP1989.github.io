import Image from "next/image";
import type { Project } from "@/data/resume.types";
import type { ScreenAltLabels } from "./meta";

type ProjectVisualProps = { project: Project; alt: ScreenAltLabels };

const hostOf = (url?: string) => {
  if (!url) return "";
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return "";
  }
};

/**
 * Right-hand visual of a featured project card: a glass browser window with a
 * phone in front of it. With screenshots (`project.screens`) the frames show
 * the live site on desktop and mobile; without them, an empty glass mockup.
 * The screenshots carry alt text; the frames around them (and the whole
 * mockup when there are no screenshots) are hidden from assistive tech.
 */
export function ProjectVisual({ project, alt }: ProjectVisualProps) {
  const host = hostOf(project.url);
  const screens = project.screens;

  return (
    <div
      aria-hidden={screens ? undefined : true}
      className="relative select-none text-brand lg:h-full lg:min-h-[320px]"
    >
      {/* Browser window. Below lg it sits in the flow, so the box grows with
          the screenshot instead of overflowing a fixed height; from lg it is
          laid over the card's right column. */}
      <div dir="ltr" className="glass relative rounded-2xl p-4 lg:absolute lg:inset-x-0 lg:top-0 shadow-[0_30px_60px_-34px_rgba(13,11,26,0.45)]">
        <div aria-hidden="true" className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-current/30" />
          <span className="size-2.5 rounded-full bg-current/20" />
          <span className="size-2.5 rounded-full bg-current/12" />
          <span className="ms-4 flex h-6 flex-1 items-center rounded-full bg-current/8 px-3 text-[11px] font-medium tracking-wide opacity-70">
            {host}
          </span>
        </div>
        {screens ? (
          <div
            className="relative mt-4 aspect-[16/10] overflow-hidden rounded-xl bg-white"
            style={screens.desktopAspect ? { aspectRatio: screens.desktopAspect } : undefined}
          >
            <Image
              src={screens.desktop}
              alt={alt.desktop}
              fill
              sizes="(min-width: 1024px) 560px, 90vw"
              className="object-cover object-top"
            />
          </div>
        ) : (
          <>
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
          </>
        )}
      </div>

      {/* Solid frame and outline so the phone reads clearly against the
          desktop screenshot behind it. Skipped when only a desktop shot exists. */}
      {(!screens || screens.mobile) && (
        <div dir="ltr" className="phone-frame absolute end-[6%] -bottom-6 w-[30%] min-w-[110px] rounded-[26px] p-2.5">
          <span aria-hidden="true" className="mx-auto block h-1.5 w-10 rounded-full bg-current/20" />
          {screens?.mobile ? (
            <div className="relative mt-2.5 aspect-[390/700] overflow-hidden rounded-[18px] bg-white">
              <Image
                src={screens.mobile}
                alt={alt.mobile}
                fill
                sizes="(min-width: 1024px) 180px, 32vw"
                className="object-cover object-top"
              />
            </div>
          ) : (
            <div className="mt-3 space-y-2 px-1.5 pb-3">
              <span className="block aspect-[4/3] rounded-lg bg-current/14" />
              <span className="block h-2.5 w-4/5 rounded-full bg-current/20" />
              <span className="block h-2 w-full rounded-full bg-current/10" />
              <span className="block h-2 w-3/5 rounded-full bg-current/10" />
              <span className="mt-2 block h-6 w-3/5 rounded-full bg-current/25" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Small desktop + phone preview for the all-projects list. Projects without
 * screenshots get the same frames with a soft placeholder inside. Decorative:
 * the project's name sits right next to it, so screen readers skip it rather
 * than read dozens of screenshots.
 */
export function ProjectThumb({ project }: { project: Project }) {
  const screens = project.screens;
  const showPhone = !screens || Boolean(screens.mobile);
  return (
    <div aria-hidden="true" dir="ltr" className={`relative select-none text-brand ${showPhone ? "pe-[14%] pb-3" : ""}`}>
      <div className="glass rounded-xl p-1.5">
        <div className="mb-1.5 flex gap-1 ps-1">
          <span className="size-1.5 rounded-full bg-current/30" />
          <span className="size-1.5 rounded-full bg-current/20" />
          <span className="size-1.5 rounded-full bg-current/12" />
        </div>
        <div
          className="relative aspect-[16/10] overflow-hidden rounded-lg bg-current/8"
          style={screens?.desktopAspect ? { aspectRatio: screens.desktopAspect } : undefined}
        >
          {screens && (
            <Image src={screens.desktop} alt="" fill sizes="240px" className="object-cover object-top" />
          )}
        </div>
      </div>
      {showPhone && (
        <div className="phone-frame absolute end-0 bottom-0 w-[30%] rounded-[12px] p-1">
          <div className="relative aspect-[390/700] overflow-hidden rounded-[9px] bg-current/10">
            {screens?.mobile && (
              <Image src={screens.mobile} alt="" fill sizes="80px" className="object-cover object-top" />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
