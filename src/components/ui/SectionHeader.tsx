import { Reveal } from "./Reveal";
import { sectionNumber } from "@/lib/sections";

type SectionHeaderProps = {
  /** Section id, for its number. Left out = no number. */
  id?: string;
  label: string;
  title: string;
  subtitle?: string;
};

/** Swiss-style section opener: a ruled, numbered mono label, then a left-aligned title. */
export function SectionHeader({ id, label, title, subtitle }: SectionHeaderProps) {
  return (
    <Reveal>
      <p className="border-t border-ink/80 pt-4 font-mono text-xs tracking-[0.12em] text-muted uppercase">
        {id ? (
          <>
            <span className="text-ink">{sectionNumber(id)}</span>
            <span aria-hidden="true"> / </span>
          </>
        ) : null}
        {label}
      </p>
      <h2 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-title md:text-6xl">{title}</h2>
      {subtitle ? <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{subtitle}</p> : null}
    </Reveal>
  );
}
