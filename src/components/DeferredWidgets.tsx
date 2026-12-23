"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// Floating extras (chat, colour picker, ⌘K palette, back-to-top) aren't needed for
// the first paint. They load once the browser is idle or on the visitor's first
// interaction, which keeps the initial JavaScript small and the page responsive.
const ChatBot = dynamic(() => import("./ChatBot").then((m) => m.ChatBot), { ssr: false });
const ThemeCustomizer = dynamic(() => import("./ThemeCustomizer").then((m) => m.ThemeCustomizer), { ssr: false });
const CommandPalette = dynamic(() => import("./CommandPalette").then((m) => m.CommandPalette), { ssr: false });
const BackToTop = dynamic(() => import("./BackToTop").then((m) => m.BackToTop), { ssr: false });
const Inspector = dynamic(() => import("./Inspector").then((m) => m.Inspector), { ssr: false });
const CursorRing = dynamic(() => import("./CursorRing").then((m) => m.CursorRing), { ssr: false });

export function DeferredWidgets() {
  const [ready, setReady] = useState(false);
  const [paletteLive, setPaletteLive] = useState(false);
  const pendingPalette = useRef(false);

  // Load on idle or first tap.
  useEffect(() => {
    if (ready) return;
    const load = () => setReady(true);
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const idle = w.requestIdleCallback ? w.requestIdleCallback(load, { timeout: 3000 }) : window.setTimeout(load, 1500);
    addEventListener("pointerdown", load, { once: true, passive: true });
    return () => {
      if (w.cancelIdleCallback) w.cancelIdleCallback(idle);
      else clearTimeout(idle);
      removeEventListener("pointerdown", load);
    };
  }, [ready]);

  // Catch "open search" requests that arrive before the palette has loaded.
  useEffect(() => {
    if (paletteLive) return;
    const onPalette = () => {
      pendingPalette.current = true;
      setReady(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onPalette();
      }
    };
    addEventListener("clipboard:palette", onPalette);
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("clipboard:palette", onPalette);
      removeEventListener("keydown", onKey);
    };
  }, [paletteLive]);

  const onPaletteMounted = () => {
    setPaletteLive(true);
    if (pendingPalette.current) {
      pendingPalette.current = false;
      dispatchEvent(new CustomEvent("clipboard:palette"));
    }
  };

  if (!ready) return null;
  return (
    <>
      <CommandPalette onReady={onPaletteMounted} />
      <BackToTop />
      <ThemeCustomizer />
      <ChatBot />
      <Inspector />
      <CursorRing />
    </>
  );
}
