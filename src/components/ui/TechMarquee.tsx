import { techs } from "./techIcons";

export function TechMarquee() {
  // Duplicated once so the -50% translate loops seamlessly.
  const row = [...techs, ...techs];
  return (
    <div data-source="src/components/ui/TechMarquee.tsx" className="tech-marquee" role="list" aria-label="Tech stack">
      <div className="tech-track">
        {row.map((t, i) => (
          <div key={`${t.name}-${i}`} className="tech-tile" role="listitem" title={t.name} aria-hidden={i >= techs.length}>
            {t.svg}
          </div>
        ))}
      </div>
    </div>
  );
}
