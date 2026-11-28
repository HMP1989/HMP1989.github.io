import { notFound } from "next/navigation";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { getContent } from "@/data";
import { getCv } from "@/lib/cv";
import { isLocale } from "@/lib/i18n";

/** Current year in the locale's calendar (Solar Hijri for Persian). */
const yearFor = (locale: "en" | "fa") =>
  new Intl.DateTimeFormat(locale === "fa" ? "fa-IR-u-ca-persian-nu-arabext" : "en-US", {
    year: "numeric",
  }).format(new Date());

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { resume, ui } = getContent(locale);
  const cv = getCv(locale);

  return (
    <>
      <main id="main">
        <Hero resume={resume} ui={ui} cv={cv} />
        <About resume={resume} ui={ui} locale={locale} />
        <Skills resume={resume} ui={ui} locale={locale} />
        <Experience resume={resume} ui={ui} locale={locale} />
        <Projects resume={resume} ui={ui} locale={locale} />
      </main>
      <Contact resume={resume} ui={ui} cv={cv} year={yearFor(locale)} />
    </>
  );
}
