"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { StoreProvider } from "./StoreProvider";
import { BackToTop } from "./BackToTop";
import { CursorRing } from "./CursorRing";
import { StatusPill } from "./StatusPill";
import { useAppDispatch, useAppSelector, useAppStore } from "@/lib/store/hooks";
import { closeScheduler, openScheduler, setInspecting, togglePalette } from "@/lib/store/uiSlice";
import { startTilt } from "@/lib/tilt";
import { setUIHandler } from "@/lib/uiBus";

const ChatBot = dynamic(() => import("./ChatBot").then((m) => m.ChatBot), { ssr: false });
const ThemeCustomizer = dynamic(() => import("./ThemeCustomizer").then((m) => m.ThemeCustomizer), { ssr: false });
const CommandPalette = dynamic(() => import("./CommandPalette").then((m) => m.CommandPalette), { ssr: false });
const Inspector = dynamic(() => import("./Inspector").then((m) => m.Inspector), { ssr: false });
const CallScheduler = dynamic(() => import("./CallScheduler").then((m) => m.CallScheduler), { ssr: false });

export function Widgets() {
  return (
    <StoreProvider>
      <WidgetHost />
    </StoreProvider>
  );
}

function WidgetHost() {
  const dispatch = useAppDispatch();
  const store = useAppStore();
  const { paletteOpen, schedulerOpen, inspecting } = useAppSelector((s) => s.ui);
  const [statusSlot, setStatusSlot] = useState<HTMLElement | null>(null);
  useEffect(() => setStatusSlot(document.getElementById("nav-status")), []);
  const onCloseScheduler = useCallback(() => dispatch(closeScheduler()), [dispatch]);

  // The page has settled by the time this loads, so the 3D parts can start moving.
  useEffect(() => {
    document.documentElement.classList.add("motion-on");
    return startTilt();
  }, []);

  // Have the phone menu ready before it is tapped.
  useEffect(() => void import("./MobileMenu"), []);

  // Requests from plain data-ui buttons elsewhere on the page.
  useEffect(() => {
    setUIHandler((action) => {
      if (action === "palette") dispatch(togglePalette());
      else if (action === "scheduler") dispatch(openScheduler());
      else dispatch(setInspecting(!store.getState().ui.inspecting));
    });
    return () => setUIHandler(null);
  }, [dispatch, store]);

  // The Inspect button lives in the nav, outside this tree: keep its pressed state in step.
  useEffect(() => {
    document.querySelectorAll('[data-ui="inspect"]').forEach((el) => el.setAttribute("aria-pressed", String(inspecting)));
  }, [inspecting]);

  return (
    <>
      {paletteOpen ? <CommandPalette /> : null}
      {inspecting ? <Inspector /> : null}
      {schedulerOpen ? <CallScheduler open onClose={onCloseScheduler} /> : null}
      {statusSlot ? createPortal(<StatusPill />, statusSlot) : null}
      <BackToTop />
      <ThemeCustomizer />
      <ChatBot />
      <CursorRing />
    </>
  );
}
