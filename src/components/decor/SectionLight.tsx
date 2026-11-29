import type { CSSProperties } from "react";

/**
 * Background light for a section: a base gradient, large soft glows and
 * slowly floating bokeh dots, all drawn with radial gradients (no images,
 * no filter blur). Purely decorative and always behind the content.
 *
 * Positions use inline-start, so every layout mirrors itself in RTL.
 */

/** A large, static pool of light. `x`/`y` are its centre. */
type Glow = { x: string; y: string; w: string; h?: string; color: string; opacity: number };

/** A bokeh dot. `size` in px, `x`/`y` its centre, `dx`/`dy` the float distance in px. */
type Dot = {
  x: string;
  y: string;
  size: number;
  color: string;
  opacity: number;
  /** Smaller dots get a crisper edge; large ones fade out completely. */
  crisp?: boolean;
  duration: number;
  delay: number;
  dx: number;
  dy: number;
  /** Shown on desktop only, so phones get roughly half of the dots. */
  desktop?: boolean;
};

type Variant = "hero" | "soft" | "dark" | "footer";
type Corner = "start" | "end";

const WHITE = "#ffffff";
const LILAC = "#cfc6f6";
const LAVENDER = "#b9a8f5";
const VIOLET = "#8f74e8";
const PALE_VIOLET = "#9d84f7";

const HERO_DOTS: Dot[] = [
  { x: "12%", y: "22%", size: 260, color: LAVENDER, opacity: 0.18, duration: 28, delay: -4, dx: 24, dy: -18 },
  { x: "36%", y: "14%", size: 64, color: WHITE, opacity: 0.5, crisp: true, duration: 20, delay: -9, dx: -16, dy: 20 },
  { x: "58%", y: "30%", size: 120, color: LILAC, opacity: 0.32, duration: 24, delay: -2, dx: 20, dy: 16, desktop: true },
  { x: "82%", y: "16%", size: 280, color: VIOLET, opacity: 0.15, duration: 30, delay: -14, dx: -22, dy: 20 },
  { x: "90%", y: "58%", size: 48, color: WHITE, opacity: 0.45, crisp: true, duration: 19, delay: -6, dx: 14, dy: -22, desktop: true },
  { x: "70%", y: "76%", size: 180, color: LAVENDER, opacity: 0.22, duration: 26, delay: -11, dx: -20, dy: -14 },
  { x: "46%", y: "86%", size: 72, color: LILAC, opacity: 0.4, crisp: true, duration: 22, delay: -16, dx: 18, dy: -18, desktop: true },
  { x: "22%", y: "70%", size: 140, color: VIOLET, opacity: 0.18, duration: 27, delay: -8, dx: 22, dy: 14, desktop: true },
  { x: "6%", y: "52%", size: 40, color: WHITE, opacity: 0.5, crisp: true, duration: 18, delay: -3, dx: 12, dy: 20 },
  { x: "64%", y: "8%", size: 40, color: LILAC, opacity: 0.45, crisp: true, duration: 21, delay: -12, dx: -14, dy: 16, desktop: true },
];

const SOFT_DOTS: Dot[] = [
  { x: "8%", y: "18%", size: 90, color: WHITE, opacity: 0.4, duration: 24, delay: -5, dx: 18, dy: 16 },
  { x: "88%", y: "34%", size: 56, color: LAVENDER, opacity: 0.25, crisp: true, duration: 21, delay: -10, dx: -14, dy: 18, desktop: true },
  { x: "72%", y: "82%", size: 120, color: WHITE, opacity: 0.35, duration: 28, delay: -2, dx: -20, dy: -16 },
  { x: "26%", y: "74%", size: 44, color: LILAC, opacity: 0.35, crisp: true, duration: 19, delay: -13, dx: 16, dy: -14, desktop: true },
];

const DARK_DOTS: Dot[] = [
  { x: "10%", y: "16%", size: 180, color: PALE_VIOLET, opacity: 0.14, duration: 28, delay: -6, dx: 22, dy: 18 },
  { x: "30%", y: "8%", size: 44, color: LILAC, opacity: 0.3, crisp: true, duration: 20, delay: -2, dx: -14, dy: 18, desktop: true },
  { x: "52%", y: "40%", size: 90, color: LILAC, opacity: 0.12, duration: 24, delay: -12, dx: 18, dy: -16 },
  { x: "76%", y: "24%", size: 60, color: LILAC, opacity: 0.28, crisp: true, duration: 22, delay: -9, dx: -16, dy: -20, desktop: true },
  { x: "92%", y: "62%", size: 220, color: PALE_VIOLET, opacity: 0.12, duration: 30, delay: -15, dx: -22, dy: 14 },
  { x: "64%", y: "88%", size: 48, color: LILAC, opacity: 0.35, crisp: true, duration: 19, delay: -4, dx: 14, dy: -18 },
  { x: "38%", y: "78%", size: 130, color: PALE_VIOLET, opacity: 0.16, duration: 26, delay: -18, dx: 20, dy: -14, desktop: true },
  { x: "6%", y: "70%", size: 70, color: LILAC, opacity: 0.22, crisp: true, duration: 23, delay: -7, dx: 16, dy: 16, desktop: true },
  { x: "84%", y: "8%", size: 40, color: LILAC, opacity: 0.3, crisp: true, duration: 18, delay: -11, dx: -12, dy: 20 },
];

