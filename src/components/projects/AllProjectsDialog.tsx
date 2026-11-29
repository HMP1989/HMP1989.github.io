"use client";

import { useEffect, useRef } from "react";
import { setPageScrollLocked } from "@/components/motion/SmoothScroll";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { ArrowUpRightIcon, CloseIcon, GridIcon } from "@/components/ui/icons";
import type { Project } from "@/data/resume.types";
import { localizeDigits } from "@/lib/digits";
import type { Locale } from "@/lib/i18n";
import { projectMeta, type KindLabels } from "./meta";
import { ProjectThumb } from "./ProjectVisual";

type Labels = {
  viewAll: string;
  title: string;
  close: string;
  noLink: string;
  visit: string;
  newTab: string;
  kinds: KindLabels;
};

type AllProjectsDialogProps = { projects: Project[]; locale: Locale; labels: Labels };

/**
 * "View all projects" button and the modal it opens: a compact, scrollable
 * list of every project. Built on the native <dialog>, which provides the
 * focus trap, Esc to close and returning focus to the button.
 */
export function AllProjectsDialog({ projects, locale, labels }: AllProjectsDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  // True only when the pointer went down on the backdrop itself, so a text
  // selection that ends outside the panel does not close the modal.
  const pressedBackdrop = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setPageScrollLocked(false);
      // Safari does not focus a button on click, so the browser would not
      // know where to return focus; send it back to the trigger explicitly.
      triggerRef.current?.focus();
    };
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("close", onClose);
      setPageScrollLocked(false);
    };
  }, []);

  const open = () => {
    dialogRef.current?.showModal();
    setPageScrollLocked(true);
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <Button ref={triggerRef} variant="ghost" icon={<GridIcon className="size-4" />} aria-haspopup="dialog" onClick={open}>
        {labels.viewAll}
      </Button>

      <dialog
        ref={dialogRef}
        aria-labelledby="all-projects-title"
        className="all-projects"
        // Clicks on the backdrop land on the <dialog> itself.
        onPointerDown={(event) => {
          pressedBackdrop.current = event.target === event.currentTarget;
        }}
        onClick={(event) => {
          if (pressedBackdrop.current && event.target === event.currentTarget) close();
          pressedBackdrop.current = false;
        }}
      >
        <header className="flex items-center justify-between gap-4 border-b border-ink/8 px-6 py-5 md:px-8">
          <h2 id="all-projects-title" className="flex items-baseline gap-3 text-[clamp(20px,2vw,26px)] font-bold">
            {labels.title}
            <span className="text-[14px] font-medium text-brand">
              {localizeDigits(projects.length, locale)}
            </span>
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label={labels.close}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-ink/12 transition-colors duration-500 ease-soft hover:border-ink/35"
          >
            <CloseIcon className="size-4" />
          </button>
        </header>

        <ul data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3 md:px-4">
          {projects.map((project, i) => (
            <li
              key={project.id}
              className="grid grid-cols-[auto_1fr_auto] items-start gap-x-4 rounded-2xl px-3 py-4 transition-colors duration-500 ease-soft hover:bg-white/55 md:grid-cols-[auto_240px_1fr_auto] md:gap-x-6 md:px-4"
            >
              <span aria-hidden="true" className="w-7 pt-0.5 text-[13px] font-medium text-brand/60 tabular-nums">
                {localizeDigits(String(i + 1).padStart(2, "0"), locale)}
              </span>

              {/* Below the text on phones, beside it from md up. */}
              <div className="col-start-2 col-end-4 row-start-2 mt-4 max-w-[300px] md:col-start-2 md:col-end-3 md:row-start-1 md:mt-0 md:max-w-none">
                <ProjectThumb project={project} />
              </div>

              <div className="col-start-2 row-start-1 min-w-0 md:col-start-3">
                <p className="text-[16px] font-semibold leading-snug capitalize">{project.name}</p>
                <p className="mt-1 text-[12px] font-medium text-brand/80">
                  {projectMeta(project, labels.kinds, locale)}
                </p>
                <p className="mt-2 max-w-[60ch] text-[13px] leading-relaxed text-muted">{project.description}</p>
                {project.tech.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {project.tech.map((tag) => (
                      <li key={tag}>
                        <Chip className="px-3 py-1 text-[12px]">{tag}</Chip>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group col-start-3 row-start-1 inline-flex items-center gap-2 rounded-full md:col-start-4 border border-ink/12 py-2 ps-4 pe-3 text-[13px] font-medium text-brand transition-colors duration-500 ease-soft hover:border-brand/40"
                >
                  <span className="hidden sm:inline">{labels.visit}</span>
                  <span className="sr-only">
                    {" "}
                    {project.name} {labels.newTab}
                  </span>
                  <ArrowUpRightIcon className="size-4 transition-transform duration-500 ease-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                </a>
              ) : (
                <span className="col-start-3 row-start-1 text-[12px] text-muted/80 md:col-start-4">{labels.noLink}</span>
              )}
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
