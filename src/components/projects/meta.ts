import type { Project, ProjectKind } from "@/data/resume.types";

export type KindLabels = Record<ProjectKind, string>;

/**
 * Order for the all-projects list: projects with a live link first, the rest
 * after. Within each group, newest first (projects without a year go last);
 * equal entries keep their data order.
 */
export const byLinkThenYear = (a: Project, b: Project) =>
  Number(Boolean(b.url)) - Number(Boolean(a.url)) || (b.year ?? 0) - (a.year ?? 0);

/** "Website & panel · Freelance · Iran", skipping any missing parts. Years are not shown. */
export function projectMeta(project: Project, kinds: KindLabels) {
  return [kinds[project.kind], project.via, project.country].filter(Boolean).join(" · ");
}
