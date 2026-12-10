"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, CalendarDays, FileDown, MapPin, X } from "lucide-react";
import { Countdown } from "@/components/fixtures/countdown";
import { cn } from "@/lib/utils";

export type ChampionshipPopupData = {
  slug: string;
  lead: string;
  main: string;
  dates: string;
  venue: string;
  poster: { src: string; width: number; height: number; alt: string };
  circular?: { label: string; href: string };
  startsAt: string;
  endsAt: string;
  label: string;
  /** India dates, both included. */
  from: string;
  until: string;
  seconds: number;
};

const todayInIndia = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

/**
 * Championship pop-up: appears once the load splash has gone, at most once a day per visitor and only
 * between `from` and `until`. A gold bar runs down the seconds and closes it.
 * Closes with ✕, Esc or a click outside, and hands focus back. Not shown on the championship's own page.
 */
export function ChampionshipPopup({ data }: { data: ChampionshipPopupData }) {
  const [state, setState] = useState<"closed" | "open" | "closing">("closed");
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const storageKey = `sscfi:popup:${data.slug}`;

  // Decide once per page load, then wait for the splash to leave the page before opening.
  useEffect(() => {
    const today = todayInIndia();
    if (today < data.from || today > data.until) return;
    if (window.location.pathname.startsWith(`/fixtures/${data.slug}`)) return;
    try {
      if (window.localStorage.getItem(storageKey) === today) return;
    } catch {
      // Storage blocked (private mode): show it, just without remembering.
    }
    let timer: number | undefined;
    const open = (delay: number) => {
      timer = window.setTimeout(() => {
        try {
          window.localStorage.setItem(storageKey, today);
        } catch {
          // Not remembered; it may show again on the next page load today.
        }
        returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        setState("open");
      }, delay);
    };
    if (!document.querySelector(".splash")) {
      open(600);
      return () => window.clearTimeout(timer);
    }
    const watcher = new MutationObserver(() => {
      if (document.querySelector(".splash")) return;
      watcher.disconnect();
      open(250);
    });
    watcher.observe(document.body, { childList: true, subtree: true });
    return () => {
      watcher.disconnect();
      window.clearTimeout(timer);
    };
  }, [data.from, data.until, data.slug, storageKey]);

  const close = useCallback(() => setState((s) => (s === "open" ? "closing" : s)), []);

  // Closing: let the exit animation play, then unmount and give focus back.
  useEffect(() => {
    if (state !== "closing") return;
    const t = window.setTimeout(() => {
      setState("closed");
      returnFocus.current?.focus?.({ preventScroll: true });
    }, 220);
    return () => window.clearTimeout(t);
  }, [state]);

  // While open: focus inside, Esc closes, Tab stays inside, the page behind doesn't scroll,
  // and the timer stops while the tab is hidden.
  useEffect(() => {
    if (state !== "open") return;
    closeButton.current?.focus({ preventScroll: true });
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    root.classList.add("popup-open");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !dialog.current) return;
      const items = [...dialog.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onVisibility = () => {
      if (bar.current) bar.current.style.animationPlayState = document.hidden ? "paused" : "";
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onVisibility);
      root.style.overflow = overflow;
      root.classList.remove("popup-open");
    };
  }, [state, close]);

  if (state === "closed") return null;
  const closing = state === "closing";

  return (
    <div className={cn("fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6", closing ? "animate-out fade-out duration-200 fill-mode-forwards" : "animate-in fade-in duration-300")}>
      <div aria-hidden="true" className="absolute inset-0 bg-[#040f2a]/85" onClick={close} />

      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="championship-popup-title"
        className={cn(
          "group/popup relative isolate grid max-h-[calc(100svh-1.5rem)] w-full max-w-[58rem] overflow-y-auto overscroll-contain rounded-[1.75rem] bg-stadium text-white shadow-[0_40px_100px_rgba(0,0,0,0.55)] ring-1 ring-white/15 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:overflow-hidden",
          closing ? "animate-out fade-out zoom-out-95 duration-200 fill-mode-forwards" : "animate-in fade-in zoom-in-90 slide-in-from-bottom-4 duration-500",
        )}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <span className="absolute -top-24 right-[10%] h-[150%] w-40 origin-top -rotate-[22deg] bg-[linear-gradient(180deg,rgba(255,240,196,0.26),rgba(255,240,196,0.04)_55%,transparent_80%)] blur-2xl motion-safe:animate-beam" />
          <div className="absolute -bottom-32 left-1/3 size-[380px] rounded-full bg-gold/15 blur-[110px]" />
        </div>

        {/* Time left: shrinks to nothing, then the pop-up closes (it only waits while the browser tab is hidden). */}
        <span aria-hidden="true" className="absolute inset-x-0 top-0 z-20 h-1 bg-white/10">
          <span
            ref={bar}
            onAnimationEnd={close}
            className="block h-full origin-left bg-gradient-to-r from-gold-deep via-gold to-[#fff3cf] animate-[popup-timer_linear_forwards]"
            style={{ animationDuration: `${data.seconds}s` }}
          />
        </span>

        <button
          ref={closeButton}
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 grid size-10 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/25 backdrop-blur transition hover:rotate-90 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold"
        >
          <X className="size-5" aria-hidden="true" />
        </button>

        <div className="relative flex items-center justify-center bg-[radial-gradient(70%_70%_at_50%_40%,rgba(44,103,196,0.5),transparent_75%)] px-6 pb-2 pt-8 md:p-8">
          <span aria-hidden="true" className="absolute inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(217,174,86,0.35),rgba(44,103,196,0.25)_60%,transparent)]" />
          <Link href={`/fixtures/${data.slug}`} onClick={close} className="relative block motion-safe:animate-float" tabIndex={-1}>
            <Image
              src={data.poster.src}
              alt={data.poster.alt}
              width={data.poster.width}
              height={data.poster.height}
              sizes="(min-width: 768px) 420px, 80vw"
              className="h-auto max-h-[36svh] w-auto rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.5)] ring-4 ring-white/15 md:max-h-[70svh]"
            />
          </Link>
        </div>

        <div className="flex flex-col justify-center px-6 pb-7 pt-5 sm:px-8 md:py-10 md:pr-10">
          <p className="inline-flex w-fit items-center gap-2.5 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-gold ring-1 ring-white/15">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-gold/70 motion-safe:animate-ping" />
              <span className="relative size-2 rounded-full bg-gold" />
            </span>
            Next championship
          </p>
          <h2 id="championship-popup-title" className="mt-4 font-heading font-bold leading-[1.05]">
            <span className="block text-xl text-white/90 sm:text-2xl">{data.lead}</span>
            <span className="mt-1 block bg-[linear-gradient(110deg,#d9ae56_25%,#fff3cf_45%,#d9ae56_65%)] bg-[length:250%_100%] bg-clip-text pb-1 text-[2rem] text-transparent motion-safe:animate-shine sm:text-[2.6rem]">
              {data.main}
            </span>
          </h2>
          <ul className="mt-4 space-y-2 text-[15px] text-white/85">
            <li className="flex items-start gap-2.5">
              <CalendarDays className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              {data.dates}
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              {data.venue}
            </li>
          </ul>
          <div className="mt-5">
            <Countdown startsAt={data.startsAt} endsAt={data.endsAt} label={data.label} title="First ball in" size="sm" />
          </div>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            <Link
              href={`/fixtures/${data.slug}`}
              onClick={close}
              className="cta-shine group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-bold text-navy shadow-[0_12px_26px_rgba(217,174,86,0.3)] transition duration-300 hover:-translate-y-0.5 hover:bg-gold-deep focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
            >
              Championship details
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            {data.circular ? (
              <a
                href={data.circular.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-6 py-3 font-bold text-white ring-1 ring-white/25 transition duration-300 hover:-translate-y-0.5 hover:bg-white/15 hover:ring-gold/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/60"
              >
                <FileDown className="size-4 text-gold" aria-hidden="true" />
                {data.circular.label}
                <span className="font-normal text-white/60">(PDF)</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
