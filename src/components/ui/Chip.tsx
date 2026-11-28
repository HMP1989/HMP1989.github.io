type ChipProps = { children: string; className?: string };

/** Small glass pill used for skills and tech tags. Latin labels stay LTR. */
export function Chip({ children, className }: ChipProps) {
  return (
    <span
      dir="ltr"
      className={`glass inline-flex items-center rounded-full px-3.5 py-1.5 text-[13px] leading-none font-medium ${className ?? ""}`}
    >
      {children}
    </span>
  );
}
