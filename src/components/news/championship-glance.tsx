import Link from "next/link";
import { ArrowRight, CalendarDays, FileDown, MapPin, UsersRound } from "lucide-react";
import { championshipWindow } from "@/components/fixtures/championship-banner";
import { Countdown } from "@/components/fixtures/countdown";
import { PosterShowcase } from "@/components/fixtures/poster-showcase";
import { dateRange } from "@/components/fixtures/tournament-card";
import { GroundWatermark } from "@/components/layout/ground-watermark";
import { Reveal } from "@/components/motion/reveal";
import type { ChampionshipDetails } from "@/lib/data/championships";
import type { TournamentSummary } from "@/lib/queries/fixtures";

/** The two championship buttons: details page and the circular PDF. */
export function ChampionshipButtons({ t, d, dark = false }: { t: TournamentSummary; d: ChampionshipDetails; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Link
        href={`/fixtures/${t.slug}`}
        className="cta-shine group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-bold text-navy shadow-[0_12px_26px_rgba(217,174,86,0.3)] transition duration-300 hover:-translate-y-0.5 hover:bg-gold-deep focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-royal/40"
      >
        Championship details
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
      <a
        href={d.circular.href}
        target="_blank"
        rel="noopener noreferrer"
        className={
          dark
            ? "group inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-6 py-3 font-bold text-white ring-1 ring-white/25 transition duration-300 hover:-translate-y-0.5 hover:bg-white/15 hover:ring-gold/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/60"
            : "group inline-flex items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-royal focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold"
        }
      >
        <FileDown className="size-4 text-gold transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
        Download {d.circular.label} <span className="font-normal opacity-70">(PDF)</span>
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  );
}

/**
 * News story about a championship: the whole poster in its tilting frame beside the facts that matter,
 * a live countdown and both buttons, in place of a cropped cover photo.
 */
export function ChampionshipGlance({ t, d }: { t: TournamentSummary; d: ChampionshipDetails }) {
  const when = championshipWindow(t, d);
  const facts = [
    { icon: CalendarDays, label: "Dates", value: dateRange(t, "long") },
    { icon: MapPin, label: "Venue", value: t.venue ?? t.city ?? "To be announced" },
    { icon: UsersRound, label: "Organised by", value: d.organiser },
  ];
  return (
    <Reveal from="scale" className="mt-6">
      <section aria-label="At a glance" className="relative isolate overflow-hidden rounded-[1.75rem] bg-stadium px-5 pb-8 pt-10 text-white shadow-[0_30px_70px_rgba(15,46,99,0.25)] ring-1 ring-white/10 sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <GroundWatermark className="absolute -right-40 -top-24 w-[620px] text-white/[0.05]" />
          <span className="absolute -top-24 right-[12%] h-[150%] w-40 origin-top -rotate-[22deg] bg-[linear-gradient(180deg,rgba(255,240,196,0.24),rgba(255,240,196,0.04)_55%,transparent_80%)] blur-2xl motion-safe:animate-beam" />
          <div className="absolute -bottom-32 left-1/4 size-[380px] rounded-full bg-gold/15 blur-[110px]" />
          <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(217,174,86,0.85)_20%,rgba(217,174,86,0.85)_80%,transparent)]" />
        </div>
        <div className="grid items-center gap-12 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] sm:gap-8">
          <PosterShowcase poster={d.poster} id={`badge-${t.slug}-news`} className="max-w-[230px] sm:max-w-[260px]" />
          <div className="min-w-0">
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-gold">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              At a glance
            </p>
            <dl className="mt-5 space-y-4">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-3">
                  <dt className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-gold ring-1 ring-white/15">
                    <Icon className="size-5" aria-hidden="true" />
                    <span className="sr-only">{label}</span>
                  </dt>
                  <dd className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">{label}</span>
                    <span className="block font-bold leading-snug">{value}</span>
                  </dd>
                </div>
              ))}
            </dl>
            {t.startDate ? (
              <div className="mt-6">
                <Countdown startsAt={when.startsAt} endsAt={when.endsAt} label={when.label} title="First ball in" size="sm" />
              </div>
            ) : null}
            <div className="mt-6">
              <ChampionshipButtons t={t} d={d} dark />
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
