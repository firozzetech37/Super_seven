import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, FileDown, MapPin, Trophy } from "lucide-react";
import { GroundWatermark } from "@/components/layout/ground-watermark";
import { Reveal } from "@/components/motion/reveal";
import type { ChampionshipDetails } from "@/lib/data/championships";
import type { TournamentSummary } from "@/lib/queries/fixtures";
import { cn } from "@/lib/utils";
import { Countdown } from "./countdown";
import { dateRange } from "./tournament-card";

/** Countdown window for a tournament: the circular's times when there are details, else the whole days in India time. */
export function championshipWindow(t: TournamentSummary, d?: ChampionshipDetails) {
  return {
    startsAt: d?.startsAt ?? `${t.startDate}T00:00:00+05:30`,
    endsAt: d?.endsAt ?? `${t.endDate ?? t.startDate}T23:59:59+05:30`,
    label: `Starts ${dateRange({ startDate: t.startDate, endDate: t.startDate }, "long")}`,
  };
}

/**
 * The next championship as a night-match banner: floodlight beams, a gold shine on the title, a live
 * countdown and the official poster floating on the right. Used on the home page and the Fixtures page.
 * Works for any tournament with a start date; the poster and circular need an entry in data/championships.
 */
export function ChampionshipBanner({ t, d, eyebrow = "Next championship" }: { t: TournamentSummary; d?: ChampionshipDetails; eyebrow?: string }) {
  const href = `/fixtures/${t.slug}`;
  const when = championshipWindow(t, d);
  const headline = d?.headline ?? { lead: t.season ? `Season ${t.season}` : "Coming up", main: t.shortName ?? t.name };
  const chips = [
    { icon: Trophy, text: [d?.category, t.season].filter(Boolean).join(" · ") || null },
    { icon: CalendarDays, text: dateRange(t, "long") },
    { icon: MapPin, text: t.venue ?? t.city },
  ].filter((c) => c.text);

  return (
    <Reveal from="scale">
      <article className="card-premium relative isolate overflow-hidden rounded-[2rem] bg-stadium text-white shadow-[0_40px_90px_rgba(15,46,99,0.35)] ring-1 ring-white/10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(55%_80%_at_20%_40%,#000,transparent)]" />
          <GroundWatermark className="parallax-slow absolute -right-48 -top-28 w-[820px] text-white/[0.05]" />
          {/* Two floodlight beams from the top corners, breathing out of step */}
          <span className="absolute -top-28 left-[6%] h-[150%] w-44 origin-top rotate-[22deg] bg-[linear-gradient(180deg,rgba(255,240,196,0.28),rgba(255,240,196,0.05)_55%,transparent_80%)] blur-2xl motion-safe:animate-beam" />
          <span className="absolute -top-28 right-[8%] h-[150%] w-44 origin-top -rotate-[22deg] bg-[linear-gradient(180deg,rgba(255,240,196,0.24),rgba(255,240,196,0.04)_55%,transparent_80%)] blur-2xl [animation-delay:-3.5s] motion-safe:animate-beam" />
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-1/3 skew-x-[-18deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.07),transparent)] motion-safe:animate-sweep" />
          </div>
          <div className="absolute -bottom-40 left-1/4 size-[460px] rounded-full bg-gold/15 blur-[120px]" />
          <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(217,174,86,0.85)_20%,rgba(217,174,86,0.85)_80%,transparent)]" />
        </div>

        <div className={cn("grid items-center gap-10 p-6 sm:p-10 lg:gap-12 lg:p-14", d?.poster && "lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]")}>
          <Reveal stagger={90} className="min-w-0">
            <p className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-gold ring-1 ring-white/15 backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-gold/70 motion-safe:animate-ping" />
                <span className="relative size-2 rounded-full bg-gold" />
              </span>
              {eyebrow}
            </p>

            <h2 className="mt-5 font-heading font-bold leading-[1.05]">
              <span className="block text-2xl text-white/90 sm:text-3xl">{headline.lead}</span>
              <span className="mt-1.5 block bg-[linear-gradient(110deg,#d9ae56_25%,#fff3cf_45%,#d9ae56_65%)] bg-[length:250%_100%] bg-clip-text pb-1 text-[2.4rem] text-transparent motion-safe:animate-shine sm:text-5xl lg:text-[3.5rem]">
                {headline.main}
              </span>
            </h2>

            <ul className="mt-6 flex flex-wrap gap-2">
              {chips.map(({ icon: Icon, text }) => (
                <li key={text} className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-3.5 py-2 text-sm font-bold text-white/90 ring-1 ring-white/15">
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
                href={href}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-bold text-navy shadow-[0_14px_30px_rgba(217,174,86,0.3)] transition duration-300 hover:-translate-y-0.5 hover:bg-gold-deep focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
              >
                Championship details
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              {d?.circular ? (
                <a
                  href={d.circular.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-6 py-3.5 font-bold text-white ring-1 ring-white/25 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/60"
                >
                  <FileDown className="size-4 text-gold transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                  {d.circular.label} <span className="font-normal text-white/60">(PDF)</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : null}
            </div>

            {d?.organiser ? <p className="mt-6 text-sm text-white/55">Organised by {d.organiser}.</p> : null}
          </Reveal>

          {d?.poster ? (
            <div className="order-first lg:order-none">
              <a
                href={d.poster.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open the official poster (new tab)"
                className="group/poster relative mx-auto block w-full max-w-[250px] focus-visible:outline-none sm:max-w-[290px] lg:max-w-[340px]"
              >
                {/* Two cards fanned out behind the poster */}
                <span aria-hidden="true" className="absolute inset-0 -rotate-6 rounded-[1.6rem] bg-gold/15 ring-1 ring-gold/40 transition duration-700 ease-out group-hover/poster:-rotate-9" />
                <span aria-hidden="true" className="absolute inset-0 rotate-6 rounded-[1.6rem] bg-white/[0.05] ring-1 ring-white/15 transition duration-700 ease-out group-hover/poster:rotate-9" />
                <span className="relative block motion-safe:animate-float">
                  <span className="relative block rotate-2 overflow-hidden rounded-[1.4rem] shadow-[0_30px_60px_rgba(0,0,0,0.45)] ring-4 ring-white/15 transition duration-500 ease-out group-hover/poster:rotate-0 group-hover/poster:scale-[1.03] group-focus-visible/poster:ring-gold">
                    <Image src={d.poster.src} alt={d.poster.alt} width={d.poster.width} height={d.poster.height} sizes="(min-width: 1024px) 340px, 290px" className="h-auto w-full" />
                    {/* Glint that crosses the poster on hover */}
                    <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1/2 -translate-x-[150%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-1000 ease-out group-hover/poster:translate-x-[320%]" />
                  </span>
                </span>
                <span className="absolute -bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-navy px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-gold shadow-[0_10px_24px_rgba(4,15,42,0.5)] ring-1 ring-gold/40">
                  Official poster
                </span>
              </a>
            </div>
          ) : null}
        </div>
      </article>
    </Reveal>
  );
}
