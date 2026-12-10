import type { ReactNode } from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { IconBadge } from "../ui/IconBadge";
import { TechMarquee } from "../ui/TechMarquee";
import { skillCategories, topSkills, keySkills } from "@/lib/data";

const icons: Record<string, ReactNode> = {
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16} aria-hidden="true">
      <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  data: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16} aria-hidden="true">
      <circle cx="12" cy="12" r="9" /><path d="M12 3v18M3 12h18" strokeLinecap="round" />
    </svg>
  ),
  paint: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16} aria-hidden="true">
      <circle cx="8" cy="8" r="1.4" /><circle cx="15.5" cy="7" r="1.4" /><circle cx="17" cy="12.5" r="1.4" />
      <path d="M12 2a10 10 0 100 20 3 3 0 003-3v-1a2 2 0 012-2h1a3 3 0 003-3 10 10 0 00-9-11z" />
    </svg>
  ),
  cart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16} aria-hidden="true">
      <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" strokeLinejoin="round" /><path d="M3 6h18M16 10a4 4 0 01-8 0" />
    </svg>
  ),
  wifi: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16} aria-hidden="true">
      <path d="M2 9a15 15 0 0120 0M5 12.5a10 10 0 0114 0M8 16a5 5 0 018 0" strokeLinecap="round" /><circle cx="12" cy="19.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  server: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16} aria-hidden="true">
      <ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14a9 3 0 0018 0V5M3 12a9 3 0 0018 0" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16} aria-hidden="true">
      <path d="M20 7 12 3 4 7v10l8 4 8-4z" strokeLinejoin="round" /><path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  spark: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16} aria-hidden="true">
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" strokeLinejoin="round" /><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" strokeLinejoin="round" />
    </svg>
  ),
  rocket: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16} aria-hidden="true">
      <path d="M12 2a7 7 0 00-7 7c0 3 2 5 2 7h10c0-2 2-4 2-7a7 7 0 00-7-7z" /><path d="M9 22h6" strokeLinecap="round" /><circle cx="12" cy="9" r="1.6" />
    </svg>
  ),
};

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeader
        label="Skills"
        title="Skills that ship."
        subtitle="What I bring to a frontend team — each backed by production work at 3Embed."
      />

      {/* Top skills: the first things a hiring manager looks for, each with proof. */}
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {topSkills.map((t, i) => (
          <li key={t.title}>
            <Reveal delay={i * 70} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-3xl border border-indigo/25 bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo/50 hover:shadow-xl hover:shadow-indigo/5">
                <div aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-indigo/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-60" />
                <div className="relative flex items-center gap-3">
                  <IconBadge className="size-10 rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    {icons[t.icon]}
                  </IconBadge>
                  <h3 className="text-lg font-bold text-ink">{t.title}</h3>
                </div>
                <p className="relative mt-3 text-[14px] leading-relaxed text-muted">{t.proof}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-10">
        <TechMarquee />
      </Reveal>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {skillCategories.map((c, i) => (
          <Reveal key={c.title} delay={(i % 2) * 80}>
            <div className="group h-full rounded-3xl border border-line bg-panel p-6 transition-colors hover:border-indigo/30">
              <h3 className="mb-4 flex items-center gap-2.5 text-[15px] font-semibold text-ink">
                <IconBadge className="size-8 rounded-lg shadow-sm transition-transform group-hover:scale-110">
                  {icons[c.icon]}
                </IconBadge>
                {c.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {c.pills.map((p) => (
                  <li
                    key={p}
                    className={
                      keySkills.has(p)
                        ? "rounded-lg border border-indigo/40 bg-indigo/10 px-3 py-1.5 text-[13px] font-semibold text-indigo"
                        : "rounded-lg border border-line bg-panel-strong px-3 py-1.5 text-[13px] text-muted"
                    }
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
