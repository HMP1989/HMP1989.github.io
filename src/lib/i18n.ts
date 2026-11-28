export const locales = ["en", "fa"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const dirOf = (locale: Locale) => (locale === "fa" ? "rtl" : "ltr");

export const otherLocale = (locale: Locale): Locale =>
  locale === "fa" ? "en" : "fa";

/** Locale code used for Open Graph (`og:locale`). */
export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  fa: "fa_IR",
};
