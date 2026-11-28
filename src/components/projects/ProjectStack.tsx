"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import type { Project } from "@/data/resume.types";
import { localizeDigits } from "@/lib/digits";
import type { Locale } from "@/lib/i18n";
import { ProjectVisual } from "./ProjectVisual";

/** Card colors from the site palette: four lilac tints, then two violets. */
const THEMES = [
  { bg: "#f7f5fe", dark: false },
  { bg: "#ece7fd", dark: false },
  { bg: "#e0d8fb", dark: false },
  { bg: "#d4c9fa", dark: false },
  { bg: "#5b3bd1", dark: true },
  { bg: "#3a1f8c", dark: true },
] as const;

/** Must match the media query that enables sticky stacking in globals.css. */
const STACK_QUERY = "(min-width: 768px) and (min-height: 680px)";

type Labels = { visit: string; newTab: string };
type ProjectStackProps = { projects: Project[]; locale: Locale; labels: Labels };

function useMatches(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}

/**
 * Featured projects as folder-like cards that stick under the nav and slide
 * over one another while scrolling. Each card's tab stays visible beside the
 * others. Below md, or on short screens, they are a plain vertical list.
 */
export function ProjectStack({ projects, locale, labels }: ProjectStackProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const stacked = useMatches(STACK_QUERY);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });
  const total = projects.length;

  return (
    <ol ref={listRef} className="project-stack" style={{ "--count": total } as CSSProperties}>
      {projects.map((project, i) => (
        <StackCard
          key={project.id}
          project={project}
          index={i}
          total={total}
          locale={locale}
          labels={labels}
          progress={scrollYProgress}
          animate={stacked && !reduce}
        />
      ))}
    </ol>
  );
}

type StackCardProps = {
  project: Project;
  index: number;
  total: number;
  locale: Locale;
  labels: Labels;
  progress: MotionValue<number>;
  animate: boolean;
};

function StackCard({ project, index, total, locale, labels, progress, animate }: StackCardProps) {
  const theme = THEMES[index % THEMES.length];
  // Cards further back shrink very slightly as later ones slide over them.
  const target = 1 - (total - 1 - index) * 0.012;
  const scale = useTransform(progress, [index / total, 1], [1, target]);
  const number = localizeDigits(String(index + 1).padStart(2, "0"), locale);

  return (
    <li className="project-stack-item" style={{ "--i": index } as CSSProperties}>
      <span
        aria-hidden="true"
        className={`project-stack-tab ${theme.dark ? "text-white" : "text-ink"}`}
        style={{ backgroundColor: theme.bg }}
      >
        <span className="opacity-55">{number}</span>
        {/* Between md and lg six tabs are too narrow for names: number only. */}
        <span className="truncate md:max-lg:hidden">{project.name}</span>
      </span>

      <motion.article
        data-theme={theme.dark ? "dark" : undefined}
        className={`project-stack-card ${theme.dark ? "text-white" : "text-ink"}`}
        style={{ backgroundColor: theme.bg, scale: animate ? scale : 1 }}
      >
        <div className="flex flex-col justify-center">
          <p className="type-eyebrow">
            {number} · {project.country}
          </p>
          <h3 className="mt-4 text-[clamp(28px,3vw,46px)] leading-[1.15] font-bold">{project.name}</h3>
          <p className="type-body mt-4 max-w-[44ch]">{project.description}</p>

          {project.tech.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((tag) => (
                <li key={tag}>
                  <Chip className="text-[12px]">{tag}</Chip>
                </li>
              ))}
            </ul>
          )}

          {project.url && (
            <div className="mt-8">
              <ButtonLink
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                variant={theme.dark ? "ghost" : "solid"}
                icon={<ArrowUpRightIcon className="size-4" />}
              >
                {labels.visit}
                <span className="sr-only">
                  {" "}
                  {project.name} {labels.newTab}
                </span>
              </ButtonLink>
            </div>
          )}
        </div>

        <div className="hidden lg:block">
          <ProjectVisual project={project} dark={theme.dark} />
        </div>
      </motion.article>
    </li>
  );
}
