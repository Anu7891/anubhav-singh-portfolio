"use client";

import { useEffect, useState } from "react";

/** Paints made after the tab was first hidden don't count: a background tab waits, however fast the page is. */
const firstHidden = () => {
  const hidden = performance.getEntriesByType("visibility-state").find((e) => e.name === "hidden");
  return hidden?.startTime ?? (document.visibilityState === "hidden" ? 0 : Infinity);
};

/**
 * This page's own Largest Contentful Paint, measured in the visitor's browser.
 * Falls back to First Contentful Paint where LCP isn't supported.
 */
export function PageSpeed() {
  const [ms, setMs] = useState<number | null>(null);
  const [metric, setMetric] = useState("Largest Contentful Paint");
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const lcp = PerformanceObserver.supportedEntryTypes?.includes("largest-contentful-paint");
    if (!lcp) setMetric("First Contentful Paint");
    const observer = new PerformanceObserver((list) => {
      const hiddenAt = firstHidden();
      const entry = list
        .getEntries()
        .filter((e) => (lcp || e.name === "first-contentful-paint") && e.startTime < hiddenAt)
        .pop();
      if (entry) setMs(entry.startTime);
    });
    observer.observe({ type: lcp ? "largest-contentful-paint" : "paint", buffered: true });
    const timer = setTimeout(() => setMissing(true), 5000);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div data-source="src/components/PageSpeed.tsx" className="border-b border-line py-4">
      <dt className="text-sm text-muted">This page, just now</dt>
      <dd className="mt-1">
        <span className="block font-mono text-lg font-medium lg:text-base xl:text-[17px] tracking-tight text-indigo tabular-nums">
          {ms !== null ? `${(ms / 1000).toFixed(2)}s` : missing ? "Not available" : "Measuring"}
        </span>
        <span className="mt-0.5 block text-xs text-muted">
          {process.env.NODE_ENV === "development" ? "Dev server: much slower than the live site" : `${metric} in your browser`}
        </span>
      </dd>
    </div>
  );
}
