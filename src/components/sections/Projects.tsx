import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Resume } from "@/data/resume.types";
import type { UiText } from "@/data/ui.types";
import { sectionIndex } from "@/lib/digits";
import type { Locale } from "@/lib/i18n";

type ProjectsProps = { resume: Resume; ui: UiText; locale: Locale };

export function Projects({ resume, ui, locale }: ProjectsProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative flex min-h-svh items-center py-28 md:py-36"
    >
      <Container>
        <SectionHeader id="projects" index={sectionIndex(4, locale)} title={ui.sections.projects} />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {resume.projects.map((project, i) => (
            <Reveal as="li" key={project.id} index={i % 3} className="h-full">
              <ProjectCard project={project} visitLabel={ui.actions.visit} newTabLabel={ui.a11y.opensInNewTab} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
