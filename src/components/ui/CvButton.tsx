import type { CvLink } from "@/lib/cv";
import { ButtonLink } from "./Button";
import { DownloadIcon } from "./icons";

type CvButtonProps = {
  cv: CvLink;
  label: string;
  variant?: "solid" | "ghost";
  className?: string;
};

/** Download link for the CV. Renders nothing until the PDF is in `public/cv/`. */
export function CvButton({ cv, label, variant = "ghost", className }: CvButtonProps) {
  if (!cv.available) return null;
  return (
    <ButtonLink
      href={cv.href}
      download
      variant={variant}
      icon={<DownloadIcon className="size-4" />}
      className={className}
    >
      {label}
    </ButtonLink>
  );
}
