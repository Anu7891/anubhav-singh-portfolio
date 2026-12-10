"use client";

import { type FormEvent, useRef, useState } from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { IconBadge } from "../ui/IconBadge";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../ui/BrandIcons";
import { site } from "@/lib/data";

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

// Form-to-email. If NEXT_PUBLIC_WEB3FORMS_KEY is set, Web3Forms is used;
// otherwise FormSubmit (https://formsubmit.co) delivers to site.email with no key.
// FormSubmit sends a one-time "Activate Form" email on the first submission.
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const CALL_MESSAGE = `Hi ${site.firstName}, I'd like to book a ${site.meetingLength} call.\n\nTopic: \nTimes that work for me (with timezone): `;

function BookCall({ onRequest }: { onRequest: () => void }) {
  const external = Boolean(site.bookingUrl);
  return (
    <Reveal>
      <div className="relative overflow-hidden rounded-3xl border border-indigo/30 bg-panel p-6 sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -top-20 -right-10 size-56 rounded-full bg-indigo/15 blur-3xl" />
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
              <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="btn-primary flex h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold hover:scale-[1.01]">
              {external ? "Pick a time" : "Request a call"}
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            ) : (
              <button type="button" onClick={onRequest} className="btn-primary flex h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold hover:scale-[1.01]">
              {external ? "Pick a time" : "Request a call"}
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            )}
            <p className="text-center text-xs text-muted">
              {external ? "You'll get an invite right away." : "Adds a call request to the form below — I'll reply with an invite."}
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  // "Request a call" stays on the page: pre-fill the message and jump to the form.
  const requestCall = () => {
    const form = formRef.current;
    if (!form) return;
    const msg = form.elements.namedItem("message") as HTMLTextAreaElement | null;
    if (msg && !msg.value.trim()) msg.value = CALL_MESSAGE;
    form.scrollIntoView({ behavior: "smooth", block: "center" });
    const name = form.elements.namedItem("name") as HTMLInputElement | null;
    setTimeout(() => (name && !name.value ? name : msg)?.focus({ preventScroll: true }), 450);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    const subject = `Portfolio contact from ${data.get("name")}`;
    try {
      // Web3Forms if a key is configured, otherwise FormSubmit (no key needed).
      // Either way the message goes straight to the inbox — no mail app opens.
      const res = WEB3FORMS_KEY
        ? await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: WEB3FORMS_KEY,
              subject,
              from_name: "Portfolio contact form",
              name: data.get("name"),
              email: data.get("email"),
              message: data.get("message"),
              botcheck: data.get("botcheck"),
            }),
          })
        : await fetch(`https://formsubmit.co/ajax/${site.email}`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              _subject: subject,
              _template: "table",
              _captcha: "false",
              _honey: data.get("botcheck") ? "bot" : "",
              name: data.get("name"),
              email: data.get("email"),
              message: data.get("message"),
            }),
          });
      const json = await res.json();
      if (json?.success === true || json?.success === "true") {
        setStatus("sent");
        form.reset();
        setTimeout(() => setStatus("idle"), 3000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="contact">
      <SectionHeader
        label="Contact"
        title="Let's work together."
        subtitle="I'm open to frontend roles and freelance work. Book a quick call or drop a message — I usually reply within a day."
      />
      <div className="mt-12">
        <BookCall onRequest={requestCall} />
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
                        rel="noreferrer"
                        className="block rounded-2xl border border-line bg-panel p-5 transition-colors hover:border-indigo/40"
                      >
                        {inner}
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
              ref={formRef}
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
                    className="mt-2.5 w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-indigo/60"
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
                    className="mt-2.5 w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-indigo/60"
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
                  className="mt-2.5 w-full resize-none rounded-xl border border-line bg-bg/60 px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-indigo/60"
                />
              </label>
              {/* Honeypot — hidden from humans, catches bots. */}
              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-primary mt-8 flex h-13 w-full items-center justify-center gap-2.5 rounded-full text-[15px] font-semibold hover:scale-[1.01] disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M14.5 1.5 7 9m7.5-7.5L9.8 14.3a.4.4 0 0 1-.74.03L7 9m7.5-7.5L1.7 6.2a.4.4 0 0 0 .03.74L7 9" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                </svg>
              </button>
              <p aria-live="polite" className="mt-3 min-h-[1.25rem] text-sm">
                {status === "sent" ? (
                  <span className="text-emerald-500">Thanks! Your message was sent — I&apos;ll reply within a day. ✅</span>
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
