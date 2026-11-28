import type { UiText } from "@/data/ui.types";

export type NavItem = { id: string; label: string };

/** In-page sections linked from the nav, in order. */
export const getNavItems = (ui: UiText): NavItem[] => [
  { id: "about", label: ui.nav.about },
  { id: "skills", label: ui.nav.skills },
  { id: "experience", label: ui.nav.experience },
  { id: "projects", label: ui.nav.projects },
  { id: "contact", label: ui.nav.contact },
];
