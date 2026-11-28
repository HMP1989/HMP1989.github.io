import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-svh place-items-center px-pad text-center">
      <div>
        <p className="type-num" aria-hidden="true">
          404
        </p>
        <h1 className="type-title mt-4">Page not found · صفحه پیدا نشد</h1>
        <p className="mt-8 flex justify-center gap-6 text-[15px] font-medium text-brand">
          <Link href="/en" className="link-underline">
            Home
          </Link>
          <Link href="/fa" className="link-underline" lang="fa">
            خانه
          </Link>
        </p>
      </div>
    </main>
  );
}
