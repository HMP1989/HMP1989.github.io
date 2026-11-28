import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { Locale } from "./i18n";

export type CvLink = { href: string; available: boolean };

/**
 * Resolves the CV link for a locale. If the PDF has not been added to
 * `public/cv/` yet, the link is marked unavailable instead of breaking the build.
 */
export function getCv(locale: Locale): CvLink {
  const file = `resume-${locale}.pdf`;
  const available = fs.existsSync(path.join(process.cwd(), "public", "cv", file));
  return { href: `/cv/${file}`, available };
}
