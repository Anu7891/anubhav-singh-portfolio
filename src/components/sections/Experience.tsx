import type { CSSProperties } from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { experience } from "@/lib/data";

const CalendarIcon = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="2" y="3" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M2 6.5h12M5.5 1.5v3M10.5 1.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
const PinIcon = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 14s5-4.1 5-7.5A5 5 0 0 0 3 6.5C3 9.9 8 14 8 14Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="8" cy="6.5" r="1.6" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

// Renders **bold** segments so key skills and numbers catch the eye.
function Highlight({ text }: { text: string }) {
  return (
    <span>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") ? (
          <strong key={i} className="font-semibold text-ink">{part.slice(2, -2)}</strong>
        ) : (
          part
        ),
      )}
    </span>
  );
}

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeader label="Experience" title="Work experience." />
      <Reveal className="exp-timeline relative mx-auto mt-12 max-w-5xl">
        {/* timeline line — draws downwards when the section scrolls into view */}
        <div className="exp-line absolute top-2 bottom-2 left-[11px] w-px md:left-[15px]" aria-hidden="true" />
        <ol className="space-y-8 md:space-y-10">
          {experience.map((job, idx) => (
            <li key={job.company} className="relative pl-10 md:pl-14">
              <span
                className="absolute top-7 left-[11px] z-10 flex size-[22px] -translate-x-1/2 items-center justify-center rounded-full border-2 border-indigo bg-bg md:left-[15px]"
                aria-hidden="true"
              >
                {idx === 0 && <span className="absolute inset-0 animate-ping rounded-full bg-indigo/30" />}
                <span className="size-2 rounded-full bg-indigo" />
              </span>

              <Reveal delay={idx * 120} className="exp-card">
                <article className="group relative overflow-hidden rounded-3xl border border-line bg-panel p-5 transition-all duration-300 hover:-translate-y-1 hover:border-indigo/40 hover:shadow-xl hover:shadow-indigo/5 sm:p-7">
                  <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-indigo/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                  <header className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex min-w-0 items-center gap-4">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo to-cyan text-sm font-bold text-white shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3 sm:size-14 sm:text-base">
                        {job.short}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-lg font-bold leading-snug text-ink sm:text-xl md:text-2xl">{job.role}</h3>
                        <p className="mt-0.5 text-[15px] font-semibold text-indigo sm:text-base">{job.company}</p>
                      </div>
                    </div>
                    <ul className="flex flex-wrap gap-2 text-xs font-medium text-muted sm:max-w-[15rem] sm:justify-end">
                      <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg/60 px-3 py-1 whitespace-nowrap">
                        <CalendarIcon />
                        {job.period}
                      </li>
                      <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg/60 px-3 py-1 whitespace-nowrap">
                        <PinIcon />
                        {job.location}
                      </li>
                      <li className="rounded-full border border-indigo/30 bg-indigo/10 px-3 py-1 whitespace-nowrap text-indigo">
                        {job.kind}
                      </li>
                    </ul>
                  </header>

                  <div className="relative my-5 h-px bg-line" aria-hidden="true" />

                  <ul className="relative space-y-3">
                    {job.points.map((point, i) => (
                      <li
                        key={point}
                        className="exp-point flex gap-3 text-[15px] leading-relaxed text-muted"
                        style={{ "--i": i } as CSSProperties}
                      >
                        <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-gradient-to-br from-indigo to-cyan" aria-hidden="true" />
                        <Highlight text={point} />
                      </li>
                    ))}
                  </ul>

                  <ul className="relative mt-6 flex flex-wrap gap-2">
                    {job.tech.map((tech, i) => (
                      <li
                        key={tech}
                        className="exp-point rounded-full border border-line bg-panel-strong px-3 py-1 text-xs font-medium text-muted transition-colors hover:border-indigo/40 hover:text-ink"
                        style={{ "--i": job.points.length + i * 0.5 } as CSSProperties}
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
