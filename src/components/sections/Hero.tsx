import { HeroLight } from "@/components/decor/HeroLight";
import { SectionLight } from "@/components/decor/SectionLight";
import { MaskLines } from "@/components/motion/MaskLines";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { CvButton } from "@/components/ui/CvButton";
import { ButtonLink } from "@/components/ui/Button";
import type { Resume } from "@/data/resume.types";
import type { UiText } from "@/data/ui.types";
import type { CvLink } from "@/lib/cv";

type HeroProps = { resume: Resume; ui: UiText; cv: CvLink };

export function Hero({ resume, ui, cv }: HeroProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh items-center overflow-hidden pt-28 pb-24"
    >
      <SectionLight variant="hero" />
      <HeroLight />


      <Container className="text-center">
        <h1 id="hero-title" className="type-hero mx-auto max-w-[16ch] rtl:max-w-none">
          <MaskLines lines={[resume.name, resume.title]} lineClassName={["", "text-brand"]} />
        </h1>

        <Reveal onReady delay={0.35} className="mx-auto mt-8 max-w-[46ch]">
          <p className="type-body text-[clamp(15px,1.2vw,18px)]">{resume.intro}</p>
        </Reveal>

        <Reveal onReady delay={0.45} className="mt-7 flex justify-center">
          <p className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[13px] font-medium text-ink/75">
            <span aria-hidden="true" className="availability-dot" />
            {ui.hero.available}
          </p>
        </Reveal>

        <Reveal onReady delay={0.55} className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="#contact">{ui.actions.contactMe}</ButtonLink>
          <CvButton cv={cv} label={ui.actions.downloadCv} />
        </Reveal>
      </Container>
    </section>
  );
}
