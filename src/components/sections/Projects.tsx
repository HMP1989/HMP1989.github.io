import { GlassTree } from "@/components/decor/GlassDecor";
import { SectionLight } from "@/components/decor/SectionLight";
import { AllProjectsDialog } from "@/components/projects/AllProjectsDialog";
import { ProjectStack } from "@/components/projects/ProjectStack";
import { byLinkThenStack, pinnedFirst } from "@/components/projects/meta";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Resume } from "@/data/resume.types";
import type { UiText } from "@/data/ui.types";
import { sectionIndex } from "@/lib/digits";
import type { Locale } from "@/lib/i18n";

type ProjectsProps = { resume: Resume; ui: UiText; locale: Locale };

/** Up to six featured projects with a working link go into the stack. */
const MAX_FEATURED = 6;

/** Hand-picked top of the all-projects list; the rest follows automatically. */
const MODAL_TOP = [
  "qinvest",
  "avitacase",
  "upperly",
  "derakht-danesh",
  "euexpress",
  "rechat",
  "list-of-books",
  "todolist",
] as const;

export function Projects({ resume, ui, locale }: ProjectsProps) {
  const featured = resume.projects.filter((p) => p.featured && p.url).slice(0, MAX_FEATURED);
  const linkLabels = {
    visit: ui.actions.visit,
    newTab: ui.a11y.opensInNewTab,
    kinds: ui.projects.kinds,
    screenAlt: ui.projects.screenAlt,
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative isolate pt-12 pb-[clamp(96px,14vh,160px)] md:pt-[clamp(96px,14vh,160px)]"
    >
      <SectionLight variant="soft" corner="end" flip />
      <GlassTree
        names={featured.slice(0, 3).map((p) => p.id)}
        more={resume.projects.length - 3}
        className="absolute end-[7%] top-[clamp(110px,15vh,170px)] hidden lg:block"
      />
      <Container>
        <SectionHeader id="projects" index={sectionIndex(4, locale)} title={ui.sections.projects} />

        <ProjectStack projects={featured} labels={linkLabels} />

        <Reveal className="mt-14 flex justify-center md:mt-20">
          <AllProjectsDialog
            projects={resume.projects.toSorted(pinnedFirst(MODAL_TOP, byLinkThenStack))}
            locale={locale}
            labels={{
              ...linkLabels,
              viewAll: ui.projects.viewAll,
              title: ui.projects.allTitle,
              close: ui.projects.close,
            }}
          />
        </Reveal>
      </Container>
    </section>
  );
}
