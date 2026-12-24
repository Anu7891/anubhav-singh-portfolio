import type { ReactNode } from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { IconBadge } from "../ui/IconBadge";
import { about } from "@/lib/data";

const SOURCE = "src/components/sections/About.tsx";

const icons: Record<string, ReactNode> = {
  gauge: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={18} height={18} aria-hidden="true">
      <path d="M4 15a8 8 0 1 1 16 0" strokeLinecap="round" />
      <path d="M12 15l3.5-3.5" strokeLinecap="round" />
      <circle cx="12" cy="15" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  ),
  search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={18} height={18} aria-hidden="true">
      <circle cx="11" cy="11" r="7" /><path d="m20 20-3.2-3.2" strokeLinecap="round" />
    </svg>
  ),
  layers: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={18} height={18} aria-hidden="true">
      <path d="m12 3 9 5-9 5-9-5 9-5Z" strokeLinejoin="round" /><path d="m3 13 9 5 9-5" strokeLinejoin="round" />
    </svg>
  ),
  cart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={18} height={18} aria-hidden="true">
      <circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2 3h3l2.4 12.2a1.6 1.6 0 0 0 1.6 1.3h8.2a1.6 1.6 0 0 0 1.6-1.3L22 7H6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function About() {
  return (
    <Section id="about" source={SOURCE}>
      <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <Reveal>
          <SectionHeader id="about" label="About" title={`${about.headline[0]} ${about.headline[1]}`} />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted md:text-lg">
            {about.intro.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-3">
            {about.facts.map((f) => (
              <div key={f.label} className="rounded-xl border border-line bg-panel px-4 py-3">
                <dt className="text-xs font-medium tracking-wide text-muted uppercase">{f.label}</dt>
                <dd className="mt-1 text-base font-semibold text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {about.cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 80} className="h-full">
              <div className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-line bg-panel p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo/40 hover:shadow-lg hover:shadow-indigo/10">
                <IconBadge className="size-11 rounded-xl shadow-sm transition-transform group-hover:scale-110">
                  {icons[card.icon]}
                </IconBadge>
                <div>
                  <h3 className="text-lg font-semibold text-ink">{card.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{card.sub}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
