"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { site } from "@/lib/data";

const RESUME_FILE = "Anubhav_Singh_Frontend_Engineer_Resume.pdf";
// Hide Chrome's built-in PDF toolbar/side panel for a cleaner preview.
const RESUME_SRC = `${site.resumeUrl}#toolbar=0&navpanes=0&view=FitH`;

export function ResumeButton() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const winRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => setMounted(true), []);

  // Escape closes; lock body scroll; move focus into the dialog and trap Tab.
  useEffect(() => {
    if (!open) return;
    restoreRef.current = document.activeElement as HTMLElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const win = winRef.current;
    const focusables = () =>
      win
        ? Array.from(
            win.querySelectorAll<HTMLElement>(
              'a[href],button:not([disabled]),iframe,[tabindex]:not([tabindex="-1"])',
            ),
          )
        : [];
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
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
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      restoreRef.current?.focus?.();
    };
  }, [open]);

  // Mobile browsers can't reliably render a PDF inside an iframe, so on small
  // screens open it directly (native viewer / new tab) instead of the modal.
  const handleClick = () => {
    const isMobile =
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 640px)").matches;
    if (isMobile) {
      window.open(site.resumeUrl, "_blank", "noopener,noreferrer");
    } else {
      setOpen(true);
    }
  };

  return (
    <>
      <button data-source="src/components/ResumeButton.tsx"
        type="button"
        onClick={handleClick}
        title="Preview and download my resume (PDF)"
        aria-haspopup="dialog"
        className="flex h-12 items-center gap-2 rounded-lg border border-line bg-panel px-6 text-[15px] font-medium text-ink transition-colors hover:border-ink"
      >
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 2v8m0 0 3.5-3.5M8 10 4.5 6.5M3 13h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Resume
      </button>

      {open && mounted
        ? createPortal(
        <div
          className="macwin-backdrop"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Résumé preview"
          title="Résumé preview"
        >
          <div className="macwin resume-win" ref={winRef} onClick={(e) => e.stopPropagation()}>
            <div className="macwin-bar">
              <div className="macwin-lights">
                <button type="button" className="macwin-light red" aria-label="Close résumé" title="Close résumé" onClick={() => setOpen(false)}>
                  <svg viewBox="0 0 12 12" width={8} height={8} aria-hidden="true"><path d="M3 3l6 6M9 3l-6 6" stroke="rgba(0,0,0,.55)" strokeWidth={1.4} strokeLinecap="round" /></svg>
                </button>
                <span className="macwin-light yellow" aria-hidden="true" />
                <span className="macwin-light green" aria-hidden="true" />
              </div>
              <div className="macwin-title">{RESUME_FILE}</div>
              <div className="flex items-center gap-2">
                <a href={site.resumeUrl} download={RESUME_FILE} className="macwin-open" aria-label="Download résumé PDF" title="Download résumé PDF">
                  Download
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M8 2v8m0 0 3.5-3.5M8 10 4.5 6.5M3 13h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a href={site.resumeUrl} target="_blank" rel="noreferrer" className="macwin-open" aria-label="Open résumé in a new tab" title="Open résumé in a new tab">
                  Open
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M6 3h7v7M13 3 7 9M11 9v4H3V5h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <button type="button" onClick={() => setOpen(false)} className="macwin-open resume-close" aria-label="Close résumé">
                  Close
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="macwin-body resume-body">
              <iframe src={RESUME_SRC} title="Résumé preview" className="resume-frame" />
              <p className="resume-fallback">
                Can&apos;t see the résumé?{" "}
                <a href={site.resumeUrl} download={RESUME_FILE}>Download the PDF</a> or{" "}
                <a href={site.resumeUrl} target="_blank" rel="noreferrer">open it in a new tab</a>.
              </p>
            </div>
          </div>
        </div>,
            document.body,
          )
        : null}
    </>
  );
}
