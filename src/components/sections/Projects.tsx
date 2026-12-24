import type { CSSProperties } from "react";
import { Img } from "../ui/Img";
import { SectionHeader } from "../ui/SectionHeader";
import { Section } from "../ui/Section";
import { Button } from "../ui/Button";
import { Tag } from "../ui/Tag";
import { projects, shotAlt, type Project } from "@/lib/data";
import { ArrowIcon, host } from "../projects/shared";
import { ProjectOverlays } from "../projects/ProjectOverlays";

const SOURCE = "src/components/sections/Projects.tsx";

const tintA: Record<Project["tint"], string> = {
  indigo: "rgba(99,102,241,.2)",
  cyan: "rgba(34,211,238,.22)",
  violet: "rgba(168,85,247,.22)",
};
const tintB: Record<Project["tint"], string> = {
  indigo: "linear-gradient(160deg,#101a33,#0b0b18)",
  cyan: "linear-gradient(160deg,#0a2530,#0a0f18)",
  violet: "linear-gradient(160deg,#23103a,#0d0a18)",
};

function ImgIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} width={24} height={24} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 15l5-5 4 4 3-3 6 6" strokeLinecap="round" strokeLinejoin="round" /><circle cx="8.5" cy="8.5" r="1.5" />
    </svg>
  );
}
function ExpandIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={15} height={15} aria-hidden="true">
      <path d="M9 3H5a2 2 0 0 0-2 2v4M15 3h4a2 2 0 0 1 2 2v4M9 21H5a2 2 0 0 1-2-2v-4M15 21h4a2 2 0 0 0 2-2v-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Visual({ p }: { p: Project }) {
  return (
    <div className="proj-visual h-full" style={{ "--tint-a": tintA[p.tint], "--tint-b": tintB[p.tint] } as CSSProperties}>
      <div className="browser-frame">
        <div className="browser-bar">
          <span className="browser-dot" style={{ background: "#ff5f57" }} />
          <span className="browser-dot" style={{ background: "#febc2e" }} />
          <span className="browser-dot" style={{ background: "#28c840" }} />
          <span className="browser-url">{host(p.url)}</span>
        </div>
        {p.image ? (
          <button
            type="button"
            className="shot-btn"
            data-zoom={p.image}
            data-zoom-label={shotAlt(p.name, "homepage")}
            aria-label={`Enlarge ${p.name} homepage screenshot`}
            title={`Enlarge ${p.name} homepage screenshot`}
          >
            <Img
              className="shot-img"
              src={p.image}
              alt={shotAlt(p.name, "homepage")}
              title={shotAlt(p.name, "homepage")}
              width={1280}
              height={752}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </button>
        ) : (
          <div className="shot-ph">
            <span className="grid size-11 place-items-center rounded-xl border border-line bg-white/5">
              <ImgIcon />
            </span>
            <span className="text-[12.5px] text-muted">Add homepage screenshot</span>
            <span className="font-mono text-[10.5px] text-muted/70">{host(p.url)}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function Body({ p, index }: { p: Project; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <div className="flex flex-col justify-center p-5 sm:p-7 md:p-10">
      <p className="mb-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11.5px] tracking-[0.12em] text-indigo uppercase">
        <span className="rounded-md border border-line px-2 py-0.5 text-muted">{num}</span>
        {p.category} <span className="text-muted">/ {p.kind}</span>
      </p>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h3 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">{p.name}</h3>
        {p.live ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11.5px] font-medium text-emerald-500">
            <span className="relative flex size-1.5" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
            </span>
            Live in production
          </span>
        ) : null}
      </div>
      {p.overview?.role ? <p className="mt-1.5 text-sm text-muted">{p.overview.role}</p> : null}
      <p className={`mt-3 leading-relaxed text-muted ${p.impact?.length ? "line-clamp-2" : "line-clamp-3 md:line-clamp-none"}`}>{p.description}</p>
      {p.impact?.length ? (
        <div className="mt-4">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">What I built</p>
          <ul className="mt-2.5 grid gap-2">
            {p.impact.map((line) => (
              <li key={line} className="flex gap-2.5 text-[14.5px] leading-relaxed text-ink/90">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-indigo" aria-hidden="true" />
                {line}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <ul className="mt-4 flex flex-wrap gap-2">
        {p.tech.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {p.overview ? (
          <Button type="button" data-project-open={p.name} aria-haspopup="dialog" title={`View ${p.name} case study`}>
            View overview<span className="sr-only"> of {p.name}</span>
            <ExpandIcon />
          </Button>
        ) : null}
        <Button href={p.url} target="_blank" rel="noreferrer" variant={p.overview ? "outline" : "primary"} title={`Open ${p.name} live site in a new tab`}>
          Visit live site<span className="sr-only">: {p.name}</span>
          <ArrowIcon />
        </Button>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <Section id="projects" source={SOURCE}>
      <SectionHeader
        id="projects"
        label="Selected work"
        title="Projects I've worked on."
        subtitle="Production commerce platforms I've built at 3Embed — a live US marketplace, B2B gifting and social + live commerce. Open any project for the full case study."
      />
      {/* Mobile: full-bleed swipe carousel. md+: stacked rows. */}
      <div className="mt-8 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 md:mx-0 md:flex-col md:gap-7 md:overflow-visible md:px-0 md:pb-0">
          {projects.map((p, i) => {
            const reversed = i % 2 === 1;
            return (
              <div key={p.name} className="w-[86%] shrink-0 snap-center sm:w-[70%] md:w-auto md:shrink-0 md:basis-auto">
                <article data-tilt="3" className="group grid h-full overflow-hidden rounded-3xl border border-line bg-panel transition-colors hover:border-indigo/40 md:grid-cols-2">
                  <div className={reversed ? "md:order-2" : ""}>
                    <Visual p={p} />
                  </div>
                  <Body p={p} index={i} />
                </article>
              </div>
            );
          })}
        </div>

      <ProjectOverlays />
    </Section>
  );
}
