import type { Metadata } from "next";
import { NotFoundContent } from "@/components/layout/NotFoundContent";
import { uiEn } from "@/data/ui.en";
import { uiFa } from "@/data/ui.fa";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: `404 — ${uiEn.notFound.title} · ${uiFa.notFound.title}`,
  icons: { icon: { url: "/logo/hmp-logo.svg", type: "image/svg+xml" } },
};

/**
 * Exported as out/404.html, which GitHub Pages serves for unknown URLs.
 * It bypasses the [locale] layout, so it loads styles and fonts itself.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr" className={fontVariables}>
      <body>
        <NotFoundContent />
      </body>
    </html>
  );
}
