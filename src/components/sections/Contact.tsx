"use client";

import { type FormEvent, useCallback, useState } from "react";
import { CallScheduler } from "../CallScheduler";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { closeScheduler, openScheduler } from "@/lib/store/uiSlice";
import { SectionHeader } from "../ui/SectionHeader";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { IconBadge } from "../ui/IconBadge";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../ui/BrandIcons";
import { site } from "@/lib/data";
import { sendMessage } from "@/lib/sendMessage";

const SOURCE = "src/components/sections/Contact.tsx";

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: "mail" },
  { label: "Location", value: site.location, href: undefined, icon: "pin" },
  { label: "GitHub", value: site.githubHandle, href: site.github, icon: "github" },
  { label: "LinkedIn", value: site.linkedinHandle, href: site.linkedin, icon: "linkedin" },
];

const icons: Record<string, React.ReactNode> = {
  mail: <MailIcon size={17} />,
  pin: (
    <svg width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 14s5-4.1 5-7.5A5 5 0 0 0 3 6.5C3 9.9 8 14 8 14Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="8" cy="6.5" r="1.6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  github: <GitHubIcon size={17} />,
  linkedin: <LinkedInIcon size={17} />,
};


function BookCall({ onRequest }: { onRequest: () => void }) {
  const external = Boolean(site.bookingUrl);
  return (
    <Reveal>
      <div className="relative overflow-hidden rounded-3xl border border-indigo/30 bg-panel p-6 sm:p-8">
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="flex min-w-0 items-start gap-4">
            <span className="hidden shrink-0 sm:block">
            <IconBadge className="size-12 rounded-2xl shadow-sm">
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="2" y="3" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M2 6.5h12M5.5 1.5v3M10.5 1.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </IconBadge>
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-muted uppercase">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                Available for calls
              </div>
              <h3 className="mt-2 text-xl font-semibold text-ink sm:text-2xl">Prefer to talk? Book a {site.meetingLength} intro call.</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
                Roles, freelance projects or your product · Google Meet or Zoom · {site.timezone}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-stretch gap-2 md:w-60">
            {external ? (
              <a href={site.bookingUrl} target="_blank" rel="noreferrer" title="Open my booking calendar (new tab)" className="btn-primary flex h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold hover:scale-[1.01]">
              Pick a time
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            ) : (
              <button type="button" onClick={onRequest} aria-haspopup="dialog" title="Choose a day and time for a 30-minute call" className="btn-primary flex h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold hover:scale-[1.01]">
              Pick a time
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            )}
            <p className="text-center text-xs text-muted">
              {external ? "You'll get an invite right away." : "I'll confirm with a Meet invite."}
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // Booking dialog open state lives in Redux.
  const dispatch = useAppDispatch();
  const schedulerOpen = useAppSelector((s) => s.ui.schedulerOpen);
  const onCloseScheduler = useCallback(() => dispatch(closeScheduler()), [dispatch]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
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
    <Section id="contact" source={SOURCE}>
      <SectionHeader
        source={SOURCE}
        title="Hiring a frontend developer?"
        subtitle="I'm open to frontend roles and freelance work. Book a quick call or drop a message — I usually reply within a day."
      />
      <div className="mt-12">
        <BookCall onRequest={() => dispatch(openScheduler())} />
        <CallScheduler open={schedulerOpen} onClose={onCloseScheduler} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.6fr]">
          <ul className="min-w-0 space-y-4">
            {channels.map((c, i) => {
              const inner = (
                <span className="flex items-center gap-4">
                  <IconBadge className="size-12 shrink-0 rounded-2xl shadow-sm">
                    {icons[c.icon]}
                  </IconBadge>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold tracking-[0.18em] text-muted uppercase">
                      {c.label}
                    </span>
                    <span className="mt-0.5 block font-semibold text-ink break-words">{c.value}</span>
                  </span>
                </span>
              );
              return (
                <li key={c.label}>
                  <Reveal delay={i * 70}>
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        title={c.href.startsWith("http") ? `Open my ${c.label} (new tab)` : `Email me at ${c.value}`}
                        rel="noreferrer"
                        className="block rounded-2xl border border-line bg-panel p-5 transition-colors hover:border-indigo/40"
                      >
                        {inner}
                        {c.href.startsWith("http") ? <span className="sr-only"> (opens in a new tab)</span> : null}
                      </a>
                    ) : (
                      <div className="rounded-2xl border border-line bg-panel p-5">{inner}</div>
                    )}
                  </Reveal>
                </li>
              );
            })}
          </ul>

          <Reveal delay={150} className="min-w-0">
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
          </Reveal>
        </div>
    </Section>
  );
}
