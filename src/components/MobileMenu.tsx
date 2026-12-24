"use client";

import { navLinks, site } from "@/lib/site";
import { StatusPill } from "./StatusPill";

/** The phone and tablet menu that drops down from the nav bar. */
export function MobileMenu({ activeId, onClose }: { activeId: string; onClose: () => void }) {
  return (
    <>
      <button
        type="button"
        aria-label="Close menu" title="Close menu"
        tabIndex={-1}
        className="fixed inset-0 -z-10 cursor-default bg-black/20 backdrop-blur-[2px] lg:hidden"
        onClick={onClose}
      />
      <div
        id="mobile-menu"
        className="mx-auto mt-2 max-w-[69rem] animate-fade-in rounded-3xl border border-line bg-bg/95 p-2 shadow-2xl backdrop-blur-xl lg:hidden"
      >
        <ul className="grid">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                title={`Go to ${link.label}`}
                onClick={onClose}
                className={`flex min-h-12 items-center justify-between rounded-2xl px-4 text-[15px] transition-colors hover:bg-panel-strong ${
                  activeId === link.href.slice(1) ? "bg-panel-strong font-medium text-ink" : "text-ink/85"
                }`}
              >
                {link.label}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-muted">
                  <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
        <StatusPill className="mx-2 mb-2 w-fit" />
        <div className="mt-1 grid grid-cols-2 gap-2 border-t border-line p-2 pt-3">
          <a
            href={site.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 items-center justify-center rounded-full bg-ink text-sm font-medium text-bg"
          >
            Resume
          </a>
          <a
            href={`mailto:${site.email}`}
            className="flex min-h-11 items-center justify-center rounded-full border border-line text-sm font-medium text-ink"
          >
            Email me
          </a>
        </div>
      </div>
    </>
  );
}
