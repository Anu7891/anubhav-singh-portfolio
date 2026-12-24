"use client";

import { useEffect, useState } from "react";

type Battery = EventTarget & { level: number; charging: boolean };
type NavigatorExtras = Navigator & {
  getBattery?: () => Promise<Battery>;
  connection?: { effectiveType?: string };
};

/** Menu-bar style status: the visitor's own connection, battery and local time. */
export function StatusPill({ className = "" }: { className?: string }) {
  const [now, setNow] = useState(() => new Date());
  const [online, setOnline] = useState(() => navigator.onLine);
  const [battery, setBattery] = useState<{ level: number; charging: boolean } | null>(null);

  useEffect(() => {
    const clock = setInterval(() => setNow(new Date()), 30_000);
    const onNetwork = () => setOnline(navigator.onLine);
    addEventListener("online", onNetwork);
    addEventListener("offline", onNetwork);

    // Only Chromium browsers share the battery. Elsewhere that part stays hidden: never a made-up number.
    let source: Battery | undefined;
    let gone = false;
    const onBattery = () => source && setBattery({ level: Math.round(source.level * 100), charging: source.charging });
    (navigator as NavigatorExtras).getBattery?.().then(
      (b) => {
        if (gone) return;
        source = b;
        onBattery();
        b.addEventListener("levelchange", onBattery);
        b.addEventListener("chargingchange", onBattery);
      },
      () => {},
    );
    return () => {
      gone = true;
      clearInterval(clock);
      removeEventListener("online", onNetwork);
      removeEventListener("offline", onNetwork);
      source?.removeEventListener("levelchange", onBattery);
      source?.removeEventListener("chargingchange", onBattery);
    };
  }, []);

  const speed = (navigator as NavigatorExtras).connection?.effectiveType;
  const network = online ? `You're online${speed ? ` (${speed.toUpperCase()} speed)` : ""}` : "You're offline";
  const power = battery ? `Your battery: ${battery.level}%${battery.charging ? ", charging" : ""}` : "";

  return (
    <div
      data-source="src/components/StatusPill.tsx"
      role="group"
      aria-label="Your device status"
      className={`status-pill flex h-9 items-center gap-2.5 rounded-full border border-line bg-bg/85 px-3.5 text-xs font-medium whitespace-nowrap text-ink tabular-nums backdrop-blur-xl ${className}`}
    >
      <span title={network} role="img" aria-label={network} className={online ? "" : "text-muted"}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M2.5 9.5a14 14 0 0 1 19 0M6 13.2a9 9 0 0 1 12 0M9.3 16.8a4.2 4.2 0 0 1 5.4 0" />
          <circle cx="12" cy="20" r="0.8" fill="currentColor" />
          {online ? null : <path d="M4 3l16 18" />}
        </svg>
      </span>
      {battery ? (
        <span title={power} role="img" aria-label={power} className="flex items-center gap-1.5">
          {battery.level}%
          <svg width="24" height="13" viewBox="0 0 24 13" fill="none" aria-hidden="true">
            <rect x="0.75" y="0.75" width="20" height="11.5" rx="3" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
            <path d="M22.3 4.5v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
            <rect
              x="2.5" y="2.5" height="8" rx="1.6" width={Math.max(1.5, (16.5 * battery.level) / 100)}
              fill={battery.charging ? "#10b981" : battery.level <= 20 ? "#ef4444" : "currentColor"}
            />
            {battery.charging ? <path d="M11.8 1.6 7.6 7h2.9l-.9 4.4L14 6h-3z" fill="var(--ink)" stroke="var(--bg)" strokeWidth="0.7" /> : null}
          </svg>
        </span>
      ) : null}
      <time dateTime={now.toISOString()} title="Your local time">
        {now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
        <span className="status-date"> · {now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span>
      </time>
    </div>
  );
}
