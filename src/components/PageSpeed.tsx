"use client";

import { useEffect, useState } from "react";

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
      const entry = list.getEntries().filter((e) => lcp || e.name === "first-contentful-paint").pop();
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
    <div data-source="src/components/PageSpeed.tsx" className="flex items-baseline justify-between gap-6 border-b border-line py-4">
      <dt className="text-sm text-muted">This page, just now</dt>
      <dd className="text-right">
        <span className="block font-mono text-xl font-medium tracking-tight text-indigo tabular-nums">
          {ms !== null ? `${(ms / 1000).toFixed(2)}s` : missing ? "Not available" : "Measuring"}
        </span>
        <span className="block text-xs text-muted">{metric} in your browser</span>
      </dd>
    </div>
  );
}
