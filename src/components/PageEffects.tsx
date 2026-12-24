"use client";

import { useEffect, useRef } from "react";

/** Small page-wide effects in one place: scroll progress bar, fade-ins (.reveal) and count-ups ([data-count]). */
export function PageEffects() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    if (scrollY > 0) onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const reveals = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-visible");
          reveals.unobserve(e.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => reveals.observe(el));

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const counts = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          counts.unobserve(e.target);
          const value = Number((e.target as HTMLElement).dataset.count);
          const t0 = performance.now();
          const step = (t: number) => {
            const p = Math.min(Math.max(t - t0, 0) / 1400, 1);
            e.target.textContent = String(Math.round(value * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.4 },
    );
    if (!still) document.querySelectorAll("[data-count]").forEach((el) => counts.observe(el));
    return () => {
      reveals.disconnect();
      counts.disconnect();
    };
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-50 h-0.5" aria-hidden="true">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-indigo" />
    </div>
  );
}
