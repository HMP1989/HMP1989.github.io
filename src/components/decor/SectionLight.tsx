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

/** A bokeh shape. `size` in px, `x`/`y` its centre, `dx`/`dy` the float distance in px. */
type Dot = {
  x: string;
  y: string;
  size: number;
  color: string;
  opacity: number;
  /**
   * "soft": round and fully faded. "disc": a round bokeh with a brighter rim.
   * A number: a lens-aperture polygon with that many sides, corners rounded.
   */
  shape: "soft" | "disc" | number;
  /** Polygon rotation in degrees. */
  rotate: number;
  duration: number;
  delay: number;
  dx: number;
  dy: number;
  /** Shown on desktop only, so phones get roughly half of the shapes. */
  desktop?: boolean;
};

type Variant = "hero" | "soft" | "dark" | "footer";
type Corner = "start" | "end";

const WHITE = "#ffffff";
const LILAC = "#cfc6f6";
const LAVENDER = "#b9a8f5";
const PALE_VIOLET = "#9d84f7";

/** Small deterministic PRNG, so the server and the browser draw the same scene. */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

type Layer = { count: number; size: [number, number]; opacity: [number, number]; shapes: Dot["shape"][] };

/**
 * Scatter bokeh in layers: big, very faint round blooms; mid-size aperture
 * polygons; and small, clearer ones. Every other shape is desktop-only.
 */
function scatter(seed: number, colors: string[], layers: Layer[]): Dot[] {
  const r = rng(seed);
  const between = ([min, max]: [number, number]) => min + r() * (max - min);
  const dots: Dot[] = [];
  for (const layer of layers) {
    for (let i = 0; i < layer.count; i++) {
      const n = dots.length;
      dots.push({
        // Spread across columns so shapes never bunch up in one spot.
        x: `${(((n * 0.618 + r() * 0.35) % 1) * 100).toFixed(1)}%`,
        y: `${(4 + r() * 92).toFixed(1)}%`,
        size: Math.round(between(layer.size)),
        color: colors[Math.floor(r() * colors.length)],
        opacity: Number(between(layer.opacity).toFixed(2)),
        shape: layer.shapes[Math.floor(r() * layer.shapes.length)],
        rotate: Math.round(r() * 60),
        duration: Math.round(18 + r() * 12),
        delay: -Math.round(r() * 20),
        dx: Math.round((r() * 2 - 1) * 26),
        dy: Math.round((r() * 2 - 1) * 26),
        desktop: n % 2 === 1,
      });
    }
  }
  return dots;
}

/** Circles and rounded polygons mixed at random. */
const MIX: Dot["shape"][] = ["disc", "disc", 5, 6, 6, 7, 8];
/** The background layer also gets fully faded round glows. */
const MIX_BIG: Dot["shape"][] = ["soft", "soft", "disc", 6, 7];

const SOFT_DOTS = scatter(21, [WHITE, LILAC, LAVENDER], [
  { count: 3, size: [240, 380], opacity: [0.18, 0.3], shapes: MIX_BIG },
  { count: 4, size: [100, 180], opacity: [0.16, 0.26], shapes: MIX },
  { count: 3, size: [44, 80], opacity: [0.25, 0.4], shapes: MIX },
]);

const DARK_DOTS = scatter(42, [LILAC, PALE_VIOLET], [
  { count: 4, size: [260, 420], opacity: [0.1, 0.16], shapes: MIX_BIG },
  { count: 6, size: [100, 200], opacity: [0.12, 0.24], shapes: MIX },
  { count: 6, size: [40, 90], opacity: [0.2, 0.35], shapes: MIX },
]);

const FOOTER_DOTS = scatter(77, [WHITE, LILAC, LAVENDER], [
  { count: 2, size: [240, 340], opacity: [0.16, 0.24], shapes: MIX_BIG },
  { count: 4, size: [70, 160], opacity: [0.16, 0.3], shapes: MIX },
]);

/**
 * Scroll parallax per shape (see LightParallax). Large, soft shapes lag
 * behind the page like distant lights; small, crisp ones run slightly ahead,
 * as if nearer. Positive = slower than the page, negative = faster.
 */
const depthOf = (size: number) => Math.round((size / 1300 - 0.1) * 1000) / 1000;

/** Mirror a set of shapes horizontally, so sections using the same set differ. */
const mirror = (dots: Dot[]) => dots.map((d) => ({ ...d, x: `${(100 - parseFloat(d.x)).toFixed(1)}%`, dx: -d.dx }));

/**
 * Mask for a regular polygon with soft, rounded corners: the outline is drawn
 * with a thick round-joined stroke, as an SVG data URI (no ids, no images).
 */
function polygonMask(sides: number, rotate: number) {
  const points = Array.from({ length: sides }, (_, k) => {
    const a = ((rotate + (360 / sides) * k - 90) * Math.PI) / 180;
    return `${(50 + 35 * Math.cos(a)).toFixed(1)},${(50 + 35 * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><polygon points='${points}' fill='#000' stroke='#000' stroke-width='28' stroke-linejoin='round'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/**
 * Real bokeh is a flat shape with a slightly brighter rim and a softly
 * defocused edge; "soft" ones just fade out. The soft edge comes from a tiny
 * blur on the wrapper, since the mask would cut a blur on the shape itself.
 */
function dotStyle(d: Dot): { outer: CSSProperties; inner?: CSSProperties } {
  if (d.shape === "soft") return { outer: { background: `radial-gradient(closest-side, ${d.color}, transparent)` } };
  const fill = `radial-gradient(closest-side, color-mix(in srgb, ${d.color} 40%, transparent) 35%, ${d.color} 100%)`;
  const blur = { filter: `blur(${d.size > 120 ? 3 : 1.5}px)` };
  if (d.shape === "disc") return { outer: blur, inner: { borderRadius: 9999, background: fill } };
  const mask = polygonMask(d.shape, d.rotate);
  return {
    outer: { ...blur, borderRadius: 0 },
    inner: { background: fill, maskImage: mask, maskSize: "100% 100%", WebkitMaskImage: mask, WebkitMaskSize: "100% 100%" },
  };
}

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

function config(variant: Variant, corner: Corner) {
  switch (variant) {
    case "hero":
      return {
        base: "linear-gradient(160deg,#efecfd 0%,#e7e3fb 45%,#ddd6fa 80%,#e7e3fb 100%)",
        glows: [
          // "A lamp behind the curtain", just above centre, behind the headline.
          { x: "50%", y: "44%", w: "min(70vw, 1100px)", h: "min(56vw, 860px)", color: "rgba(255,255,255,0.7)", opacity: 1 },
          { x: "86%", y: "70%", w: "44vw", color: "rgba(185,168,245,0.45)", opacity: 1 },
        ] satisfies Glow[],
        // No bokeh here: the hero has its own logo ring and pointer light.
        dots: [] as Dot[],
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
        dots: FOOTER_DOTS,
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
      data-section-light=""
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

      {dots.map((d, i) => {
        const { outer, inner } = dotStyle(d);
        return (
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
                ...outer,
                animationDuration: `${d.duration}s`,
                animationDelay: `${d.delay}s`,
                "--dx": `${d.dx}px`,
                "--dy": `${d.dy}px`,
                "--depth": depthOf(d.size),
              } as CSSProperties
            }
          >
            {inner && <span className="absolute inset-0" style={inner} />}
          </span>
        );
      })}

      {grain && <span className="grain absolute inset-0" style={{ backgroundImage: GRAIN }} />}
    </div>
  );
}
