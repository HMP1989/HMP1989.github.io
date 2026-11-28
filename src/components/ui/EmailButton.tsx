"use client";

import type { ObfuscatedEmail } from "@/data/resume.types";
import { Button } from "./Button";
import { MailIcon } from "./icons";

type EmailButtonProps = {
  email: ObfuscatedEmail;
  label: string;
  variant?: "solid" | "ghost";
  className?: string;
};

/**
 * The address is never written to the HTML. The mailto link is assembled
 * from separate pieces only when the visitor clicks.
 */
export function EmailButton({ email, label, variant = "solid", className }: EmailButtonProps) {
  const open = () => {
    const address = [email.user, [email.domain, email.tld].join(".")].join("@");
    window.location.href = `mailto:${address}`;
  };

  return (
    <Button variant={variant} icon={<MailIcon className="size-4" />} onClick={open} className={className}>
      {label}
    </Button>
  );
}
