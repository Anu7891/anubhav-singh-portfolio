"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { site } from "@/lib/site";

const loadWindow = () => import("./ResumeWindow");
const ResumeWindow = dynamic(() => loadWindow().then((m) => m.ResumeWindow), { ssr: false });

export function ResumeButton() {
  const [open, setOpen] = useState(false);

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
        onPointerEnter={() => void loadWindow()}
        title="Preview and download my resume (PDF)"
        aria-haspopup="dialog"
        className="flex h-12 items-center gap-2 rounded-lg border border-line bg-panel px-6 text-[15px] font-medium text-ink transition-colors hover:border-ink"
      >
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 2v8m0 0 3.5-3.5M8 10 4.5 6.5M3 13h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Resume
      </button>

      {open ? <ResumeWindow onClose={() => setOpen(false)} /> : null}
    </>
  );
}
