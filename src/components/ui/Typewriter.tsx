"use client";

import { useEffect, useRef } from "react";

/**
 * Types through the phrases, one after another. The first phrase is already in
 * the HTML, and typing starts a few seconds after load, so it never delays the page.
 * It writes to the text node directly, so nothing re-renders while typing.
 */
export function Typewriter({ phrases, className }: { phrases: readonly string[]; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || phrases.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let phrase = 0;
    let length = phrases[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      length += deleting ? -1 : 1;
      el.textContent = phrases[phrase].slice(0, length);
      let delay = deleting ? 40 : 80;
      if (deleting && length === 0) {
        deleting = false;
        phrase = (phrase + 1) % phrases.length;
        delay = 300;
      } else if (!deleting && length === phrases[phrase].length) {
        deleting = true;
        delay = 1800;
      }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 2500);
    return () => clearTimeout(timer);
  }, [phrases]);

  return (
    <span data-source="src/components/ui/Typewriter.tsx" className={className} aria-hidden="true">
      <span ref={ref}>{phrases[0]}</span>
      <span className="tw-caret" />
    </span>
  );
}