/** Mirror a set of dots horizontally, so sections using the same set differ. */
const mirror = (dots: Dot[]) => dots.map((d) => ({ ...d, x: `${100 - parseFloat(d.x)}%`, dx: -d.dx }));

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

function config(variant: Variant, corner: Corner) {
  switch (variant) {
    case "hero":
      return {
        base: "linear-gradient(160deg,#efecfd 0%,#e7e3fb 45%,#ddd6fa 80%,#e7e3fb 100%)",
        glows: [
          // "A lamp behind the curtain", slightly above centre and behind the headline.
          { x: "34%", y: "40%", w: "min(70vw, 1100px)", h: "min(56vw, 860px)", color: "rgba(255,255,255,0.7)", opacity: 1 },
          { x: "86%", y: "70%", w: "44vw", color: "rgba(185,168,245,0.45)", opacity: 1 },
        ] satisfies Glow[],
        dots: HERO_DOTS,
        grain: true,
      };
    case "dark":
      return {
        base: "linear-gradient(170deg,#3a1f8c 0%,#2a1370 100%)",
        glows: [
          { x: "88%", y: "0%", w: "min(70vw, 900px)", color: "rgba(123,92,240,0.55)", opacity: 1 },
          { x: "6%", y: "100%", w: "min(60vw, 760px)", color: "rgba(176,124,242,0.28)", opacity: 1 },
        ] satisfies Glow[],
        dots: DARK_DOTS,
        grain: true,
      };
    case "footer":
      return {
        base: "linear-gradient(180deg,#e4e0fa 0%,#e7e3fb 100%)",
        glows: [
          { x: "22%", y: "18%", w: "min(56vw, 820px)", h: "min(36vw, 520px)", color: "rgba(255,255,255,0.55)", opacity: 1 },
          { x: "96%", y: "92%", w: "40vw", color: "rgba(171,149,242,0.22)", opacity: 1 },
        ] satisfies Glow[],
        dots: [] as Dot[],
        grain: false,
      };
    case "soft": {
      const near = corner === "start" ? "4%" : "96%";
      const far = corner === "start" ? "96%" : "4%";
      return {
        base: "linear-gradient(180deg,#e4e0fa 0%,#ece9fc 100%)",
        glows: [
          { x: near, y: "6%", w: "min(64vw, 900px)", color: "rgba(255,255,255,0.6)", opacity: 1 },
          { x: far, y: "96%", w: "min(48vw, 680px)", color: "rgba(185,168,245,0.28)", opacity: 1 },
        ] satisfies Glow[],
        dots: corner === "start" ? SOFT_DOTS : mirror(SOFT_DOTS),
        grain: false,
      };
    }
  }
}

type SectionLightProps = {
  variant: Variant;
  /** For "soft": which top corner the main light shines from. */
  corner?: Corner;
  /** Reverse the base gradient (keeps neighbouring sections seamless). */
  flip?: boolean;
};

export function SectionLight({ variant, corner = "start", flip = false }: SectionLightProps) {
  const { base, glows, dots, grain } = config(variant, corner);
  const background = flip ? base.replace(/(\d+)deg/, (_, deg) => `${(Number(deg) + 180) % 360}deg`) : base;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      style={{ background }}
    >
      {glows.map((g, i) => {
        const h = g.h ?? g.w;
        return (
          <span
            key={`g${i}`}
            className="absolute"
            style={{
              insetInlineStart: g.x,
              top: g.y,
              width: g.w,
              height: h,
              marginInlineStart: `calc(${g.w} / -2)`,
              marginTop: `calc(${h} / -2)`,
              opacity: g.opacity,
              background: `radial-gradient(closest-side, ${g.color}, transparent)`,
            }}
          />
        );
      })}

      {dots.map((d, i) => (
        <span
          key={`d${i}`}
          className={`bokeh ${d.desktop ? "max-md:hidden" : ""}`}
          style={
            {
              insetInlineStart: d.x,
              top: d.y,
              width: d.size,
              height: d.size,
              marginInlineStart: -d.size / 2,
              marginTop: -d.size / 2,
              opacity: d.opacity,
              background: d.crisp
                ? `radial-gradient(closest-side, ${d.color} 55%, transparent)`
                : `radial-gradient(closest-side, ${d.color}, transparent)`,
              animationDuration: `${d.duration}s`,
              animationDelay: `${d.delay}s`,
              "--dx": `${d.dx}px`,
              "--dy": `${d.dy}px`,
            } as CSSProperties
          }
        />
      ))}

      {grain && <span className="grain absolute inset-0" style={{ backgroundImage: GRAIN }} />}
    </div>
  );
}
