/**
 * One pointer handler for everything that turns toward the mouse. Mark an element
 * data-tilt="8" (max degrees); data-tilt-area on a parent makes the whole parent the
 * trigger. It only sets CSS variables: the look lives in globals.css under "3D".
 */
export function startTilt() {
  if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

  let el: HTMLElement | null = null;
  let box = { left: 0, top: 0, width: 1, height: 1 };
  let frame = 0;

  const release = () => {
    cancelAnimationFrame(frame);
    el?.classList.remove("is-tilting");
    el?.style.removeProperty("--rx");
    el?.style.removeProperty("--ry");
    el = null;
  };

  const onMove = (e: PointerEvent) => {
    const target = e.target instanceof Element ? e.target : null;
    const area = target?.closest<HTMLElement>("[data-tilt-area]") ?? target?.closest<HTMLElement>("[data-tilt]") ?? null;
    const next = area?.matches("[data-tilt]") ? area : (area?.querySelector<HTMLElement>("[data-tilt]") ?? null);
    if (next !== el) {
      release();
      if (!next || !area) return;
      el = next;
      // Measured once, before it turns, in page coordinates so scrolling doesn't matter.
      const r = area.getBoundingClientRect();
      box = { left: r.left + scrollX, top: r.top + scrollY, width: r.width, height: r.height };
    }
    if (!el) return;
    const card = el;
    const x = Math.min(Math.max((e.pageX - box.left) / box.width, 0), 1);
    const y = Math.min(Math.max((e.pageY - box.top) / box.height, 0), 1);
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const max = Number(card.dataset.tilt) || 6;
      card.classList.add("is-tilting");
      card.style.setProperty("--rx", `${((0.5 - y) * 2 * max).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${((x - 0.5) * 2 * max).toFixed(2)}deg`);
      card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    });
  };

  document.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", release);
  return () => {
    release();
    document.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", release);
  };
}
