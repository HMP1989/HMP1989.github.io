import type { ProjectKind } from "./resume.types";

/** Interface copy shared by both locales. */
export type UiText = {
  meta: {
    title: string;
    description: string;
  };
  a11y: {
    skipToContent: string;
    homeLink: string;
    primaryNav: string;
    openMenu: string;
    closeMenu: string;
    loading: string;
    opensInNewTab: string;
  };
  nav: {
    about: string;
    skills: string;
    experience: string;
    projects: string;
    contact: string;
  };
  langSwitch: {
    /** Short label shown on the button (the *other* language). */
    label: string;
    /** Accessible name. */
    ariaLabel: string;
  };
  actions: {
    getInTouch: string;
    downloadCv: string;
    emailMe: string;
    visit: string;
  };
  hero: {
    scroll: string;
  };
  sections: {
    about: string;
    education: string;
    skills: string;
    experience: string;
    projects: string;
  };
  contact: {
    title: string;
    text: string;
    elsewhere: string;
  };
  builtWith: {
    title: string;
    stackLabel: string;
  };
  badge: string;
  footer: {
    rights: string;
  };
  projects: {
    /** Button under the stacked cards. */
    viewAll: string;
    /** Modal title. */
    allTitle: string;
    close: string;
    /** Shown in place of the link when a project has no working url. */
    noLink: string;
    /** Labels for each ProjectKind. */
    kinds: Record<ProjectKind, string>;
  };
  notFound: {
    title: string;
    home: string;
  };
};
