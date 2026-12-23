"use client";

import { useEffect } from "react";

/**
 * All the motion for the v2 homepage: loader, cursor, rotating words, counters,
 * speed demo, terminal typing, stacking project cards, timeline fill and the
 * magnetic button. The page is fully readable without this script.
 */
export function V2Effects() {
  useEffect(() => {
    const root = document.getElementById("v2");
    if (!root) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T | null;
    const cleanups: (() => void)[] = [];
    const timers: number[] = [];
    let alive = true;

    // Loader (first visit in a session) → then reveal the name.
    const start = () => root.classList.add("ready");
    const loader = byId("v2-loader");
    const noLoad = document.documentElement.classList.contains("v2-noload");
    if (reduce || noLoad || !loader) {
      start();
    } else {
      const lc = byId("v2-lc");
      let n = 0;
      const tick = () => {
        if (!alive) return;
        n = Math.min(100, n + Math.ceil(Math.random() * 9));
        if (lc) lc.textContent = String(n);
        if (n < 100) timers.push(window.setTimeout(tick, 40));
        else
          timers.push(
            window.setTimeout(() => {
              loader.classList.add("done");
              start();
            }, 200),
          );
      };
      tick();
    }

    // Local time in India.
    const clocks = root.querySelectorAll<HTMLElement>("[data-clock]");
    const clock = () => {
      const t = new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false });
      clocks.forEach((c) => (c.textContent = t));
    };
    clock();
    const clockTimer = window.setInterval(clock, 15000);
    cleanups.push(() => clearInterval(clockTimer));

    // Rotating words in the hero.
    const rot = byId("v2-rot");
    if (rot && !reduce) {
      const words: string[] = JSON.parse(rot.dataset.words || "[]");
      let w = 0;
      const rotTimer = window.setInterval(() => {
        w = (w + 1) % words.length;
        rot.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-10px)" }], { duration: 200 }).onfinish = () => {
          rot.textContent = words[w];
          rot.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 300 });
        };
      }, 2200);
      cleanups.push(() => clearInterval(rotTimer));
    }

    // Cursor dot + spotlight.
    const cur = byId("v2-cur");
    const spot = byId("v2-spot");
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cur?.classList.add("on");
      if (cur) cur.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
      spot?.style.setProperty("--x", `${e.clientX}px`);
      spot?.style.setProperty("--y", `${e.clientY}px`);
    };
    addEventListener("pointermove", onMove, { passive: true });
    cleanups.push(() => removeEventListener("pointermove", onMove));
    root.querySelectorAll<HTMLElement>("[data-view], #v2-mag").forEach((el) => {
      const on = () => cur?.classList.add("big");
      const off = () => cur?.classList.remove("big");
      el.addEventListener("pointerenter", on);
      el.addEventListener("pointerleave", off);
      cleanups.push(() => {
        el.removeEventListener("pointerenter", on);
        el.removeEventListener("pointerleave", off);
      });
    });

    // Count-up numbers.
    const counters = [...root.querySelectorAll<HTMLElement>("[data-n]")];
    if (!reduce) counters.forEach((el) => (el.textContent = "0"));
    const count = (el: HTMLElement) => {
      const to = Number(el.dataset.n);
      if (reduce) return void (el.textContent = String(to));
      const t0 = performance.now();
      const f = (t: number) => {
        if (!alive) return;
        const k = Math.min(1, (t - t0) / 1400);
        el.textContent = String(Math.round(to * (1 - (1 - k) ** 3)));
        if (k < 1) requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    };

    // Speed demo: 5.0s → 1.0s.
    const ring = byId("v2-ring");
    const lcp = byId("v2-lcp");
    const b1 = byId("v2-b1");
    const b2 = byId("v2-b2");
    const runSpeed = () => {
      if (!ring || !lcp || !b1 || !b2 || reduce) return;
      b1.style.width = "0";
      b2.style.width = "0";
      ring.style.setProperty("--c", "#ff4d4d");
      ring.style.setProperty("--p", "20");
      lcp.textContent = "5.0s";
      timers.push(window.setTimeout(() => (b1.style.width = "100%"), 100));
      timers.push(window.setTimeout(() => (b2.style.width = "20%"), 700));
      const t0 = performance.now();
      const f = (t: number) => {
        if (!alive) return;
        const k = Math.min(1, Math.max(0, (t - t0 - 700) / 1500));
        const e = 1 - (1 - k) ** 3;
        lcp.textContent = `${(5 - 4 * e).toFixed(1)}s`;
        ring.style.setProperty("--p", String(20 + 78 * e));
        if (k > 0.6) ring.style.setProperty("--c", "var(--acc)");
        if (k < 1) requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    };
    const replay = byId("v2-replay");
    replay?.addEventListener("click", runSpeed);
    cleanups.push(() => replay?.removeEventListener("click", runSpeed));

    // Terminal typing.
    const term = byId("v2-term");
    const lines: [string, string][] = term ? JSON.parse(term.dataset.lines || "[]") : [];
    let typed = false;
    const type = async () => {
      if (typed || !term || reduce) return;
      typed = true;
      term.textContent = "";
      for (const [txt, cls] of lines) {
        const s = document.createElement("span");
        if (cls) s.className = cls;
        term.appendChild(s);
        for (const ch of txt) {
          if (!alive) return;
          s.textContent += ch;
          await new Promise((r) => setTimeout(r, 18));
        }
      }
      const caret = document.createElement("span");
      caret.className = "caret";
      term.appendChild(caret);
    };

    // Scroll reveals + triggers.
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.classList.add("in");
          el.querySelectorAll<HTMLElement>("[data-n]").forEach(count);
          if (el.matches("[data-speed]")) runSpeed();
          if (el.matches("[data-term]")) type();
          io.unobserve(el);
        }),
      { threshold: 0.2 },
    );
    root.querySelectorAll(".rv").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    // Stacking project cards + timeline fill.
    const cards = [...root.querySelectorAll<HTMLElement>(".proj")];
    const tl = byId("v2-tl");
    const fill = byId("v2-fill");
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        cards.forEach((c, i) => {
          const next = cards[i + 1];
          if (!next || innerWidth < 820 || reduce) {
            c.style.transform = "";
            c.style.filter = "";
            return;
          }
          const r = next.getBoundingClientRect();
          const k = Math.min(1, Math.max(0, 1 - (r.top - 90) / innerHeight));
          c.style.transform = `scale(${1 - k * 0.06})`;
          c.style.filter = `brightness(${1 - k * 0.35})`;
        });
        if (tl && fill) {
          const b = tl.getBoundingClientRect();
          const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - b.top) / b.height));
          fill.style.setProperty("--h", `${p * 100}%`);
        }
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    cleanups.push(() => removeEventListener("scroll", onScroll));

    // Magnetic contact button.
    const mag = byId("v2-mag");
    if (mag && !reduce) {
      const mm = (e: PointerEvent) => {
        const r = mag.getBoundingClientRect();
        mag.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      };
      const ml = () => (mag.style.transform = "");
      mag.addEventListener("pointermove", mm);
      mag.addEventListener("pointerleave", ml);
      cleanups.push(() => {
        mag.removeEventListener("pointermove", mm);
        mag.removeEventListener("pointerleave", ml);
      });
    }

    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
