import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import { ArrowRight, CalendarDays, FileDown, MapPin, Trophy } from "lucide-react";
import { GroundWatermark } from "@/components/layout/ground-watermark";
import { Reveal } from "@/components/motion/reveal";
import type { ChampionshipDetails } from "@/lib/data/championships";
import type { TournamentSummary } from "@/lib/queries/fixtures";
import { cn } from "@/lib/utils";
import { Countdown } from "./countdown";
import { PosterShowcase } from "./poster-showcase";
import { dateRange } from "./tournament-card";

/** Countdown window for a tournament: the circular's times when there are details, else the whole days in India time. */
export function championshipWindow(t: TournamentSummary, d?: ChampionshipDetails) {
  return {
    startsAt: d?.startsAt ?? `${t.startDate}T00:00:00+05:30`,
    endsAt: d?.endsAt ?? `${t.endDate ?? t.startDate}T23:59:59+05:30`,
    label: `Starts ${dateRange({ startDate: t.startDate, endDate: t.startDate }, "long")}`,
  };
}

/** Banner title and the poster's date ticket for a tournament, from its details when there are any. */
export function championshipText(t: TournamentSummary, d?: ChampionshipDetails) {
  const headline = d?.headline ?? { lead: t.season ? `Season ${t.season}` : "Coming up", main: t.shortName ?? t.name };
  const range = dateRange(t);
  const [days, ...rest] = range.split(" ");
  const place = [t.city, t.endDate?.slice(0, 4)].filter(Boolean).join(" ");
  return {
    headline,
    ticket: t.startDate ? { big: days, small: rest.join(" ") } : undefined,
    badge: d ? `${d.edition} Senior National • ${place} • `.toUpperCase() : undefined,
  };
}

/** Words that rise one by one out of their own masks (CSS: .word-rise in globals; --w orders them). */
function RisingWords({ text, from = 0, inner }: { text: string; from?: number; inner?: string }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={`${word}-${i}`}>
      {i > 0 ? " " : null}
      <span className="word inline-block overflow-hidden pb-[0.14em] align-bottom" style={{ "--w": from + i } as CSSProperties}>
        <span className="inline-block">
          <span className={inner}>{word}</span>
        </span>
      </span>
    </Fragment>
  ));
}

/**
 * The words half of the banner: eyebrow, rising title with a gold shine, facts, live countdown and
 * the two buttons. Shared by the home spotlight and the Fixtures page card.
 */
