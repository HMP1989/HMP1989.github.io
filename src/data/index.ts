import type { Locale } from "@/lib/i18n";
import type { Resume } from "./resume.types";
import type { UiText } from "./ui.types";
import { resumeEn } from "./resume.en";
import { resumeFa } from "./resume.fa";
import { uiEn } from "./ui.en";
import { uiFa } from "./ui.fa";

export type Content = { resume: Resume; ui: UiText };

const content: Record<Locale, Content> = {
  en: { resume: resumeEn, ui: uiEn },
  fa: { resume: resumeFa, ui: uiFa },
};

export const getContent = (locale: Locale): Content => content[locale];
