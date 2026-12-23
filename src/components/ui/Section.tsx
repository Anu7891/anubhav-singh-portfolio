import type { ReactNode } from "react";

/**
 * Standard page section: consistent vertical rhythm + centered container.
 * Keeps every section's spacing and max-width in one place.
 */
export function Section({
  id,
  source,
  ariaLabel,
  className = "",
  innerClassName = "mx-auto max-w-6xl px-4 sm:px-6",
  children,
}: {
  id?: string;
  /** Repo path of the component, shown in Inspect mode. */
  source?: string;
  ariaLabel?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} data-source={source} aria-label={ariaLabel} className={`lazy-section py-12 md:py-16 ${className}`}>
      <div className={innerClassName}>{children}</div>
    </section>
  );
}