export function ChampionshipCopy({ t, d, eyebrow, size = "lg" }: { t: TournamentSummary; d?: ChampionshipDetails; eyebrow: string; size?: "lg" | "xl" }) {
  const when = championshipWindow(t, d);
  const { headline } = championshipText(t, d);
  const leadWords = headline.lead.split(" ").length;
  const chips = [
    { icon: Trophy, text: [d?.category, t.season].filter(Boolean).join(" · ") || null },
    { icon: CalendarDays, text: dateRange(t, "long") },
    { icon: MapPin, text: t.venue ?? t.city },
  ].filter((c) => c.text);

  return (
    <Reveal stagger={90} className="word-rise min-w-0">
      <p className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-gold ring-1 ring-white/15 backdrop-blur">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full rounded-full bg-gold/70 motion-safe:animate-ping" />
          <span className="relative size-2 rounded-full bg-gold" />
        </span>
        {eyebrow}
      </p>

      <h2 className="mt-5 font-heading font-bold leading-[1.02]">
        <span className={cn("block text-white/90", size === "xl" ? "text-2xl sm:text-3xl lg:text-[2.1rem]" : "text-2xl sm:text-3xl")}>
          <RisingWords text={headline.lead} />
        </span>
        <span className={cn("mt-1.5 block", size === "xl" ? "text-[2.6rem] sm:text-6xl lg:text-[4.4rem]" : "text-[2.4rem] sm:text-5xl lg:text-[3.5rem]")}>
          <RisingWords
            text={headline.main}
            from={leadWords}
            inner="bg-[linear-gradient(110deg,#d9ae56_25%,#fff3cf_45%,#d9ae56_65%)] bg-[length:250%_100%] bg-clip-text text-transparent motion-safe:animate-shine"
          />
        </span>
      </h2>

      <ul className="mt-6 flex flex-wrap gap-2">
        {chips.map(({ icon: Icon, text }) => (
          <li
            key={text}
            className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-3.5 py-2 text-sm font-bold text-white/90 ring-1 ring-white/15 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white/[0.14] hover:ring-gold/40"
          >
            <Icon className="size-4 shrink-0 text-gold" aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>

      {t.startDate ? (
        <div className="mt-8 max-w-md">
          <Countdown startsAt={when.startsAt} endsAt={when.endsAt} label={when.label} title="First ball in" />
        </div>
      ) : null}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link
          href={`/fixtures/${t.slug}`}
          className="cta-shine group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-bold text-navy shadow-[0_14px_30px_rgba(217,174,86,0.3)] transition duration-300 hover:-translate-y-0.5 hover:bg-gold-deep focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60 motion-safe:animate-glow"
        >
          Championship details
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
        {d?.circular ? (
          <a
            href={d.circular.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-6 py-3.5 font-bold text-white ring-1 ring-white/25 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white/15 hover:ring-gold/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/60"
          >
            <FileDown className="size-4 text-gold transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            {d.circular.label} <span className="font-normal text-white/60">(PDF)</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : null}
      </div>

      {d?.organiser ? <p className="mt-6 text-sm text-white/55">Organised by {d.organiser}.</p> : null}
    </Reveal>
  );
}

/**
 * The next championship as a card on the Fixtures page: floodlight beams, the rising gold title, a
 * live countdown and the official poster. The home page uses the full-width ChampionshipSpotlight.
 */
export function ChampionshipBanner({ t, d, eyebrow = "Next championship" }: { t: TournamentSummary; d?: ChampionshipDetails; eyebrow?: string }) {
  const { ticket, badge } = championshipText(t, d);
  return (
    <Reveal from="scale">
      <article className="card-premium relative isolate overflow-hidden rounded-[2rem] bg-stadium text-white shadow-[0_40px_90px_rgba(15,46,99,0.35)] ring-1 ring-white/10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(55%_80%_at_20%_40%,#000,transparent)]" />
          <GroundWatermark className="parallax-slow absolute -right-48 -top-28 w-[820px] text-white/[0.05]" />
          <span className="absolute -top-28 left-[6%] h-[150%] w-44 origin-top rotate-[22deg] bg-[linear-gradient(180deg,rgba(255,240,196,0.28),rgba(255,240,196,0.05)_55%,transparent_80%)] blur-2xl motion-safe:animate-beam" />
          <span className="absolute -top-28 right-[8%] h-[150%] w-44 origin-top -rotate-[22deg] bg-[linear-gradient(180deg,rgba(255,240,196,0.24),rgba(255,240,196,0.04)_55%,transparent_80%)] blur-2xl [animation-delay:-3.5s] motion-safe:animate-beam" />
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-1/3 skew-x-[-18deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.07),transparent)] motion-safe:animate-sweep" />
          </div>
          <div className="absolute -bottom-40 left-1/4 size-[460px] rounded-full bg-gold/15 blur-[120px]" />
          <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(217,174,86,0.85)_20%,rgba(217,174,86,0.85)_80%,transparent)]" />
        </div>

        <div className={cn("grid items-center gap-12 p-6 sm:p-10 lg:gap-12 lg:p-14", d?.poster && "lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]")}>
          <ChampionshipCopy t={t} d={d} eyebrow={eyebrow} />
          {d?.poster ? (
            <div className="order-first px-6 pt-4 sm:px-0 lg:order-none lg:pt-0">
              <PosterShowcase poster={d.poster} ticket={ticket} id={`badge-${t.slug}-card`} badge={badge} className="max-w-[240px] sm:max-w-[290px] lg:max-w-[330px]" />
            </div>
          ) : null}
        </div>
      </article>
    </Reveal>
  );
}
