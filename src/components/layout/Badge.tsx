"use client";

import { useBottomOnDark } from "@/hooks/useBottomOnDark";

/** Small fixed badge linking to the "How this site was built" block. */
export function Badge({ label }: { label: string }) {
  const onDark = useBottomOnDark();
  return (
    <a
      href="#built-with"
      data-on-dark={onDark || undefined}
      className="badge fixed bottom-4 end-4 z-40 rounded-full px-3.5 py-2 text-[12px] font-medium backdrop-blur-md md:bottom-6 md:end-6"
    >
      {label}
    </a>
  );
}
