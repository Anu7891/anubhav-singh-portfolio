"use client";

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setInspecting } from "@/lib/store/uiSlice";
import { sourceUrl } from "@/lib/source";

type Hit = { path: string; top: number; left: number; width: number; height: number };

/**
 * Inspect mode: hover the page to see which React component drew it, click to
 * read that file on GitHub. Components opt in with a `data-source` path.
 */
export function Inspector() {
  const inspecting = useAppSelector((s) => s.ui.inspecting);
  return inspecting ? <InspectorOverlay /> : null;
}

function InspectorOverlay() {
  const dispatch = useAppDispatch();
  const [hit, setHit] = useState<Hit | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.inspecting = "";
    let x = -1;
    let y = -1;

    const isControl = (el: Element | null) => !!el?.closest("[data-inspect-ui]");
    const find = (el: Element | null) => (isControl(el) ? null : el?.closest<HTMLElement>("[data-source]") ?? null);

    const update = () => {
      const el = x < 0 ? null : find(document.elementFromPoint(x, y));
      if (!el) return setHit(null);
      const { top, left, width, height } = el.getBoundingClientRect();
      setHit({ path: el.dataset.source!, top, left, width, height });
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      update();
    };
    // Runs before the page's own handlers, so links and buttons don't fire.
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      // detail === 0 is a keyboard press: leave keyboard users in control.
      if (isControl(target) || e.detail === 0) return;
      e.preventDefault();
      e.stopPropagation();
      const path = find(target)?.dataset.source;
      if (path) window.open(sourceUrl(path), "_blank", "noopener,noreferrer");
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && dispatch(setInspecting(false));

    const controller = new AbortController();
    const opts = { capture: true, signal: controller.signal };
    addEventListener("pointermove", onMove, opts);
    addEventListener("scroll", update, opts);
    addEventListener("resize", update, opts);
    addEventListener("click", onClick, opts);
    addEventListener("keydown", onKey, opts);
    return () => {
      controller.abort();
      delete root.dataset.inspecting;
    };
  }, [dispatch]);

  const file = hit?.path.split("/").pop() ?? "";
  // Above the component when there's room, otherwise pinned inside its top edge.
  const labelTop = hit ? (hit.top >= 34 ? hit.top - 30 : Math.max(hit.top, 0) + 6) : 0;

  return (
    <>
      {hit ? (
        <div aria-hidden="true">
          <div className="inspect-box" style={{ top: hit.top, left: hit.left, width: hit.width, height: hit.height }} />
          <div className="inspect-label" style={{ top: labelTop, left: Math.max(hit.left, 6) }}>
            <b>{`<${file.replace(".tsx", "")}>`}</b> {Math.round(hit.width)} × {Math.round(hit.height)}
          </div>
        </div>
      ) : null}
      <div data-inspect-ui className="inspect-bar">
        <p role="status" className="min-w-0 truncate">
          {hit ? hit.path : "Hover the page, then click to open its source"}
        </p>
        <button type="button" onClick={() => dispatch(setInspecting(false))}>
          Exit <kbd>Esc</kbd>
        </button>
      </div>
    </>
  );
}
