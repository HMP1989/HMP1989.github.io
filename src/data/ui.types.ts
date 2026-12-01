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
    downloadCv: string;
    contactMe: string;
    visit: string;
  };
  hero: {
    scroll: string;
    /** Small badge under the intro paragraph. */
    available: string;
  };
  sections: {
    about: string;
    education: string;
    skills: string;
    experience: string;
    projects: string;
  };
  contact: {
    /** Line under the contact form title about the kinds of work wanted. */
    availability: string;
    elsewhere: string;
    form: {
      title: string;
      intro: string;
      optional: string;
      name: { label: string; placeholder: string };
      email: { label: string; placeholder: string };
      phone: { label: string; placeholder: string };
      company: { label: string; placeholder: string };
      subject: { label: string; placeholder: string };
      message: { label: string; placeholder: string };
      errors: {
        nameRequired: string;
        emailRequired: string;
        emailInvalid: string;
        phoneInvalid: string;
        messageShort: string;
      };
      submit: string;
      sending: string;
      successTitle: string;
      successText: string;
      sendAnother: string;
      errorText: string;
      retry: string;
    };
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
    /** Labels for each ProjectKind. */
    kinds: Record<ProjectKind, string>;
    /** Alt text for project screenshots; `{name}` is replaced by the project name. */
    screenAlt: { desktop: string; mobile: string };
  };
  notFound: {
    title: string;
    home: string;
  };
};
