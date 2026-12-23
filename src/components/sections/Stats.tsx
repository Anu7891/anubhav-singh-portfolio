"use client";

import { useEffect, useRef, useState } from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { IconBadge } from "../ui/IconBadge";
import { stats, achievements } from "@/lib/data";

const SOURCE = "src/components/sections/Stats.tsx";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);
  const started = useRef(false);
  const decimals = Number.isInteger(value) ? 0 : 1;
  const fmt = (n: number) =>
    n.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        const t0 = performance.now();
        const duration = 1400;
        const step = (t: number) => {
          const p = Math.min((t - t0) / duration, 1);
          setDisplay(value * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="text-5xl font-bold tracking-tight text-ink md:text-6xl">
      {fmt(display)}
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
      <SectionHeader source={SOURCE} title="Results, in numbers." />
      {/* Counters */}
      <div className="mt-12 grid grid-cols-2 gap-10 rounded-3xl border border-line bg-panel px-8 py-8 lg:grid-cols-4">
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
