"use client";

import { type FormEvent, useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { site } from "@/lib/data";
import { sendMessage } from "@/lib/sendMessage";

/**
 * On-page call booking: the visitor picks a day and a time first, then leaves
 * their name and email. The request is emailed to me — no mail app, no
 * third-party calendar. Times are offered in IST and also shown in the
 * visitor's own time zone.
 */

const IST_OFFSET_MIN = 330; // UTC+5:30
const SLOTS_IST = ["10:00", "11:30", "14:00", "15:30", "17:00", "19:00"];
const DAYS_AHEAD = 10; // working days offered

type Day = { key: string; y: number; m: number; d: number; weekday: string; label: string };

function upcomingDays(): Day[] {
  const nowIst = new Date(Date.now() + IST_OFFSET_MIN * 60_000);
  const out: Day[] = [];
  for (let i = 1; out.length < DAYS_AHEAD; i++) {
    const t = new Date(Date.UTC(nowIst.getUTCFullYear(), nowIst.getUTCMonth(), nowIst.getUTCDate() + i));
    if (t.getUTCDay() === 0) continue; // no Sundays
    out.push({
      key: t.toISOString().slice(0, 10),
      y: t.getUTCFullYear(),
      m: t.getUTCMonth(),
      d: t.getUTCDate(),
      weekday: t.toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" }),
      label: t.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }),
    });
  }
  return out;
}

function slotDate(day: Day, hhmm: string) {
  const [h, min] = hhmm.split(":").map(Number);
  return new Date(Date.UTC(day.y, day.m, day.d, h, min) - IST_OFFSET_MIN * 60_000);
}

