import type { Project, ProjectKind } from "@/data/resume.types";

export type KindLabels = Record<ProjectKind, string>;
export type ScreenAltLabels = { desktop: string; mobile: string };

/** Alt text for a project's desktop and mobile screenshots. */
export const screenAlts = (project: Project, labels: ScreenAltLabels): ScreenAltLabels => ({
  desktop: labels.desktop.replace("{name}", project.name),
  mobile: labels.mobile.replace("{name}", project.name),
});

/** 0 = built with React (or Next.js), 1 = anything else, 2 = WordPress. */
const stackRank = (project: Project) => {
  const tech = project.tech.map((t) => t.toLowerCase());
  if (tech.some((t) => t.startsWith("react") || t.startsWith("next"))) return 0;
  if (tech.some((t) => t.startsWith("wordpress"))) return 2;
  return 1;
};

/** 0 = client work with a link, 1 = practice project, 2 = no link. */
const linkRank = (project: Project) => (project.practice ? 1 : project.url ? 0 : 2);

/**
 * Order for the all-projects list: client projects with a live link first,
 * then practice projects, then the rest. Within each group React projects
 * lead and WordPress ones come last, then newest first (no year goes last);
 * ties keep their data order.
 */
export const byLinkThenStack = (a: Project, b: Project) =>
  linkRank(a) - linkRank(b) ||
  stackRank(a) - stackRank(b) ||
  (b.year ?? 0) - (a.year ?? 0);

/**
 * Wraps a sort so the given ids come first, in exactly that order; every
 * other project follows, sorted by `rest`.
 */
export const pinnedFirst =
  (ids: readonly string[], rest: (a: Project, b: Project) => number) => (a: Project, b: Project) => {
    const pa = ids.indexOf(a.id), pb = ids.indexOf(b.id);
    if (pa !== -1 || pb !== -1) return (pa === -1 ? Infinity : pa) - (pb === -1 ? Infinity : pb);
    return rest(a, b);
  };

/** "Website & panel · Freelance · Iran", skipping any missing parts. Years are not shown. */
export function projectMeta(project: Project, kinds: KindLabels) {
  return [kinds[project.kind], project.via, project.country].filter(Boolean).join(" · ");
}
