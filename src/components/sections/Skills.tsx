import { GlassTerminal } from "@/components/decor/GlassDecor";
import { SectionLight } from "@/components/decor/SectionLight";
import { Reveal } from "@/components/motion/Reveal";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Resume } from "@/data/resume.types";
import type { UiText } from "@/data/ui.types";
import { sectionIndex } from "@/lib/digits";
import type { Locale } from "@/lib/i18n";

type SkillsProps = { resume: Resume; ui: UiText; locale: Locale };

export function Skills({ resume, ui, locale }: SkillsProps) {
  return (
    <section
      id="skills"
      data-theme="dark"
      aria-labelledby="skills-title"
      className="relative isolate overflow-hidden bg-deep py-[clamp(96px,14vh,160px)] text-white"
    >
      <SectionLight variant="dark" />
      <GlassTerminal className="absolute end-[7%] top-[13%] hidden lg:block" />

      <Container>
        <SectionHeader id="skills" index={sectionIndex(2, locale)} title={ui.sections.skills} />

        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {resume.skills.map((group, i) => (
            <Reveal key={group.id} index={i}>
              <h3 className="mb-4 text-[13px] font-medium tracking-[0.12em] text-white/65 uppercase rtl:tracking-normal">
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Chip>{item}</Chip>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
