"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { DownloadIcon, MailIcon } from "@/components/ui/icons";
import { EASE } from "@/components/motion/tokens";
import { useNavTheme } from "@/hooks/useNavTheme";
import { useScrolled } from "@/hooks/useScrolled";
import type { CvLink } from "@/lib/cv";
import type { Locale } from "@/lib/i18n";
import { LangSwitch } from "./LangSwitch";
import type { NavItem } from "./nav-items";

type NavProps = {
  items: NavItem[];
  otherLocale: Locale;
  cv: CvLink;
  /** Address from `encodeEmail`; decoded only on click. */
  email: string;
  labels: {
    home: string;
    primaryNav: string;
    openMenu: string;
    closeMenu: string;
    langLabel: string;
    langAria: string;
    downloadCv: string;
    emailMe: string;
  };
};

export function Nav({ items, otherLocale, cv, email, labels }: NavProps) {
  useNavTheme();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      // Return focus to the toggle so keyboard users are not left stranded.
      menuButton.current?.focus();
    };
    // Matches the `lg` breakpoint where the desktop links appear.
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const cvLink = cv.available ? (
    <a
      href={cv.href}
      download
      className="inline-flex h-9 items-center gap-2 rounded-full bg-[var(--nav-fg)] px-4 text-[13px] font-medium text-[var(--nav-bg-contrast)] transition-[background-color,color,opacity] duration-600 ease-soft hover:opacity-85"
    >
      <DownloadIcon className="size-4" />
      {labels.downloadCv}
    </a>
  ) : null;

  // Always reachable from the header, wherever the visitor is on the page.
  const emailLink = (
    <button
      type="button"
      onClick={() => {
        window.location.href = `mailto:${[...atob(email)].reverse().join("")}`;
      }}
      className="inline-flex h-9 items-center gap-2 rounded-full bg-[var(--nav-fg)] px-4 text-[13px] font-medium text-[var(--nav-bg-contrast)] transition-[background-color,color,opacity] duration-600 ease-soft hover:opacity-85"
    >
      <MailIcon className="size-4" />
      {labels.emailMe}
    </button>
  );

  return (
    <header
      data-scrolled={scrolled || undefined}
      className="nav-themed nav-shell fixed inset-x-0 top-0 z-50"
    >
      {/* Same arrangement in both languages: logo on the left, actions on the
          right. In RTL the row is reversed so the bar mirrors the English one,
          while the links themselves keep their right-to-left reading order. */}
      <div className="flex h-[72px] items-center justify-between gap-6 px-pad rtl:flex-row-reverse nav-bar">
        <a
          href="#top"
          aria-label={labels.home}
          className="block transition-transform duration-600 ease-soft hover:-translate-y-0.5 hover:scale-[1.04]"
        >
          <Logo className="h-12 w-auto md:h-[52px]" />
        </a>

        <nav aria-label={labels.primaryNav} className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[14px] font-medium lg:gap-9">
            {items.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="link-underline py-1">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex rtl:flex-row-reverse">
          <LangSwitch target={otherLocale} label={labels.langLabel} ariaLabel={labels.langAria} />
          {emailLink}
          {cvLink}
        </div>

        <button
          ref={menuButton}
          type="button"
          className="relative grid size-10 place-items-center rounded-full lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? labels.closeMenu : labels.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" className="relative block h-3 w-5">
            <span
              className={`absolute inset-x-0 top-0 h-px bg-current transition-transform duration-500 ease-soft ${open ? "translate-y-1.5 rotate-45" : ""}`}
            />
            <span
              className={`absolute inset-x-0 bottom-0 h-px bg-current transition-transform duration-500 ease-soft ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mx-pad mb-4 rounded-3xl border border-ink/8 bg-lilac/95 p-6 text-ink backdrop-blur-xl lg:hidden"
          >
            <nav aria-label={labels.primaryNav}>
              <ul className="flex flex-col gap-1 text-lg font-medium">
                {items.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block rounded-xl py-2.5"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-5 flex items-center gap-3 border-t border-ink/10 pt-5">
              <LangSwitch
                target={otherLocale}
                label={labels.langLabel}
                ariaLabel={labels.langAria}
                onNavigate={() => setOpen(false)}
              />
              {emailLink}
              {cvLink}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
