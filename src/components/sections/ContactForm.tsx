"use client";

import { type FormEvent, useState } from "react";
import { site } from "@/lib/site";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    const { sendMessage } = await import("@/lib/sendMessage");
    const ok = await sendMessage({
      subject: `Portfolio contact from ${data.get("name")}`,
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
      botcheck: Boolean(data.get("botcheck")),
    });
    if (ok) {
      setStatus("sent");
      form.reset();
      setTimeout(() => setStatus("idle"), 4000);
    } else {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-line bg-panel p-6 sm:p-8 md:p-10"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
            Your name
          </span>
          <input
            name="name"
            required
            placeholder="Jane Doe"
            className="mt-2.5 w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-[15px] text-ink transition-colors placeholder:text-muted"
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
            Your email
          </span>
          <input
            name="email"
            type="email"
            required
            placeholder="jane@company.com"
            className="mt-2.5 w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-[15px] text-ink transition-colors placeholder:text-muted"
          />
        </label>
      </div>
      <label className="mt-6 block">
        <span className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
          Message
        </span>
        <textarea
          name="message"
          required
          rows={4}
          placeholder="Tell me about your project, role, or idea..."
          className="mt-2.5 w-full resize-none rounded-xl border border-line bg-bg/60 px-4 py-3 text-[15px] text-ink transition-colors placeholder:text-muted"
        />
      </label>
      {/* Honeypot — hidden from humans, catches bots. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button
        type="submit"
        disabled={status === "sending"}
        title="Send your message to my inbox"
        className="btn-primary mt-8 flex h-13 w-full items-center justify-center gap-2.5 rounded-full text-[15px] font-semibold hover:scale-[1.01] disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M14.5 1.5 7 9m7.5-7.5L9.8 14.3a.4.4 0 0 1-.74.03L7 9m7.5-7.5L1.7 6.2a.4.4 0 0 0 .03.74L7 9" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </button>
      <p aria-live="polite" className="mt-3 min-h-[1.25rem] text-sm">
        {status === "sent" ? (
          <span className="text-emerald-500">Thanks! Your message was sent — I&apos;ll reply within a day.</span>
        ) : status === "error" ? (
          <span className="text-rose-500">
            Couldn&apos;t send. Please email me directly at {site.email}.
          </span>
        ) : null}
      </p>
    </form>
  );
}
