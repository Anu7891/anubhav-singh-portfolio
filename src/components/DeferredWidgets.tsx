"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { requestUI, type UIAction } from "@/lib/uiBus";

// Redux and everything that floats (chat, colour picker, palette, booking, status pill…)
// is one separate download, so none of it slows the first paint.
const Widgets = dynamic(() => import("./Widgets").then((m) => m.Widgets), { ssr: false });

export function DeferredWidgets() {
  const [ready, setReady] = useState(false);

  // Buttons marked data-ui and Ctrl+K work from the start; a request made early
  // is kept until the widgets have loaded.
  useEffect(() => {
    const open = (action: UIAction) => {
      setReady(true);
      requestUI(action);
    };
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>("[data-ui]");
      if (el) open(el.dataset.ui as UIAction);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open("palette");
      }
    };
    document.addEventListener("click", onClick);
    addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      removeEventListener("keydown", onKey);
    };
  }, []);

  // The first sign of a real visitor loads them; otherwise they wait until the page has settled.
  useEffect(() => {
    if (ready) return;
    const load = () => setReady(true);
    const events = ["pointermove", "pointerdown", "keydown", "scroll"] as const;
    events.forEach((e) => addEventListener(e, load, { once: true, passive: true }));
    const timer = setTimeout(load, 3500);
    return () => {
      events.forEach((e) => removeEventListener(e, load));
      clearTimeout(timer);
    };
  }, [ready]);

  return ready ? <Widgets /> : null;
}
