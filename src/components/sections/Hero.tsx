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
        <h1 id="hero-title" className="type-hero mx-auto max-w-[16ch]">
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

      <a
        href="#about"
        className="absolute bottom-8 start-1/2 hidden -translate-x-1/2 md:flex flex-col items-center gap-3 text-muted rtl:translate-x-1/2"
      >
        <span className="type-eyebrow">{ui.hero.scroll}</span>
        <span aria-hidden="true" className="relative h-10 w-px overflow-hidden bg-ink/12">
          <span className="animate-float-soft absolute inset-x-0 top-0 h-4 bg-ink/50" />
        </span>
      </a>
    </section>
  );
}
