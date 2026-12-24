"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "../ui/Button";
import { Tag } from "../ui/Tag";
import { projects, shotAlt, type Project } from "@/lib/data";
import { ArrowIcon, host } from "./shared";

/** The case-study window and the enlarged screenshot. Downloaded the first time a visitor opens one. */
export function ProjectDialogs({ project, zoom, onCloseProject, onCloseZoom, onOpenImage }: {
  project: string | null;
  zoom: Slide | null;
  onCloseProject: () => void;
  onCloseZoom: () => void;
  onOpenImage: (src: string, label: string) => void;
}) {
  const p = project ? projects.find((x) => x.name === project && x.overview) : undefined;
  return createPortal(
    <>
      {p ? <ProjectModal p={p} onClose={onCloseProject} onOpenImage={onOpenImage} /> : null}
      {zoom ? <Lightbox zoom={zoom} onClose={onCloseZoom} /> : null}
    </>,
    document.body,
  );
}

function Lightbox({ zoom, onClose }: { zoom: Slide; onClose: () => void }) {
  return (
        <div className="lightbox" onClick={() => onClose()} role="dialog" aria-modal="true" aria-label={`Enlarged — ${zoom.label}`}>
          <button type="button" className="lightbox-close" aria-label="Close preview" title="Close preview" autoFocus onClick={() => onClose()}>
            <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
          <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={zoom.src} alt={zoom.label} title={zoom.label} className="lightbox-img" />
            <figcaption className="lightbox-cap">{zoom.label}</figcaption>
          </figure>
        </div>
  );
}

export type Slide = { src: string; label: string };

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
