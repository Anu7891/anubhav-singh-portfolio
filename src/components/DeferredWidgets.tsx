"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { togglePalette } from "@/lib/store/uiSlice";

// Floating extras (chat, colour picker, ⌘K palette, back-to-top) aren't needed for
// the first paint. They load once the browser is idle, on the first tap, or as soon
// as something opens them through the Redux store — keeping initial JS small.
const ChatBot = dynamic(() => import("./ChatBot").then((m) => m.ChatBot), { ssr: false });
const ThemeCustomizer = dynamic(() => import("./ThemeCustomizer").then((m) => m.ThemeCustomizer), { ssr: false });
const CommandPalette = dynamic(() => import("./CommandPalette").then((m) => m.CommandPalette), { ssr: false });
const BackToTop = dynamic(() => import("./BackToTop").then((m) => m.BackToTop), { ssr: false });
const Inspector = dynamic(() => import("./Inspector").then((m) => m.Inspector), { ssr: false });
const CursorRing = dynamic(() => import("./CursorRing").then((m) => m.CursorRing), { ssr: false });

export function DeferredWidgets() {
  const dispatch = useAppDispatch();
  const wanted = useAppSelector((s) => s.ui.paletteOpen || s.ui.chatOpen);
  const [idle, setIdle] = useState(false);
  const ready = idle || wanted;

  // ⌘K / Ctrl+K toggles the palette from anywhere — the state is in Redux, so
  // it works even before the palette's code has loaded.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        dispatch(togglePalette());
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [dispatch]);

  useEffect(() => {
    if (ready) return;
    const load = () => setIdle(true);
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const id = w.requestIdleCallback ? w.requestIdleCallback(load, { timeout: 3000 }) : window.setTimeout(load, 1500);
    addEventListener("pointerdown", load, { once: true, passive: true });
    return () => {
      if (w.cancelIdleCallback) w.cancelIdleCallback(id);
      else clearTimeout(id);
      removeEventListener("pointerdown", load);
    };
  }, [ready]);

  if (!ready) return null;
  return (
    <>
      <CommandPalette />
      <BackToTop />
      <ThemeCustomizer />
      <ChatBot />
      <Inspector />
      <CursorRing />
    </>
  );
}
