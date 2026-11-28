import { Orbs } from "@/components/decor/Orbs";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { CvButton } from "@/components/ui/CvButton";
import { EmailButton } from "@/components/ui/EmailButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import type { Resume } from "@/data/resume.types";
import type { UiText } from "@/data/ui.types";
import type { CvLink } from "@/lib/cv";
import { encodeEmail } from "@/lib/email";

type ContactProps = { resume: Resume; ui: UiText; cv: CvLink; year: string };

export function Contact({ resume, ui, cv, year }: ContactProps) {
  const socials = [
    { ...resume.socials.github, icon: <GitHubIcon className="size-4" /> },
    ...(resume.socials.linkedin
      ? [{ ...resume.socials.linkedin, icon: <LinkedInIcon className="size-4" /> }]
      : []),
  ];

  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden pt-28 pb-28 md:pt-36"
    >
      <Orbs
        orbs={[
          { className: "top-[10%] -start-40 size-[480px]", color: "#c8bbf8", opacity: 0.55, duration: 28 },
          { className: "bottom-0 end-[-10%] size-[420px]", color: "#ab95f2", opacity: 0.3, duration: 24, delay: -8 },
        ]}
      />

      <Container>
        <Reveal>
          <h2 id="contact-title" className="type-hero max-w-[18ch] text-[clamp(36px,5vw,84px)]">
            {ui.contact.title}
          </h2>
        </Reveal>
        <Reveal index={1} className="mt-6 max-w-[48ch]">
          <p className="type-body">{ui.contact.text}</p>
        </Reveal>

        <Reveal index={2} className="mt-10 flex flex-wrap items-center gap-3">
          <EmailButton encoded={encodeEmail(resume.email)} label={ui.actions.emailMe} />
          <CvButton cv={cv} label={ui.actions.downloadCv} soonLabel={ui.actions.cvSoon} />
        </Reveal>

        <div className="mt-20 grid gap-10 border-t border-ink/10 pt-10 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <h3 className="type-eyebrow mb-4">{ui.contact.elsewhere}</h3>
            <ul className="flex flex-wrap gap-5">
              {socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[15px] font-medium"
                  >
                    {s.icon}
                    <span className="link-underline">{s.label}</span>
                    <span className="sr-only">{ui.a11y.opensInNewTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal index={1} className="md:col-span-7 md:col-start-6">
            <div id="built-with" className="glass rounded-3xl p-6 md:p-8">
              <h3 className="text-[17px] font-semibold">{ui.builtWith.title}</h3>
              <p className="type-body mt-3">{resume.builtWith.text}</p>
              <p className="mt-4 text-[13px] text-muted">
                <span className="font-medium text-ink/70">{ui.builtWith.stackLabel}: </span>
                <span dir="ltr">{resume.builtWith.stack.join(" · ")}</span>
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 text-[13px] text-muted">
          <a href="#top" aria-label={ui.a11y.homeLink} className="transition-transform duration-600 ease-soft hover:-translate-y-0.5">
            <Logo className="h-7 w-auto" />
          </a>
          <p>
            © {year} {resume.name}. {ui.footer.rights}
          </p>
        </div>
      </Container>
    </footer>
  );
}
