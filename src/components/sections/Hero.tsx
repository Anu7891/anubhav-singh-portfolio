import { site } from "@/lib/data";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../ui/BrandIcons";
import { ResumeButton } from "../ResumeButton";
import { PageSpeed } from "../PageSpeed";

const socials = [
  { href: site.github, label: "GitHub", Icon: GitHubIcon },
  { href: site.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
];

// Proof first: the numbers a hiring manager should see before scrolling.
const facts = [
  { k: "Page load", v: "5s → 1s", note: "Qykly landing page, LCP in Lighthouse" },
  { k: "Shipped", v: "6 storefronts", note: "Production, real customers" },
  { k: "Page launches", v: "Days → hours", note: "Reusable page-builder" },
  { k: "Stack", v: "React · Next.js · TS", note: "4+ years" },
];

export function Hero() {
  return (
    <section data-source="src/components/sections/Hero.tsx" className="relative pb-16 pt-32 md:pt-40" aria-label="Introduction">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <p className="animate-rise flex items-center gap-2.5 text-sm text-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          {site.availability}
        </p>

        <div className="mt-8 grid gap-12 border-t border-ink/80 pt-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <h1 className="animate-rise-lcp text-6xl font-semibold leading-[0.95] tracking-tight text-title sm:text-7xl md:text-8xl">
              {site.firstName}
              <br />
              {site.lastName}
            </h1>
            <p className="animate-rise-lcp mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed">
              {site.tagline}
            </p>

            <div className="animate-rise mt-10 flex flex-wrap items-center gap-3 [--rise-delay:200ms]">
              <a href="#contact" title="Jump to the contact section" className="btn-primary flex h-12 items-center gap-2 px-6 text-[15px] font-semibold">
                Get in touch
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <ResumeButton />
              <div className="flex items-center gap-2">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${label} (opens in a new tab)`} title={`${label} (opens in a new tab)`}
                    className="flex size-12 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:border-ink"
                  >
                    <Icon />
                  </a>
                ))}
                <a
                  href={`mailto:${site.email}`}
                  aria-label={`Email ${site.email}`} title={`Email ${site.email}`}
                  className="flex size-12 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:border-ink"
                >
                  <MailIcon />
                </a>
              </div>
            </div>
          </div>

          <dl className="animate-rise grid content-start gap-0 self-end [--rise-delay:300ms]">
            {facts.map((f) => (
              <div key={f.k} className="flex items-baseline justify-between gap-6 border-b border-line py-4 first:border-t">
                <dt className="text-sm text-muted">{f.k}</dt>
                <dd className="text-right">
                  <span className="block font-mono text-xl font-medium tracking-tight text-ink">{f.v}</span>
                  <span className="block text-xs text-muted">{f.note}</span>
                </dd>
              </div>
            ))}
            <PageSpeed />
          </dl>
        </div>
      </div>
    </section>
  );
}
