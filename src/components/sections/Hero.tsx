import { GlassBrowser } from "@/components/decor/GlassBrowser";
import { Orbs } from "@/components/decor/Orbs";
import { MaskLines } from "@/components/motion/MaskLines";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CvButton } from "@/components/ui/CvButton";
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
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(160deg,#efecfd_0%,#e7e3fb_45%,#ddd6fa_80%,#e7e3fb_100%)]"
      />
      <Orbs
        className="-z-10 [mask-image:linear-gradient(to_bottom,#000_75%,transparent)]"
        orbs={[
          { className: "-top-24 -start-24 size-[460px]", color: "#b9a8f5", opacity: 0.55, duration: 28 },
          { className: "top-1/3 -end-32 size-[520px]", color: "#d4c9fb", opacity: 0.7, duration: 24, delay: -6 },
          { className: "-bottom-40 start-1/3 size-[420px]", color: "#9f86ee", opacity: 0.28, duration: 30, delay: -12 },
        ]}
      />

      <GlassBrowser className="absolute end-[6%] top-[22%] hidden lg:block" />

      <Container>
        <h1 id="hero-title" className="type-hero max-w-[16ch]">
          <MaskLines lines={[resume.name, resume.title]} lineClassName={["", "text-brand"]} />
        </h1>

        <Reveal onReady delay={0.35} className="mt-8 max-w-[46ch]">
          <p className="type-body text-[clamp(15px,1.2vw,18px)]">{resume.intro}</p>
        </Reveal>

        <Reveal onReady delay={0.45} className="mt-10 flex flex-wrap items-center gap-3">
          <ButtonLink href="#contact">{ui.actions.getInTouch}</ButtonLink>
          <CvButton cv={cv} label={ui.actions.downloadCv} soonLabel={ui.actions.cvSoon} />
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
