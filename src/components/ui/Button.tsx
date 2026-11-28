import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ChevronIcon } from "./icons";

type Variant = "solid" | "ghost";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  /** Icon inside the round frame; defaults to a chevron. */
  icon?: ReactNode;
  className?: string;
};

const styles: Record<Variant, { root: string; ring: string }> = {
  solid: {
    root: "bg-ink text-white hover:bg-deep",
    ring: "bg-white/12 text-white",
  },
  ghost: {
    root: "border border-ink/15 text-ink hover:border-ink/35 [[data-theme=dark]_&]:border-white/25 [[data-theme=dark]_&]:text-white [[data-theme=dark]_&]:hover:border-white/50",
    ring: "border border-current/20",
  },
};

const rootClass = (variant: Variant, className?: string) =>
  `group inline-flex items-center gap-3 rounded-full py-2 ps-5 pe-2 text-[15px] font-medium transition-colors duration-500 ease-soft disabled:cursor-not-allowed disabled:opacity-55 aria-disabled:cursor-not-allowed aria-disabled:opacity-55 ${styles[variant].root} ${className ?? ""}`;

function Inner({ children, icon, variant }: CommonProps & { variant: Variant }) {
  return (
    <>
      <span>{children}</span>
      <span
        className={`grid size-9 place-items-center rounded-full transition-transform duration-500 ease-soft group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-disabled:translate-x-0! group-aria-disabled:translate-x-0! ${styles[variant].ring}`}
      >
        {icon ?? <ChevronIcon className="size-4" />}
      </span>
    </>
  );
}

/** Pill link with an icon in a round frame. */
export function ButtonLink({
  children,
  variant = "solid",
  icon,
  className,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={rootClass(variant, className)} {...rest}>
      <Inner variant={variant} icon={icon}>
        {children}
      </Inner>
    </a>
  );
}

/** Same look as ButtonLink, for actions that are not navigation. */
export function Button({
  children,
  variant = "solid",
  icon,
  className,
  type = "button",
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={rootClass(variant, className)} {...rest}>
      <Inner variant={variant} icon={icon}>
        {children}
      </Inner>
    </button>
  );
}
