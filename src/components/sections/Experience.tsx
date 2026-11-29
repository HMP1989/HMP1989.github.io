import { GlassCareer } from "@/components/decor/GlassDecor";
import { SectionLight } from "@/components/decor/SectionLight";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Resume } from "@/data/resume.types";
import type { UiText } from "@/data/ui.types";
import { sectionIndex } from "@/lib/digits";
import type { Locale } from "@/lib/i18n";
import { Timeline } from "./Timeline";

/** Year of the first front-end job (Simorgh, June 2020). */
const FIRST_YEAR = 2020;

type ExperienceProps = { resume: Resume; ui: UiText; locale: Locale };

export function Experience({ resume, ui, locale }: ExperienceProps) {
  const jobs = resume.experience.filter((job) => job.visible);

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative isolate flex min-h-svh items-center py-28 md:py-36"
    >
      <SectionLight variant="soft" corner="start" />
      <GlassCareer since={FIRST_YEAR} className="absolute end-[7%] top-[34%] hidden xl:block" />
      <Container>
        <SectionHeader id="experience" index={sectionIndex(3, locale)} title={ui.sections.experience} />

        <div className="max-w-3xl">
          <Timeline>
            {jobs.map((job) => (
              <Reveal as="li" key={job.id} className="glass rounded-[20px] p-5 md:p-8">
                <span
                  aria-hidden="true"
                  className="absolute -start-10 top-[26px] size-[15px] rounded-full border border-brand/40 bg-lilac md:-start-14 md:top-[38px]"
                >
                  <span className="absolute inset-[4px] rounded-full bg-brand/70" />
                </span>
                <p className="text-[13px] font-medium text-brand">{job.period}</p>
                <h3 className="mt-2 text-[clamp(20px,1.8vw,26px)] font-semibold leading-snug">
                  {job.role}
                </h3>
                <p className="mt-1 text-[15px] text-ink/70">
                  {job.company} · {job.location}
                </p>
                <ul className="type-body mt-4 list-disc space-y-2 ps-5 marker:text-brand/40">
                  {job.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </Timeline>
        </div>
      </Container>
    </section>
  );
}
