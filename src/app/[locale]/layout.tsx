import type { Metadata, Viewport } from "next";
import { Poppins, Vazirmatn } from "next/font/google";
import { notFound } from "next/navigation";
import { Badge } from "@/components/layout/Badge";
import { Loader, loaderBootScript } from "@/components/layout/Loader";
import { Nav } from "@/components/layout/Nav";
import { getNavItems } from "@/components/layout/nav-items";
import { ReadyProvider } from "@/components/motion/ReadyProvider";
import { LightParallax } from "@/components/motion/LightParallax";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { getContent } from "@/data";
import { getCv } from "@/lib/cv";
import { dirOf, isLocale, locales, ogLocale, otherLocale } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";
import "../globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#e7e3fb",
  colorScheme: "light",
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { ui, resume } = getContent(locale);
  // Static PNG (with a file extension) so GitHub Pages serves it as image/png.
  const ogImage = { url: "/og.png", width: 1200, height: 630, alt: `${resume.name} — ${resume.title}` };

  return {
    metadataBase: new URL(siteUrl),
    title: ui.meta.title,
    description: ui.meta.description,
    applicationName: resume.name,
    authors: [{ name: resume.name, url: resume.socials.github.href }],
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", fa: "/fa", "x-default": "/en" },
    },
    openGraph: {
      type: "profile",
      url: `/${locale}`,
      title: ui.meta.title,
      description: ui.meta.description,
      siteName: resume.name,
      locale: ogLocale[locale],
      alternateLocale: ogLocale[otherLocale(locale)],
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ui.meta.title,
      description: ui.meta.description,
      images: [ogImage],
    },
    icons: { icon: { url: "/logo/hmp-logo.svg", type: "image/svg+xml" } },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { ui } = getContent(locale);

  return (
    <html lang={locale} dir={dirOf(locale)} className={`${poppins.variable} ${vazirmatn.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: loaderBootScript }} />
        <noscript>
          <style>{`[data-loader-overlay]{display:none!important}[data-reveal],[data-mask-line]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[200] rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
        >
          {ui.a11y.skipToContent}
        </a>
        <ReadyProvider>
          <Loader label={ui.a11y.loading} />
          <SmoothScroll />
          <LightParallax />
          <Nav
            items={getNavItems(ui)}
            otherLocale={otherLocale(locale)}
            cv={getCv(locale)}
            labels={{
              home: ui.a11y.homeLink,
              primaryNav: ui.a11y.primaryNav,
              openMenu: ui.a11y.openMenu,
              closeMenu: ui.a11y.closeMenu,
              langLabel: ui.langSwitch.label,
              langAria: ui.langSwitch.ariaLabel,
              downloadCv: ui.actions.downloadCv,
              contactMe: ui.actions.contactMe,
            }}
          />
          {children}
          <Badge label={ui.badge} />
        </ReadyProvider>
      </body>
    </html>
  );
}
