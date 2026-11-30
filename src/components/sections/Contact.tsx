import { ContactForm } from "@/components/contact/ContactForm";
import { SectionLight } from "@/components/decor/SectionLight";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import type { Resume } from "@/data/resume.types";
import type { UiText } from "@/data/ui.types";

type ContactProps = { resume: Resume; ui: UiText; year: string };

export function Contact({ resume, ui, year }: ContactProps) {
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
      className="relative isolate overflow-hidden pt-20 pb-28 md:pt-28"
    >
      <SectionLight variant="footer" />

      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* The contact form: the only way to get in touch (no email on the site). */}
          <Reveal className="md:col-span-7">
            <div className="glass rounded-3xl p-6 md:p-9">
              <h2 id="contact-title" className="text-[clamp(24px,2.4vw,32px)] font-bold">
                {ui.contact.form.title}
              </h2>
              <p className="type-body mt-2 mb-7">{ui.contact.form.intro}</p>
              <ContactForm t={ui.contact.form} />
            </div>
          </Reveal>

          <div className="grid content-start gap-10 md:col-span-5">
            <Reveal index={1}>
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

            <Reveal index={2}>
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
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 text-[13px] text-muted">
          <a href="#top" aria-label={ui.a11y.homeLink} className="transition-transform duration-600 ease-soft hover:-translate-y-0.5">
            <Logo className="h-16 w-auto md:h-20" />
          </a>
          <p>
            © {year} {resume.name}. {ui.footer.rights}
          </p>
        </div>
      </Container>
    </footer>
  );
}
