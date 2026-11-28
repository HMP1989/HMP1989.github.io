import type { Project } from "@/data/resume.types";
import { Chip } from "./Chip";
import { ArrowUpRightIcon } from "./icons";

type ProjectCardProps = { project: Project; visitLabel: string; newTabLabel: string };

/** Simple glass card; lifts 4px and firms its border on hover. */
export function ProjectCard({ project, visitLabel, newTabLabel }: ProjectCardProps) {
  return (
    <article className="glass flex h-full flex-col rounded-3xl p-6 transition-[transform,border-color] duration-500 ease-soft hover:-translate-y-1 hover:border-brand/30 focus-within:-translate-y-1 focus-within:border-brand/30 md:p-7">
      <p className="type-eyebrow">{project.country}</p>
      <h3 className="mt-3 text-[20px] leading-snug font-semibold">{project.name}</h3>
      <p className="type-body mt-3 flex-1">{project.description}</p>

      {project.tech.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((tag) => (
            <li key={tag}>
              <Chip className="text-[12px]">{tag}</Chip>
            </li>
          ))}
        </ul>
      )}

      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-6 inline-flex items-center gap-2 self-start text-[14px] font-medium text-brand"
      >
        <span className="link-underline">{visitLabel}</span>
        <span className="sr-only">
          {project.name} {newTabLabel}
        </span>
        <ArrowUpRightIcon className="size-4 transition-transform duration-500 ease-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
      </a>
    </article>
  );
}
