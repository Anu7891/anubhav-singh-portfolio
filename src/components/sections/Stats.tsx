import { SectionHeader } from "../ui/SectionHeader";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { IconBadge } from "../ui/IconBadge";
import { stats, achievements } from "@/lib/data";

const SOURCE = "src/components/sections/Stats.tsx";

// The real number is in the HTML; PageEffects counts it up when it scrolls into view.
function Counter({ value, suffix }: { value: number; suffix: string }) {
  return (
    <span className="text-5xl font-bold tracking-tight text-ink md:text-6xl">
      <span data-count={value}>{value}</span>
      <span className="text-cyan">{suffix}</span>
    </span>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} width={13} height={13} aria-hidden="true">
      <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Stats() {
  return (
    <Section id="achievements" source={SOURCE} ariaLabel="Achievements & impact">
      <SectionHeader id="achievements" label="Impact" title="Results, in numbers." />
      {/* Counters */}
      <div className="mt-8 grid grid-cols-2 gap-10 rounded-3xl border border-line bg-panel px-8 py-8 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <Counter value={stat.value} suffix={stat.suffix} />
            <p className="mt-3 text-xs font-semibold tracking-[0.18em] text-muted uppercase">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Key achievements */}
      <Reveal>
        <div className="mt-4 rounded-3xl border border-line bg-panel p-7 md:p-10">
          <h3 className="text-xl font-semibold tracking-tight text-title md:text-2xl">Key achievements</h3>
          <ul className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {achievements.map((a) => (
              <li key={a} className="flex gap-3 leading-relaxed text-ink/90">
                <IconBadge className="mt-0.5 size-6 shrink-0 rounded-full">
                  <CheckIcon />
                </IconBadge>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