const fmtIst = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${ampm}`;
};

export function CallScheduler({ open, onClose }: { open: boolean; onClose: () => void }) {
  const days = useMemo(upcomingDays, []);
  const [dayKey, setDayKey] = useState(days[0]?.key ?? "");
  const [slot, setSlot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descId = useId();

  const localTz = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
      return "";
    }
  }, []);
  const visitorInIst = localTz === "Asia/Kolkata" || localTz === "Asia/Calcutta";
  const day = days.find((d) => d.key === dayKey) ?? days[0];

  // Focus management: move focus in on open, trap Tab, Escape closes, restore on close.
  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement;
    const node = dialogRef.current;
    node?.querySelector<HTMLElement>("input:checked, input")?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
      if (e.key === "Tab" && node) {
        const items = Array.from(
          node.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([type="radio"]):not([tabindex="-1"]), input[type="radio"]:checked, textarea, a[href]'),
        ).filter((el) => el.offsetParent !== null);
        // Radio groups with nothing checked yet still need one stop.
        node.querySelectorAll<HTMLElement>("[role=radiogroup]").forEach((g) => {
          if (!g.querySelector("input:checked")) {
            const first = g.querySelector<HTMLElement>("input");
            if (first) items.push(first);
          }
        });
        items.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      returnFocus.current?.focus();
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setStatus("idle");
      setSlot("");
    }
  }, [open]);

  if (!open || typeof document === "undefined") return null;

  const chosen = day && slot ? slotDate(day, slot) : null;
  const chosenLocal = chosen
    ? chosen.toLocaleString(undefined, { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })
    : "";
  const chosenIst = day && slot ? `${day.label}, ${fmtIst(slot)} IST` : "";

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!chosen) return;
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    const ok = await sendMessage({
      subject: `Call request: ${chosenIst}`,
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: [
        `Requested slot: ${chosenIst}`,
        !visitorInIst && localTz ? `Visitor's local time: ${chosenLocal} (${localTz})` : "",
        `Topic: ${data.get("topic") || "—"}`,
      ]
        .filter(Boolean)
        .join("\n"),
      botcheck: Boolean(data.get("botcheck")),
    });
    setStatus(ok ? "sent" : "error");
  };

  const pill =
    "cursor-pointer rounded-lg border border-line bg-panel text-ink transition-colors hover:border-indigo/50 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-bg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-indigo";

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/50 p-0 backdrop-blur-sm sm:items-center sm:p-6" onMouseDown={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        onMouseDown={(e) => e.stopPropagation()}
        className="animate-fade-in flex max-h-[94dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl border border-line bg-bg shadow-2xl sm:rounded-2xl"
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-5 pt-5 pb-4 sm:px-7 sm:pt-6">
          <div>
            <h2 id={titleId} className="text-xl font-bold text-ink sm:text-2xl">
              Book a {site.meetingLength} call
            </h2>
            <p id={descId} className="mt-1 text-sm text-muted">
              Pick a day and time (IST). I&apos;ll confirm with a Google Meet invite.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:text-ink"
            aria-label="Close booking dialog" title="Close booking dialog"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {status === "sent" ? (
          <div role="status" className="m-5 rounded-2xl sm:m-7 border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
            <p className="text-lg font-semibold text-ink">Request sent</p>
            <p className="mt-1 text-[15px] text-muted">
              {chosenIst}. I&apos;ll email you an invite within a day.
            </p>
            <button type="button" onClick={onClose} className="btn-primary mt-5 h-11 rounded-full px-6 text-sm font-semibold">
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7">
            <fieldset>
              <legend className="text-sm font-semibold text-ink">1. Choose a day</legend>
              <div role="radiogroup" aria-label="Day" className="mt-3 grid grid-cols-5 gap-2">
                {days.map((d) => (
                  <label key={d.key} className="min-w-0">
                    <input
                      type="radio"
                      name="day"
                      value={d.key}
                      checked={dayKey === d.key}
                      onChange={() => {
                        setDayKey(d.key);
                        setSlot("");
                      }}
                      className="peer sr-only"
                      aria-label={d.label}
                    />
                    <span className={`flex flex-col items-center py-1.5 ${pill}`} aria-hidden="true">
                      <span className="text-[11px] font-semibold uppercase">{d.weekday}</span>
                      <span className="text-base font-semibold">{d.d}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-4">
              <legend className="text-sm font-semibold text-ink">2. Choose a time (IST)</legend>
              <div role="radiogroup" aria-label={`Time on ${day?.label}`} className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {day &&
                  SLOTS_IST.map((t) => {
                    const local = slotDate(day, t).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
                    const spoken = visitorInIst ? `${fmtIst(t)} India time` : `${fmtIst(t)} India time, ${local} your time`;
                    return (
                      <label key={t}>
                        <input
                          type="radio"
                          name="slot"
                          value={t}
                          checked={slot === t}
                          onChange={() => setSlot(t)}
                          className="peer sr-only"
                          aria-label={spoken}
                          required
                        />
                        <span className={`flex flex-col items-center px-3 py-2 ${pill}`} aria-hidden="true">
                          <span className="text-sm font-semibold">{fmtIst(t)}</span>
                          {!visitorInIst && <span className="text-[11px]">{local} your time</span>}
                        </span>
                      </label>
                    );
                  })}
              </div>
            </fieldset>

            <fieldset className="mt-4" disabled={!slot}>
              <legend className="text-sm font-semibold text-ink">3. Your details</legend>
              {!slot && <p className="mt-1 text-xs text-muted">Pick a time first.</p>}
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-medium text-muted">Name</span>
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    className="mt-1 w-full rounded-lg border border-line bg-panel px-3.5 py-2 text-[15px] text-ink disabled:opacity-50"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-muted">Email</span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="mt-1 w-full rounded-lg border border-line bg-panel px-3.5 py-2 text-[15px] text-ink disabled:opacity-50"
                  />
                </label>
              </div>
              <label className="mt-3 block">
                <span className="text-xs font-medium text-muted">What would you like to talk about? (optional)</span>
                <input
                  name="topic"
                  className="mt-1 w-full rounded-lg border border-line bg-panel px-3.5 py-2 text-[15px] text-ink disabled:opacity-50"
                />
              </label>
              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            </fieldset>
            </div>

            <div className="shrink-0 border-t border-line bg-bg px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-7">

            <button
              type="submit"
              disabled={!slot || status === "sending"}
              className="btn-primary flex h-11 w-full items-center justify-center rounded-full text-[15px] font-semibold disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === "sending" ? "Sending…" : slot ? `Request ${fmtIst(slot)} on ${day?.weekday} ${day?.d}` : "Request call"}
            </button>
            <p className="mt-1.5 min-h-5 text-center text-xs text-muted">
              <span role="alert" className={status === "error" ? "text-rose-600" : "sr-only"}>
                {status === "error" ? `Couldn't send. Please email me at ${site.email}.` : ""}
              </span>
              {status === "error" ? null : slot ? (
                `${day?.label}, ${fmtIst(slot)} IST`
              ) : (
                "Pick a day and time to continue"
              )}
            </p>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}
