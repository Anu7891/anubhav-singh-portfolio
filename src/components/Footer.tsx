import { site } from "@/lib/data";

export function Footer() {
  return (
    <footer data-source="src/components/Footer.tsx" className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-4 sm:px-6 md:flex-row md:items-center">
        <p className="flex items-center gap-3 text-sm text-muted">
          <span className="flex size-8 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-bg">
            {site.initials}
          </span>
          © {new Date().getFullYear()} {site.name}. Crafted with care in {site.location}.
        </p>
        <ul className="flex items-center gap-3">
          {[
            { href: site.repo, label: "Source code" },
            { href: site.github, label: "GitHub" },
            { href: site.linkedin, label: "LinkedIn" },
          ].map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                title={`${s.label} profile (opens in a new tab)`}
                className="flex h-10 items-center rounded-full border border-line bg-panel px-4 text-sm text-muted transition-colors hover:text-ink"
              >
                {s.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
