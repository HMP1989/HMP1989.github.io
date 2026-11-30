"use client";

import type { MouseEvent } from "react";
import type { Locale } from "@/lib/i18n";

type LangSwitchProps = {
  target: Locale;
  label: string;
  ariaLabel: string;
  className?: string;
  onNavigate?: () => void;
};

/** Id of the section currently in the middle of the viewport. */
function currentSectionId(): string | null {
  const probe = window.innerHeight * 0.4;
  const sections = document.querySelectorAll<HTMLElement>("main section[id], footer[id]");
  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    if (rect.top <= probe && rect.bottom > probe) return section.id;
  }
  return null;
}

/** Switches language and keeps the visitor on the same section. */
export function LangSwitch({ target, label, ariaLabel, className, onNavigate }: LangSwitchProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const id = currentSectionId();
    if (id && id !== "top") event.currentTarget.href = `/${target}/#${id}`;
    onNavigate?.();
  };

  return (
    <a
      href={`/${target}/`}
      hrefLang={target}
      lang={target}
      // The accessible name starts with the visible label (WCAG 2.5.3).
      aria-label={`${label} — ${ariaLabel}`}
      onClick={handleClick}
      className={`lang-switch inline-grid size-9 place-items-center rounded-full border border-current/20 p-0 text-[13px] leading-none font-medium transition-colors duration-500 ease-soft hover:border-current/50 ${className ?? ""}`}
    >
      {label}
    </a>
  );
}
