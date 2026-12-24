"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const loadDialogs = () => import("./ProjectDialogs");
const ProjectDialogs = dynamic(() => loadDialogs().then((m) => m.ProjectDialogs), { ssr: false });

const TRIGGER = "[data-project-open], [data-zoom]";
const trigger = (e: Event) => (e.target as Element).closest?.<HTMLElement>(TRIGGER);

/**
 * Opens project case studies and screenshots. The cards are plain server HTML;
 * this listens for clicks on them, so their code stays out of the first load.
 */
export function ProjectOverlays() {
  const [zoom, setZoom] = useState<{ src: string; label: string } | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = trigger(e);
      if (!el) return;
      if (el.dataset.zoom) setZoom({ src: el.dataset.zoom, label: el.dataset.zoomLabel ?? "" });
      else setActive(el.dataset.projectOpen ?? null);
    };
    // Start the download on hover or touch, so the window is ready by the click.
    const onIntent = (e: PointerEvent) => {
      if (trigger(e)) void loadDialogs();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("pointerover", onIntent, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerover", onIntent);
    };
  }, []);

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

  if (!active && !zoom) return null;
  return (
    <ProjectDialogs
      project={active}
      zoom={zoom}
      onCloseProject={() => setActive(null)}
      onCloseZoom={() => setZoom(null)}
      onOpenImage={(src, label) => setZoom({ src, label })}
    />
  );
}
