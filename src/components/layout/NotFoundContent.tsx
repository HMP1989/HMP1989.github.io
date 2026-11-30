import Link from "next/link";
import { uiEn } from "@/data/ui.en";
import { uiFa } from "@/data/ui.fa";

/**
 * Bilingual 404 body. Not-found pages receive no route params, so the locale
 * is unknown: show both languages, each marked with its own lang/dir.
 */
export function NotFoundContent() {
  return (
    <main id="main" className="grid min-h-svh place-items-center px-pad text-center">
      <div>
        <p className="type-num" aria-hidden="true">
          404
        </p>
        <h1 className="type-title mt-4">
          <span lang="en" dir="ltr">
            {uiEn.notFound.title}
          </span>
          {" · "}
          <span lang="fa" dir="rtl">
            {uiFa.notFound.title}
          </span>
        </h1>
        <p className="mt-8 flex justify-center gap-6 text-[15px] font-medium text-brand">
          <Link href="/en/" className="link-underline" lang="en" dir="ltr">
            {uiEn.notFound.home}
          </Link>
          <Link href="/fa/" className="link-underline" lang="fa" dir="rtl">
            {uiFa.notFound.home}
          </Link>
        </p>
      </div>
    </main>
  );
}
