import { Reveal } from "./Reveal";

type SectionHeaderProps = { index?: string; label: string; title: string; subtitle?: string };

/** Swiss-style section opener: a ruled, numbered mono label, then a left-aligned title. */
export function SectionHeader({ index, label, title, subtitle }: SectionHeaderProps) {
  return (
    <Reveal>
      <div className="flex items-baseline justify-between border-t border-ink/80 pt-4 font-mono text-xs tracking-[0.12em] text-muted uppercase">
        <p>
          {index ? <span className="text-ink">{index}</span> : null}
          {index ? <span aria-hidden="true"> / </span> : null}
          {label}
        </p>
      </div>
      <h2 className="mt-8 max-w-4xl text-4xl font-semibold tracking-tight text-title md:text-6xl">{title}</h2>
      {subtitle ? <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{subtitle}</p> : null}
    </Reveal>
  );
}
