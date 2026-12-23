import { Reveal } from "./Reveal";
import { sourceUrl } from "@/lib/source";

type SectionHeaderProps = { source: string; title: string; subtitle?: string };

/** Section opener: the file that renders the section (linked to its code), then the title. */
export function SectionHeader({ source, title, subtitle }: SectionHeaderProps) {
  return (
    <Reveal>
      <div className="border-t border-ink/80 pt-4 font-mono text-xs text-muted">
        <a
          href={sourceUrl(source)}
          target="_blank"
          rel="noreferrer"
          aria-label={`View the source of this section, ${source}, on GitHub (opens in a new tab)`}
          className="underline-offset-4 transition-colors hover:text-ink hover:underline"
        >
          {source}
        </a>
      </div>
      <h2 className="mt-8 max-w-4xl text-4xl font-semibold tracking-tight text-title md:text-6xl">{title}</h2>
      {subtitle ? <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{subtitle}</p> : null}
    </Reveal>
  );
}
