import { Reveal } from "@/components/motion/Reveal";

type SectionHeaderProps = {
  /** Already localized index, e.g. "01" / "۰۱". */
  index: string;
  title: string;
  id: string;
};

/** Large faint section number with the section title beneath it. */
export function SectionHeader({ index, title, id }: SectionHeaderProps) {
  return (
    <div className="mb-12 md:mb-16">
      <Reveal>
        <span className="type-num block select-none" aria-hidden="true">
          {index}
        </span>
      </Reveal>
      <Reveal index={1}>
        <h2 id={`${id}-title`} className="type-title -mt-[0.35em] max-w-[18ch] ltr:mt-[0.25em]">
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
