"use client";

import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { scrollToSection } from "@/lib/scrollToSection";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { closePalette, setInspecting } from "@/lib/store/uiSlice";

type Action = { label: string; hint: string; run: () => void };

export function CommandPalette() {
  // Open state lives in Redux; the ⌘K shortcut is handled in DeferredWidgets.
  const dispatch = useAppDispatch();
  const open = useAppSelector((s) => s.ui.paletteOpen);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const actions: Action[] = [
    ...navLinks.map((l) => ({
      label: `Go to ${l.label}`,
      hint: "Section",
      run: () => scrollToSection(l.href.slice(1)),
    })),
    {
      label: "Copy email address",
      hint: site.email,
      run: () => navigator.clipboard.writeText(site.email),
    },
    ...(matchMedia("(hover: hover) and (pointer: fine)").matches
      ? [{ label: "Inspect this site", hint: "See the component behind each part", run: () => dispatch(setInspecting(true)) }]
      : []),
    { label: "View source code", hint: "This site's repo", run: () => window.open(site.repo) },
    { label: "Open GitHub", hint: site.githubHandle, run: () => window.open(site.github) },
    { label: "Open LinkedIn", hint: site.linkedinHandle, run: () => window.open(site.linkedin) },
    { label: "Download résumé", hint: "PDF", run: () => window.open(site.resumeUrl) },
    ...(site.showSideBuilds
      ? [{ label: "Try Invoice App demo", hint: "Live side build", run: () => window.open("https://invoice-react-app-three.vercel.app/?demo") }]
      : []),
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase()),
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dispatch(closePalette());
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open, dispatch]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[18vh] backdrop-blur-sm"
      onClick={() => dispatch(closePalette())}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a command…"
          className="w-full border-b border-line bg-transparent px-5 py-4 text-[15px] text-ink outline-none placeholder:text-muted"
        />
        <ul className="max-h-72 overflow-y-auto p-2">
          {filtered.map((a) => (
            <li key={a.label}>
              <button
                onClick={() => {
                  a.run();
                  dispatch(closePalette());
                }}
                className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-sm text-ink transition-colors hover:bg-panel-strong"
              >
                {a.label}
                <span className="text-xs text-muted">{a.hint}</span>
              </button>
            </li>
          ))}
          {filtered.length === 0 ? (
            <li className="px-4 py-6 text-center text-sm text-muted">No results.</li>
          ) : null}
        </ul>
      </div>
    </div>
  );
}
