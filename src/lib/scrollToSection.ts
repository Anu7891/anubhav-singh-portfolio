let current: AbortController | null = null;

/**
 * Smooth-scrolls to a section and lands on it exactly. Off-screen sections only
 * have an estimated height (.lazy-section), so they get their real one first,
 * and the landing spot is checked once more when the scroll ends.
 */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;

  current?.abort();
  const { signal } = (current = new AbortController());
  // The visitor scrolling by themselves always wins.
  for (const e of ["wheel", "touchstart", "keydown"]) addEventListener(e, () => current?.abort(), { signal, passive: true });

  document.documentElement.classList.add("all-sections");
  void el.offsetTop; // lays the sections out now, which also requests any font they still need

  const go = () => {
    if (signal.aborted) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    addEventListener(
      "scrollend",
      () => {
        const gap = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        if (Math.abs(el.getBoundingClientRect().top - gap) > 2) el.scrollIntoView({ block: "start" });
        current?.abort();
      },
      { signal, once: true },
    );
  };
  // Usually instant; a slow font holds the jump back by a quarter of a second at most.
  void Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 250))]).then(() => requestAnimationFrame(go));
  return true;
}
