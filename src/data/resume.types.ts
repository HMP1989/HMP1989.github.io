/** Shared shape for every localized resume file. */

export type Link = {
  label: string;
  href: string;
};

/**
 * Email pieces. Never pass this to a client component: run it through
 * `encodeEmail` (src/lib/email.ts) so only an encoded string reaches the HTML.
 */
export type ObfuscatedEmail = {
  user: string;
  domain: string;
  tld: string;
};

export type SkillGroup = {
  id: string;
  title: string;
  items: string[];
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  location: string;
  /** Display string, already localized (Gregorian for EN, Solar Hijri for FA). */
  period: string;
  highlights: string[];
  /** Hidden entries are kept in the data but not rendered. */
  visible: boolean;
};

export type Education = {
  degree: string;
  school: string;
  period: string;
};

/** A screenshot shown on a featured project card (files live in /public/projects). */
/** Homepage screenshots in /public/projects, shown inside the card's browser and phone frames. */
export type ProjectScreens = {
  /** 1440×900 viewport. */
  desktop: string;
  /** Width/height of the desktop image when it is not 16:10, e.g. "2804/1506". The frame follows it so nothing is cropped. */
  desktopAspect?: string;
  /** 390×844 viewport at 2x (780×1688). Without it only the browser frame is shown. */
  mobile?: string;
};

/** What was built: a public website, a user panel, both, or a WordPress theme. */
export type ProjectKind = "website" | "panel" | "website-panel" | "theme" | "app";

export type Project = {
  id: string;
  name: string;
  kind: ProjectKind;
  /** "Freelance", or the company it was built at. */
  via?: string;
  /** Client's country. */
  country?: string;
  year?: number;
  tech: string[];
  description: string;
  /** Omit when the site is offline or unreachable; the project then shows only in the full list. */
  url?: string;
  /** Shown as a stacked card in the Projects section (max. 6, needs a working url). */
  featured?: boolean;
  /** A personal practice project: listed after the client work that has a link. */
  practice?: boolean;
  /** Screenshots for the featured card. Without them the frames show an empty glass mockup. */
  screens?: ProjectScreens;
};

export type Resume = {
  name: string;
  title: string;
  location: string;
  /** Short paragraph under the hero headline. */
  intro: string;
  summary: string;
  email: ObfuscatedEmail;
  socials: {
    github: Link;
    /** `null` until a profile URL is provided. */
    linkedin: Link | null;
  };
  skills: SkillGroup[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
  builtWith: {
    text: string;
    stack: string[];
  };
};
