import type { Project, ProjectKind } from "@/data/resume.types";

export type KindLabels = Record<ProjectKind, string>;

/** 0 = built with React (or Next.js), 1 = anything else, 2 = WordPress. */
const stackRank = (project: Project) => {
  const tech = project.tech.map((t) => t.toLowerCase());
  if (tech.some((t) => t.startsWith("react") || t.startsWith("next"))) return 0;
  if (tech.some((t) => t.startsWith("wordpress"))) return 2;
  return 1;
};

/**
 * Order for the all-projects list: projects with a live link first, the rest
 * after. Within each group React projects lead and WordPress ones come last,
 * then newest first (no year goes last); ties keep their data order.
 */
export const byLinkThenStack = (a: Project, b: Project) =>
  Number(Boolean(b.url)) - Number(Boolean(a.url)) ||
  stackRank(a) - stackRank(b) ||
  (b.year ?? 0) - (a.year ?? 0);

/** "Website & panel · Freelance · Iran", skipping any missing parts. Years are not shown. */
export function projectMeta(project: Project, kinds: KindLabels) {
  return [kinds[project.kind], project.via, project.country].filter(Boolean).join(" · ");
}
