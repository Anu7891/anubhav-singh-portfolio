import { Img } from "../ui/Img";
import { SectionHeader } from "../ui/SectionHeader";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { Tag } from "../ui/Tag";
import { sideBuilds, type SideBuild } from "@/lib/data";

const SOURCE = "src/components/sections/SideBuilds.tsx";
const MAX_TAGS = 3;

const statusStyle: Record<SideBuild["status"], string> = {
  Live: "border-emerald-500/30 bg-emerald-500/10 text-emerald-600",
  "Coming soon": "border-amber-500/30 bg-amber-500/10 text-amber-600",
};

/* Small drawn previews for builds without screenshots — honest sketches of what the app does. */
function KanbanPreview() {
  const cols = [
    { title: "To do", cards: [70, 52] },
    { title: "In progress", cards: [60] },
    { title: "Done", cards: [80, 45, 62] },
  ];
  return (
    <div className="grid h-full grid-cols-3 gap-2 p-4" aria-hidden="true">
      {cols.map((c, ci) => (
        <div key={c.title} className="flex flex-col gap-2 rounded-lg border border-line bg-panel p-2">
          <p className="text-[10px] font-semibold tracking-wide text-muted uppercase">{c.title}</p>
          {c.cards.map((w, i) => (
            <div
              key={i}
              className={`rounded-md border border-line bg-bg p-2 shadow-sm ${ci === 1 ? "rotate-[-3deg] ring-1 ring-indigo/50" : ""}`}
            >
              <div className="h-1.5 rounded-full bg-ink/25" style={{ width: `${w}%` }} />
              <div className="mt-1.5 flex items-center gap-1">
                <span className={`size-1.5 rounded-full ${i % 2 ? "bg-cyan" : "bg-indigo"}`} />
                <div className="h-1 w-1/3 rounded-full bg-ink/10" />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Preview({ build }: { build: SideBuild }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden border-b lg:aspect-[4/3] border-line bg-gradient-to-br from-indigo/10 via-transparent to-cyan/10">
      {build.preview === "image" && build.image ? (
        <Img
          src={build.image}
          alt={`${build.name} screenshot`}
          fill
          sizes="(min-width: 1152px) 370px, (min-width: 1024px) 33vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <KanbanPreview />
      )}
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SideBuilds() {
  return (
    <Section id="builds" source={SOURCE}>
      <SectionHeader
        id="builds"
        label="Side builds"
        title="Things I build after work."
        subtitle="Personal projects where I own everything — product, frontend, backend and deploy."
      />
      <div className="mt-8 grid grid-cols-1 items-start gap-5 lg:grid-cols-3">
        {sideBuilds.map((b, i) => (
          <Reveal key={b.name} delay={i * 90} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel transition duration-300 hover:-translate-y-1 hover:border-indigo/40 hover:shadow-lg hover:shadow-indigo/10">
              <Preview build={b} />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-ink">{b.name}</h3>
                  <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusStyle[b.status]}`}>
                    {b.status === "Live" ? "● " : ""}
                    {b.status}
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 min-h-[2lh] text-sm font-medium text-indigo group-has-[details[open]]:line-clamp-none">
                  {b.why}
                </p>
                <p className="mt-2 line-clamp-2 min-h-[2lh] text-sm leading-relaxed text-muted group-has-[details[open]]:line-clamp-none">
                  {b.description}
                </p>
                <details className="group/more mt-3">
                  <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-sm font-semibold text-indigo hover:underline [&::-webkit-details-marker]:hidden">
                    <span className="group-open/more:hidden">View all</span>
                    <span className="hidden group-open/more:inline">Show less</span>
                    <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" className="transition-transform group-open/more:rotate-180">
                      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </summary>
                  <ul className="mt-3 space-y-2">
                    {b.points.map((pt) => (
                      <li key={pt} className="flex gap-2 text-sm leading-relaxed text-ink/85">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-indigo" aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </details>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${b.name} tech stack`}>
                  {b.stack.map((t, i) => (
                    <Tag key={t} className={i >= MAX_TAGS ? "hidden group-has-[details[open]]:block" : ""}>
                      {t}
                    </Tag>
                  ))}
                  {b.stack.length > MAX_TAGS ? (
                    <li className="rounded-md px-1.5 py-1 font-mono text-xs text-muted group-has-[details[open]]:hidden">
                      +{b.stack.length - MAX_TAGS}
                    </li>
                  ) : null}
                </ul>
                <div className="mt-auto flex flex-nowrap gap-2 pt-6">
                  {b.live ? (
                    <a
                      href={b.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold"
                    >
                      {b.liveLabel ?? "Try live demo"} <ArrowIcon />
                    </a>
                  ) : (
                    <span
                      className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-dashed border-line px-4 py-2 text-sm font-semibold text-muted"
                      aria-disabled="true"
                    >
                      Live demo coming soon
                    </span>
                  )}
                  {b.repo ? (
                    <a
                      href={b.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold"
                    >
                      View code <ArrowIcon />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
