"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { SectionHeader } from "../ui/SectionHeader";
import { Section } from "../ui/Section";
import { Button } from "../ui/Button";
import { Tag } from "../ui/Tag";
import { projects, shotAlt, type Project } from "@/lib/data";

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

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

function ImgIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} width={24} height={24} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 15l5-5 4 4 3-3 6 6" strokeLinecap="round" strokeLinejoin="round" /><circle cx="8.5" cy="8.5" r="1.5" />
    </svg>
  );
}
function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={15} height={15} aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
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

function Visual({ p, onOpen }: { p: Project; onOpen: (src: string, label: string) => void }) {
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
            onClick={() => onOpen(p.image!, shotAlt(p.name, "homepage"))}
            aria-label={`Enlarge ${p.name} homepage screenshot`}
            title={`Enlarge ${p.name} homepage screenshot`}
          >
            <Image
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

function Body({ p, index, onOpenOverview }: { p: Project; index: number; onOpenOverview: (p: Project) => void }) {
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
          <Button type="button" onClick={() => onOpenOverview(p)} aria-haspopup="dialog" title={`View ${p.name} case study`}>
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

type Slide = { src: string; label: string };

const labelNames: Record<string, string> = {
  menu: "Menu", listing: "Product listing", plp: "Product listing", product: "Product page",
  pdp: "Product page", cart: "Cart", checkout: "Checkout", builder: "Hamper builder",
  shop: "Shop", live: "Live shopping", social: "Social feed", profile: "Profile",
  orders: "My orders", referrals: "Referrals", chat: "Messages", combo: "Combos", catalog: "Catalog",
  wallet: "Wallet",
};
const prettyLabel = (l: string) => labelNames[l] ?? l.charAt(0).toUpperCase() + l.slice(1);

function Slider({ slides, alt, onOpen }: { slides: Slide[]; alt: string; onOpen: (src: string, label: string) => void }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const n = slides.length;

  // Scroll the snap track to a given slide (native smooth swipe target).
  const scrollTo = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = (idx + n) % n;
    track.scrollTo({ left: track.clientWidth * clamped, behavior: "smooth" });
  };

  // Derive the active slide from scroll position (drives dots + counter).
  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const idx = Math.round(track.scrollLeft / track.clientWidth);
    if (idx !== i) setI(idx);
  };

  if (n === 0) return null;
  return (
    <div className="macwin-slider">
      <div className="macwin-track" ref={trackRef} onScroll={onScroll}>
        {slides.map((s) => (
          <button
            key={s.src}
            type="button"
            className="macwin-slide-btn"
            onClick={() => onOpen(s.src, shotAlt(alt, s.label))}
            aria-label={`Enlarge: ${shotAlt(alt, s.label)}`}
            title={`Enlarge: ${shotAlt(alt, s.label)}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="macwin-slide" src={s.src} alt={shotAlt(alt, s.label)} title={shotAlt(alt, s.label)} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      <span className="macwin-label">{slides[i]?.label}</span>
      {n > 1 ? (
        <>
          <span className="macwin-count">{i + 1} / {n}</span>
          <button type="button" className="macwin-nav prev" aria-label="Previous image" title="Previous image" onClick={() => scrollTo(i - 1)}>
            <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" className="macwin-nav next" aria-label="Next image" title="Next image" onClick={() => scrollTo(i + 1)}>
            <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <div className="macwin-dots">
            {slides.map((s, d) => (
              <button key={d} type="button" className={`macwin-dot${d === i ? " active" : ""}`} aria-label={`Go to ${s.label}`} title={`Go to ${s.label}`} onClick={() => scrollTo(d)} />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

/** Before/after load times as bars drawn to scale. */
function LoadBars({ before, after, metric }: { before: string; after: string; metric: string }) {
  const max = parseFloat(before);
  const rows = [
    { label: "Before", value: before, bar: "bg-ink/20" },
    { label: "After", value: after, bar: "bg-indigo" },
  ];
  return (
    <div className="mt-5">
      <dl className="grid gap-2">
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-[3.5rem_1fr_2rem] items-center gap-3 text-sm">
            <dt className="text-muted">{r.label}</dt>
            <dd className="contents">
              <span className={`h-3 rounded-sm ${r.bar}`} style={{ width: `${(parseFloat(r.value) / max) * 100}%` }} aria-hidden="true" />
              <span className="font-mono font-medium text-ink">{r.value}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-muted">{metric}</p>
    </div>
  );
}

function ProjectModal({ p, onClose, onOpenImage }: { p: Project; onClose: () => void; onOpenImage: (src: string, label: string) => void }) {
  const o = p.overview!;
  const winRef = useRef<HTMLDivElement>(null);
  const gallery: Slide[] = [
    ...(p.image ? [{ src: p.image, label: "Homepage" }] : []),
    ...p.shots.flatMap((s) => (s.src ? [{ src: s.src, label: prettyLabel(s.label) }] : [])),
  ];

  // Move focus into the dialog on open and keep Tab within it.
  useEffect(() => {
    const win = winRef.current;
    if (!win) return;
    const focusables = () =>
      Array.from(win.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,textarea,[tabindex]:not([tabindex="-1"])'));
    focusables()[0]?.focus();
    const onTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    win.addEventListener("keydown", onTab);
    return () => win.removeEventListener("keydown", onTab);
  }, []);

  return (
    <div className="macwin-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={`${p.name} — project overview`}>
      <div className="macwin" ref={winRef} onClick={(e) => e.stopPropagation()}>
        {/* Title bar with macOS traffic lights */}
        <div className="macwin-bar">
          <div className="macwin-lights">
            <button type="button" className="macwin-light red" aria-label="Close overview" title="Close overview" onClick={onClose}>
              <svg viewBox="0 0 12 12" width={8} height={8} aria-hidden="true"><path d="M3 3l6 6M9 3l-6 6" stroke="rgba(0,0,0,.55)" strokeWidth={1.4} strokeLinecap="round" /></svg>
            </button>
            <span className="macwin-light yellow" aria-hidden="true" />
            <span className="macwin-light green" aria-hidden="true" />
          </div>
          <div className="macwin-title">{host(p.url)}</div>
          <a href={p.url} target="_blank" rel="noreferrer" className="macwin-open" aria-label="Open live site in new tab" title="Open live site in new tab">
            Open <ArrowIcon />
          </a>
        </div>

        {/* Scrollable window body */}
        <div className="macwin-body">
          <Slider key={p.name} slides={gallery} alt={p.name} onOpen={onOpenImage} />

          <div className="macwin-content">
            <p className="font-mono text-[11.5px] tracking-[0.12em] text-indigo uppercase">
              {p.category} <span className="text-muted">/ {p.kind}</span>
            </p>
            <h3 className="mt-2 text-3xl font-bold tracking-tight text-title md:text-4xl">{p.name}</h3>
            <p className="mt-4 leading-relaxed text-muted">{o.summary}</p>

            {/* Meta row */}
            <dl className="mt-7 grid gap-4 sm:grid-cols-3">
              {[
                { k: "Role", v: o.role },
                { k: "Timeline", v: o.timeline },
                { k: "Platform", v: o.platform },
              ].map((m) => (
                <div key={m.k} className="rounded-2xl border border-line bg-panel-strong p-4">
                  <dt className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">{m.k}</dt>
                  <dd className="mt-1.5 text-sm text-ink">{m.v}</dd>
                </div>
              ))}
            </dl>

            {o.deepDive ? (
              <section className="mt-9 border-t border-ink/80 pt-6" aria-label={o.deepDive.title}>
                <h4 className="text-xl font-semibold tracking-tight text-title md:text-2xl">{o.deepDive.title}</h4>
                <LoadBars before={o.deepDive.before} after={o.deepDive.after} metric={o.deepDive.metric} />
                <dl className="mt-6 grid gap-5">
                  {o.deepDive.steps.map((s) => (
                    <div key={s.title} className="grid gap-x-6 gap-y-1 sm:grid-cols-[6rem_1fr]">
                      <dt className="font-semibold text-ink">{s.title}</dt>
                      <dd className="leading-relaxed text-muted">{s.body}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}

            {/* Highlights */}
            <h4 className="mt-9 text-sm font-semibold tracking-[0.16em] text-muted uppercase">Highlights</h4>
            <ul className="mt-4 grid gap-3">
              {o.highlights.map((h) => (
                <li key={h} className="flex gap-3 leading-relaxed text-ink/90">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-indigo" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>

            {/* Features */}
            <h4 className="mt-9 text-sm font-semibold tracking-[0.16em] text-muted uppercase">Key features</h4>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {o.features.map((f) => (
                <div key={f.title} className="rounded-2xl border border-line bg-panel p-5">
                  <p className="font-semibold text-ink">{f.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.body}</p>
                </div>
              ))}
            </div>

            {/* Stack */}
            <h4 className="mt-9 text-sm font-semibold tracking-[0.16em] text-muted uppercase">Stack</h4>
            <ul className="mt-4 flex flex-wrap gap-2">
              {o.stack.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-3 border-t border-line pt-7">
              <Button href={p.url} target="_blank" rel="noreferrer" title={`Open ${p.name} live site in a new tab`}>
                Visit live site<span className="sr-only">: {p.name}</span>
                <ArrowIcon />
              </Button>
              <Button type="button" variant="outline" onClick={onClose} title="Close case study">
                Close
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [zoom, setZoom] = useState<Slide | null>(null);
  const [active, setActive] = useState<Project | null>(null);
  const [mounted, setMounted] = useState(false);
  const openZoom = (src: string, label: string) => setZoom({ src, label });
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => setMounted(true), []);

  // Remember what was focused before any overlay opened, and restore it on close.
  useEffect(() => {
    if (active || zoom) {
      if (!restoreRef.current) restoreRef.current = document.activeElement as HTMLElement;
    } else if (restoreRef.current) {
      restoreRef.current.focus?.();
      restoreRef.current = null;
    }
  }, [active, zoom]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Close the topmost layer first: lightbox, then the modal.
      if (zoom) setZoom(null);
      else if (active) setActive(null);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [zoom, active]);

  // Lock body scroll while the overview window or the lightbox is open.
  useEffect(() => {
    if (!active && !zoom) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [active, zoom]);

  return (
    <Section id="projects" source={SOURCE}>
      <SectionHeader
        source={SOURCE}
        title="Projects I've worked on."
        subtitle="Production commerce platforms I've built at 3Embed — a live US marketplace, B2B gifting and social + live commerce. Open any project for the full case study."
      />
      {/* Mobile: full-bleed swipe carousel. md+: stacked rows. */}
      <div className="mt-12 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 md:mx-0 md:flex-col md:gap-7 md:overflow-visible md:px-0 md:pb-0">
          {projects.map((p, i) => {
            const reversed = i % 2 === 1;
            return (
              <div key={p.name} className="w-[86%] shrink-0 snap-center sm:w-[70%] md:w-auto md:shrink-0 md:basis-auto">
                <article className="group grid h-full overflow-hidden rounded-3xl border border-line bg-panel transition-colors hover:border-indigo/40 md:grid-cols-2">
                  <div className={reversed ? "md:order-2" : ""}>
                    <Visual p={p} onOpen={openZoom} />
                  </div>
                  <Body p={p} index={i} onOpenOverview={setActive} />
                </article>
              </div>
            );
          })}
        </div>

      {active && mounted
        ? createPortal(<ProjectModal p={active} onClose={() => setActive(null)} onOpenImage={openZoom} />, document.body)
        : null}

      {zoom && mounted
        ? createPortal(
        <div className="lightbox" onClick={() => setZoom(null)} role="dialog" aria-modal="true" aria-label={`Enlarged — ${zoom.label}`}>
          <button type="button" className="lightbox-close" aria-label="Close preview" title="Close preview" autoFocus onClick={() => setZoom(null)}>
            <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
          <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={zoom.src} alt={zoom.label} title={zoom.label} className="lightbox-img" />
            <figcaption className="lightbox-cap">{zoom.label}</figcaption>
          </figure>
        </div>,
            document.body,
          )
        : null}
    </Section>
  );
}
