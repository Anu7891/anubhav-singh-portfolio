"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { scrollToSection } from "@/lib/scrollToSection";
import { navLinks, site } from "@/lib/site";

// Downloaded when first needed: on tap, or with the other widgets.
const loadMenu = () => import("./MobileMenu");
const MobileMenu = dynamic(() => loadMenu().then((m) => m.MobileMenu), { ssr: false });

export function Nav() {
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  // Highlight the nav link of the section currently on screen.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Mobile menu: close on Escape, and keep the page from scrolling behind it.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    const saved = (localStorage.getItem("theme") as "dark" | "light") || "light";
    setTheme(saved);
    document.documentElement.dataset.theme = saved;
  }, []);

  // Smooth-scroll in-page links without leaving a #hash in the URL.
  // The skip-link (sr-only) keeps its native behaviour for accessibility.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a || a.classList.contains("sr-only")) return;
      const href = a.getAttribute("href") || "";
      if (href.length < 2) return;
      if (!scrollToSection(href.slice(1))) return;
      e.preventDefault();
      history.replaceState(null, "", location.pathname + location.search);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  };

  return (
    <header data-source="src/components/Nav.tsx" className="fixed inset-x-0 top-4 z-40 px-4 sm:px-6">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-1 focus:z-50 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-bg"
      >
        Skip to content
      </a>
      <nav
        aria-label="Primary"
        title="Primary"
        className="mx-auto flex h-14 max-w-[69rem] items-center justify-between rounded-full border border-line bg-bg/85 px-3 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.18)] backdrop-blur-xl"
      >
        <a href="#main" title="Back to top" className="flex min-h-11 items-center gap-2.5 pl-1">
          <span className="flex size-9 items-center justify-center rounded-full bg-ink text-xs font-bold text-bg" aria-hidden="true">
            {site.initials}
          </span>
          <span className="truncate text-[15px] font-semibold text-ink">{site.name}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                title={`Go to ${link.label}`}
                aria-current={activeId === link.href.slice(1) ? "true" : undefined}
                className={`rounded-full px-3 py-2 text-sm transition-colors hover:bg-panel-strong hover:text-ink ${
                  activeId === link.href.slice(1) ? "bg-panel-strong text-ink" : "text-muted"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* Battery, Wi-Fi and time. Filled in by Widgets after the first paint; its space is kept from the start. */}
          <div id="nav-status" className="nav-status" />
          {/* Hover tool, so it only shows on devices with a mouse. */}
          <button
            type="button"
            data-inspect-ui
            data-ui="inspect"
            aria-pressed={false}
            title="See the React component behind each part of this page"
            className="hidden items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 text-sm text-muted transition-colors hover:text-ink aria-pressed:border-indigo aria-pressed:bg-indigo/10 aria-pressed:text-indigo lg:pointer-fine:flex"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M20 10V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M12 12l8 3-3.5 1.5L15 20l-3-8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Inspect
          </button>
          <button
            type="button"
            data-ui="palette"
            title="Search the site (Ctrl+K)"
            aria-haspopup="dialog"
            className="hidden items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 text-sm text-muted transition-colors hover:text-ink md:flex"
          >
            Search
            <kbd className="rounded bg-panel-strong px-1.5 py-0.5 text-[11px] font-medium">⌘K</kbd>
          </button>
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="flex size-10 items-center justify-center rounded-full border border-line bg-panel text-ink transition-colors hover:border-indigo/50"
          >
            {theme === "dark" ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
          <button
            type="button"
            onPointerDown={() => void loadMenu()}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            title={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="flex size-10 items-center justify-center rounded-full border border-line bg-panel text-ink transition-colors hover:border-indigo/50 lg:hidden"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen ? <MobileMenu activeId={activeId} onClose={() => setMenuOpen(false)} /> : null}
    </header>
  );
}
