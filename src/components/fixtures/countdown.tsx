"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

/* One shared one-second clock for every countdown on the page. The server (and the first paint before
   hydration) has no clock, so the boxes show "--" until the browser takes over: no hydration mismatch. */
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;
let current = 0;
const nowSeconds = () => Math.floor(Date.now() / 1000);

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  if (!timer) {
    current = nowSeconds();
    timer = setInterval(() => {
      current = nowSeconds();
      listeners.forEach((l) => l());
    }, 1000);
  }
  return () => {
    listeners.delete(onChange);
    if (!listeners.size && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}
const getSnapshot = () => (current ||= nowSeconds());
const getServerSnapshot = () => null;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Days, hours, minutes and seconds to `startsAt`; "Live now · Day N of M" during the event and
 * "Championship complete" after `endsAt`. Each digit box slides its new value in.
 */
export function Countdown({
  startsAt,
  endsAt,
  label,
  title,
  size = "lg",
  className,
}: {
  startsAt: string;
  endsAt: string;
  /** Read by screen readers instead of the ticking digits, e.g. "Starts 24 January 2027". */
  label: string;
  /** Small heading over the digit boxes, e.g. "First ball in" (not shown once it has started). */
  title?: string;
  size?: "lg" | "sm";
  className?: string;
}) {
  const now = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const start = Math.floor(Date.parse(startsAt) / 1000);
  const end = Math.floor(Date.parse(endsAt) / 1000);

  if (now !== null && now >= start) {
    const live = now < end;
    const days = Math.max(1, Math.ceil((end - start) / 86400));
    const day = Math.min(days, Math.floor((now - start) / 86400) + 1);
    return (
      <p
        className={cn(
          "inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-bold ring-1",
          live ? "bg-ball/90 text-white ring-white/20" : "bg-white/10 text-white/85 ring-white/15",
          size === "sm" ? "text-sm" : "text-base",
          className,
        )}
      >
        {live ? (
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full rounded-full bg-white/70 motion-safe:animate-ping" />
            <span className="relative size-2.5 rounded-full bg-white" />
          </span>
        ) : null}
        {live ? `Live now · Day ${day} of ${days}` : "Championship complete"}
      </p>
    );
  }

  const left = now === null ? null : Math.max(0, start - now);
  const units = [
    { label: "Days", value: left === null ? null : Math.floor(left / 86400) },
    { label: "Hours", value: left === null ? null : Math.floor((left % 86400) / 3600) },
    { label: "Mins", value: left === null ? null : Math.floor((left % 3600) / 60) },
    { label: "Secs", value: left === null ? null : left % 60 },
  ];
  const big = size === "lg";

  return (
    <div className={className}>
      {title ? <p className={cn("mb-3 text-[11px] font-bold uppercase tracking-[0.22em]", big ? "text-white/55" : "text-gold")}>{title}</p> : null}
      <p className="sr-only">{label}</p>
      <ol aria-hidden="true" className={cn("grid grid-cols-4", big ? "gap-2 sm:gap-3" : "gap-2")}>
        {units.map((u) => (
          <li
            key={u.label}
            className={cn(
              "relative overflow-hidden rounded-2xl bg-[linear-gradient(180deg,rgba(255,255,255,0.11),rgba(255,255,255,0.03))] text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_10px_24px_rgba(4,15,42,0.3)] ring-1 ring-white/15 backdrop-blur",
              big ? "px-1 py-3 sm:py-4" : "px-1 py-2.5",
            )}
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-black/20" />
            {/* Heartbeat: a gold ring flashes on the seconds box every tick */}
            {u.label === "Secs" && u.value !== null ? (
              <span key={u.value} aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-2 ring-gold/70 motion-safe:animate-flash" />
            ) : null}
            <span className={cn("block overflow-hidden font-heading font-bold leading-none tabular-nums text-gold", big ? "text-3xl sm:text-4xl" : "text-2xl")}>
              <span key={u.value ?? "x"} className="inline-block motion-safe:animate-tick">
                {u.value === null ? "--" : u.label === "Days" ? u.value : pad(u.value)}
              </span>
            </span>
            <span className={cn("mt-1.5 block font-bold uppercase tracking-[0.18em] text-white/60", big ? "text-[10px] sm:text-[11px]" : "text-[10px]")}>{u.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
