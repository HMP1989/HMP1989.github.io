"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import type { Project } from "@/data/resume.types";
import { projectMeta, screenAlts, type KindLabels, type ScreenAltLabels } from "./meta";
import { ProjectVisual } from "./ProjectVisual";

/** Card backgrounds: one soft lilac scale, each step a little deeper. */
const BACKGROUNDS = ["#f8f6fe", "#f0ecfd", "#e8e2fc", "#e0d8fb", "#d8cefa", "#d0c4f8"] as const;

/** Must match the media query that enables sticky stacking in globals.css. */
const STACK_QUERY = "(min-width: 1024px) and (min-height: 680px)";

type Labels = { visit: string; newTab: string; kinds: KindLabels; screenAlt: ScreenAltLabels };
type ProjectStackProps = { projects: Project[]; labels: Labels };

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
 * others. Below lg, or on short screens, they are a plain vertical list.
 */
export function ProjectStack({ projects, labels }: ProjectStackProps) {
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
          meta={projectMeta(project, labels.kinds)}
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
  /** Kind, via and country on one line. */
  meta: string;
  labels: Labels;
  progress: MotionValue<number>;
  animate: boolean;
};

function StackCard({ project, index, total, meta, labels, progress, animate }: StackCardProps) {
  const bg = BACKGROUNDS[index % BACKGROUNDS.length];
  // Cards further back shrink very slightly as later ones slide over them.
  const target = 1 - (total - 1 - index) * 0.012;
  const scale = useTransform(progress, [index / total, 1], [1, target]);

  return (
    <li className="project-stack-item" style={{ "--i": index } as CSSProperties}>
      {/* The tab and card share one outline: the tab overlaps the card's top
          border by its own width and hides it, so they read as one shape. */}
      <span aria-hidden="true" className="project-stack-tab" style={{ backgroundColor: bg }}>
        <span className="project-stack-tab-label capitalize">{project.name}</span>
      </span>

      <motion.article
        className="project-stack-card"
        style={{ backgroundColor: bg, scale: animate ? scale : 1 }}
      >
        <div className="flex flex-col justify-center">
          <p className="type-eyebrow">{meta}</p>
          <h3 className="mt-4 text-[clamp(28px,3vw,46px)] leading-[1.15] font-bold capitalize">{project.name}</h3>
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
                variant="solid"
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

        {/* On small screens the frames only show when there are screenshots. */}
        <div className={project.screens ? "mt-2 pb-6 lg:mt-0 lg:pb-0" : "hidden lg:block"}>
          <ProjectVisual project={project} alt={screenAlts(project, labels.screenAlt)} />
        </div>
      </motion.article>
    </li>
  );
}
