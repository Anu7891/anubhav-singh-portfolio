import type { CSSProperties, ReactNode } from "react";

type RevealProps = { children: ReactNode; delay?: number; className?: string };

/** Fades in when scrolled to. PageEffects adds `is-visible`; no JavaScript of its own. */
export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  return (
    <div className={`reveal ${className}`} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}
