import { SectionLight } from "@/components/decor/SectionLight";
import { GlassCode } from "@/components/decor/GlassCode";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Resume } from "@/data/resume.types";
import type { UiText } from "@/data/ui.types";
import { sectionIndex } from "@/lib/digits";
import type { Locale } from "@/lib/i18n";

type AboutProps = { resume: Resume; ui: UiText; locale: Locale };

export function About({ resume, ui, locale }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate flex min-h-svh items-center py-28 md:py-36"
    >
      <SectionLight variant="soft" corner="end" />
      <GlassCode className="absolute end-[8%] top-[18%] hidden md:block" />
      <Container>
        <SectionHeader id="about" index={sectionIndex(1, locale)} title={ui.sections.about} />

        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-7">
            <p className="type-body text-[clamp(16px,1.35vw,20px)] text-ink/80">{resume.summary}</p>
            <p className="type-body mt-6">{resume.location}</p>
          </Reveal>

          <Reveal index={1} className="md:col-span-4 md:col-start-9">
            <h3 className="type-eyebrow mb-5">{ui.sections.education}</h3>
            <ul className="space-y-4">
              {resume.education.map((item) => (
                <li key={item.degree} className="glass rounded-[20px] p-5">
                  <p className="font-semibold">{item.degree}</p>
                  <p className="type-body mt-1">{item.school}</p>
                  <p className="mt-2 text-[13px] text-muted">{item.period}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
