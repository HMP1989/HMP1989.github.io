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

export type Project = {
  id: string;
  name: string;
  country: string;
  tech: string[];
  description: string;
  url: string;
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
