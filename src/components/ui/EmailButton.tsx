"use client";

import { Button } from "./Button";
import { MailIcon } from "./icons";

type EmailButtonProps = {
  /** Address from `encodeEmail` (reversed, base64). */
  encoded: string;
  label: string;
  variant?: "solid" | "ghost";
  className?: string;
};

/**
 * The address is never written to the HTML, not even in pieces. The mailto
 * link is decoded only when the visitor clicks.
 */
export function EmailButton({ encoded, label, variant = "solid", className }: EmailButtonProps) {
  const open = () => {
    const address = [...atob(encoded)].reverse().join("");
    window.location.href = `mailto:${address}`;
  };

  return (
    <Button variant={variant} icon={<MailIcon className="size-4" />} onClick={open} className={className}>
      {label}
    </Button>
  );
}
