import type { Project, ProjectKind } from "@/data/resume.types";
import { localizeDigits } from "@/lib/digits";
import type { Locale } from "@/lib/i18n";

export type KindLabels = Record<ProjectKind, string>;

/**
 * Years are stored in Gregorian. Persian pages show the Solar Hijri year that
 * covers most of it (from Farvardin 1, around March 21): 2025 → 1404.
 */
export const displayYear = (year: number, locale: Locale) =>
  locale === "fa" ? localizeDigits(year - 621, "fa") : String(year);

/** Newest first; projects without a year go last. Keeps the order of equal years. */
export const byYearDesc = (a: Project, b: Project) => (b.year ?? 0) - (a.year ?? 0);

/** "Website & panel · Freelance · Iran · 2025", skipping any missing parts. */
export function projectMeta(project: Project, kinds: KindLabels, locale: Locale) {
  return [
    kinds[project.kind],
    project.via,
    project.country,
    project.year && displayYear(project.year, locale),
  ]
    .filter(Boolean)
    .join(" · ");
}
