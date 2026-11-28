import type { CvLink } from "@/lib/cv";
import { Button, ButtonLink } from "./Button";
import { DownloadIcon } from "./icons";

type CvButtonProps = {
  cv: CvLink;
  label: string;
  soonLabel: string;
  variant?: "solid" | "ghost";
  className?: string;
};

/** Download link for the CV, or a disabled placeholder while the PDF is missing. */
export function CvButton({ cv, label, soonLabel, variant = "ghost", className }: CvButtonProps) {
  const icon = <DownloadIcon className="size-4" />;
  if (!cv.available) {
    return (
      <Button variant={variant} icon={icon} className={className} disabled title={soonLabel}>
        {soonLabel}
      </Button>
    );
  }
  return (
    <ButtonLink href={cv.href} download variant={variant} icon={icon} className={className}>
      {label}
    </ButtonLink>
  );
}
