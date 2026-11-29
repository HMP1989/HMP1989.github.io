import { ImageResponse } from "next/og";
import { LOGO_PATH, LOGO_RING_PATH, LOGO_RING_WIDTH, LOGO_VIEWBOX } from "@/components/ui/logo-path";
import { resumeEn } from "@/data/resume.en";
import { locales } from "@/lib/i18n";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${resumeEn.name} — ${resumeEn.title}`;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/**
 * Shared Open Graph card. Uses the Latin name for both locales because the
 * built-in OG renderer ships without Persian glyphs.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(160deg, #efecfd 0%, #e7e3fb 50%, #d9d0fa 100%)",
          color: "#0d0b1a",
        }}
      >
        <svg width="140" height="140" viewBox={LOGO_VIEWBOX}>
          <path fill="#4829AA" fillRule="evenodd" d={LOGO_PATH} />
          <path
            fill="none"
            stroke="#4829AA"
            strokeWidth={LOGO_RING_WIDTH}
            strokeLinecap="round"
            d={LOGO_RING_PATH}
          />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>
            {resumeEn.name}
          </div>
          <div style={{ fontSize: 56, fontWeight: 700, color: "#4829aa", letterSpacing: -1.5 }}>
            {resumeEn.title}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
