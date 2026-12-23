"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, summary, label, select, [role='button']";
const TEXT_FIELD = "input, textarea, [contenteditable='true']";
const FOLLOW = 0.2; // 0–1: how quickly the ring catches up with the pointer
const RIPPLE_GAP = 70; // px dragged between ripples

/**
 * A ring that trails the mouse pointer. It grows over links and buttons, tightens
 * while the button is held, and leaves circular ripples along a drag.
 * Decorative only: it never takes clicks, and stays off for touch and reduced motion.
 */
export function CursorRing() {
  const layerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const ring = ringRef.current;
    if (!layer || !ring) return;

    const allowed = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let x = 0, y = 0; // pointer
    let rx = 0, ry = 0; // ring
    let lastX = 0, lastY = 0; // last ripple
    let frame = 0;
    let lastTime = 0;
    let visible = false;
    let pressed = false;

    const draw = (now: number) => {
      // Scale by elapsed time so the speed is the same on 60Hz and 144Hz screens.
      const k = 1 - Math.pow(1 - FOLLOW, Math.min(now - lastTime, 50) / 16.7);
      lastTime = now;
      rx += (x - rx) * k;
      ry += (y - ry) * k;
      const settled = Math.hypot(x - rx, y - ry) < 0.1;
      if (settled) {
        rx = x;
        ry = y;
      }
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = settled ? 0 : requestAnimationFrame(draw);
    };

    const ripple = () => {
      const el = document.createElement("span");
      el.className = "cursor-ripple";
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.addEventListener("animationend", () => el.remove(), { once: true });
      layer.appendChild(el);
      lastX = x;
      lastY = y;
    };

    const release = () => {
      pressed = false;
      delete ring.dataset.pressed;
    };
    const hide = () => {
      visible = false;
      delete ring.dataset.visible;
    };

    const moveTo = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      // Pages inside an iframe (the résumé PDF) swallow mouse events, and text
      // fields need a clear caret, so the ring steps aside for both.
      if (target?.closest(`iframe, ${TEXT_FIELD}`)) return hide();

      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        // Appear at the pointer instead of flying in from the old position.
        visible = true;
        rx = x;
        ry = y;
        ring.dataset.visible = "";
      }
      ring.toggleAttribute("data-hover", !!target?.closest(INTERACTIVE));
      if (pressed && Math.hypot(x - lastX, y - lastY) > RIPPLE_GAP) ripple();
      if (!frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !allowed.matches) return hide();
      if (pressed && e.buttons === 0) release(); // released outside the window
      moveTo(e);
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || !allowed.matches) return;
      moveTo(e);
      if (!visible) return;
      pressed = true;
      ring.dataset.pressed = "";
      ripple();
    };
    // Dragging an image or link stops pointer events; dragover carries on instead.
    const onDragOver = (e: DragEvent) => {
      if (allowed.matches) moveTo(e);
    };
    const onBlur = () => {
      release();
      hide();
    };

    const controller = new AbortController();
    const opts = { passive: true, capture: true, signal: controller.signal };
    addEventListener("pointermove", onMove, opts);
    addEventListener("pointerover", onMove, opts);
    addEventListener("pointerdown", onDown, opts);
    addEventListener("pointerup", release, opts);
    addEventListener("dragover", onDragOver, opts);
    addEventListener("dragend", release, opts);
    addEventListener("blur", (e) => e.target === window && onBlur(), opts);
    document.documentElement.addEventListener("mouseleave", hide, { signal: controller.signal });

    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
      layer.querySelectorAll(".cursor-ripple").forEach((el) => el.remove());
    };
  }, []);

  return (
    <div ref={layerRef} className="cursor-layer" aria-hidden="true">
      <div ref={ringRef} className="cursor-ring">
        <span />
      </div>
    </div>
  );
}
