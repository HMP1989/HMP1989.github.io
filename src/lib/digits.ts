import type { Locale } from "./i18n";

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

/** Converts Latin digits to Persian digits when the locale is `fa`. */
export function localizeDigits(value: string | number, locale: Locale): string {
  const text = String(value);
  if (locale !== "fa") return text;
  return text.replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

/** Two-digit section index, e.g. 1 → "01" / "۰۱". */
export const sectionIndex = (n: number, locale: Locale) =>
  localizeDigits(String(n).padStart(2, "0"), locale);
