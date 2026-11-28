import { Orbs } from "@/components/decor/Orbs";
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
      className="relative isolate flex min-h-svh items-center overflow-hidden bg-deep py-28 text-white md:py-36"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(170deg,#3a1f8c_0%,#33197d_55%,#2a1468_100%)]"
      />
      <Orbs
        orbs={[
          { className: "-top-40 end-[10%] size-[560px]", color: "#7b5cf0", opacity: 0.45, duration: 26 },
          { className: "bottom-[-30%] -start-40 size-[480px]", color: "#5b3bd1", opacity: 0.4, duration: 30, delay: -10 },
        ]}
      />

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
