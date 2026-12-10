import type { ReactNode } from "react";

/**
 * Icon chip: a plain outlined square with the icon in ink. Pass `className`
 * for size / rounding per usage.
 */
export function IconBadge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`grid place-items-center border border-line bg-bg text-ink ${className}`}>
      {children}
    </span>
  );
}
