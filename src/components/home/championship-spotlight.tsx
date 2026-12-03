import type { CSSProperties } from "react";
import { ChampionshipCopy, championshipText } from "@/components/fixtures/championship-banner";
import { PosterShowcase } from "@/components/fixtures/poster-showcase";
import { dateRange } from "@/components/fixtures/tournament-card";
import { GroundWatermark } from "@/components/layout/ground-watermark";
import type { ChampionshipDetails } from "@/lib/data/championships";
import type { TournamentSummary } from "@/lib/queries/fixtures";
import { cn } from "@/lib/utils";

/* Fixed positions (no randomness, so server and browser draw the same): left %, size px, delay s, duration s. */
const sparks: [number, number, number, number][] = [
  [4, 3, 0, 10], [11, 2, 4.2, 12], [18, 4, 1.6, 9], [26, 2, 6.8, 13], [33, 3, 3.1, 11], [41, 2, 8.4, 10],
  [48, 3, 0.9, 12], [55, 2, 5.5, 9], [62, 4, 2.4, 11], [69, 2, 7.6, 13], [75, 3, 4.8, 10], [82, 2, 1.2, 12],
  [88, 4, 6.1, 9], [94, 2, 3.7, 11], [22, 3, 9.2, 12], [58, 3, 9.8, 10], [36, 2, 10.6, 11], [79, 3, 11.2, 13],
];

/** Gold four-point star between ribbon phrases. */
function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={cn("size-3.5 shrink-0", className)}>
      <path d="M8 0c.6 3.9 2.1 6 8 8-5.9 2-7.4 4.1-8 8-.6-3.9-2.1-6-8-8 5.9-2 7.4-4.1 8-8Z" fill="currentColor" />
    </svg>
  );
}

/** A slanted ribbon of phrases scrolling sideways, like a stadium LED board. Decorative: the same facts are in the copy. */
function Ribbon({ items, tone, reverse, className }: { items: string[]; tone: "gold" | "navy"; reverse?: boolean; className?: string }) {
  const row = (key: number) => (
    <div key={key} className="flex shrink-0 items-center gap-6 pr-6">
      {items.map((it) => (
        <span key={it} className="flex items-center gap-6 whitespace-nowrap">
          {it}
          <Star className={tone === "gold" ? "text-navy/70" : "text-gold"} />
        </span>
      ))}
    </div>
  );
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative left-1/2 w-[112%] -translate-x-1/2 overflow-hidden py-3 text-[13px] font-bold uppercase tracking-[0.24em] shadow-[0_10px_30px_rgba(4,15,42,0.45)]",
        tone === "gold" ? "bg-[linear-gradient(90deg,#c99b43,#f3d58c_50%,#c99b43)] text-navy" : "bg-navy-deep text-white/85 ring-1 ring-white/10",
        className,
      )}
    >
      <div className={cn("flex w-max motion-safe:animate-marquee", reverse && "[animation-direction:reverse]")} style={{ "--marquee-duration": "48s" } as CSSProperties}>
        {[0, 1, 2, 3].map(row)}
      </div>
    </div>
  );
}

/** A floodlight on a mast: a panel of lamps that flickers now and then. */
function Floodlight({ id, className, delay }: { id: string; className?: string; delay?: string }) {
  return (
    <svg viewBox="0 0 64 120" aria-hidden="true" className={cn("w-12", className)} style={{ animationDelay: delay }}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor="#fffbe8" />
          <stop offset="1" stopColor="#fff3cf" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="30" y="38" width="4" height="82" fill="rgba(255,255,255,0.18)" />
      <rect x="4" y="4" width="56" height="36" rx="5" fill="#0b2550" stroke="rgba(217,174,86,0.6)" strokeWidth="1.5" />
      {[0, 1, 2, 3].flatMap((c) =>
        [0, 1, 2].map((r) => <circle key={`${c}-${r}`} cx={13 + c * 13} cy={13 + r * 9} r="4" fill="#fff6d8" />),
      )}
      <circle cx="32" cy="22" r="30" fill={`url(#${id})`} opacity="0.45" />
    </svg>
  );
}

/**
 * Home-page banner for the next championship, full width under the ground: scrolling gold ribbons top
 * and bottom, floodlights that flicker, sparks rising, a ball flying across in an arc, big lettering
 * drifting behind, the rising gold title with a live countdown, and the poster in a tilting frame.
 */
export function ChampionshipSpotlight({ t, d }: { t: TournamentSummary; d?: ChampionshipDetails }) {
  const { ticket, badge, headline } = championshipText(t, d);
  const ribbon = [headline.lead, headline.main, [d?.category, t.season].filter(Boolean).join(" · "), t.venue ?? t.city ?? "", dateRange(t, "long")].filter(Boolean);
  const backdropWord = [t.city, t.endDate?.slice(0, 4)].filter(Boolean).join(" ") || "Super 7";

  return (
    <section aria-label="Next championship" className="relative isolate overflow-hidden bg-[#071a3d] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_82%_25%,rgba(44,103,196,0.55),transparent_70%),radial-gradient(45%_60%_at_8%_85%,rgba(28,79,160,0.45),transparent_70%),linear-gradient(180deg,#0b2550,#061634)]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(55%_70%_at_25%_45%,#000,transparent)]" />
        <GroundWatermark className="parallax-slow absolute -right-56 top-0 w-[980px] text-white/[0.05]" />

        {/* Big lettering drifting behind the content */}
        <p className="absolute -bottom-6 left-0 whitespace-nowrap font-heading text-[26vw] font-bold uppercase leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.07)] motion-safe:animate-drift lg:text-[15rem]">
          {backdropWord}
        </p>

        {/* Floodlights with their beams */}
        <Floodlight id="lamp-glow-left" className="absolute left-[3%] top-20 hidden motion-safe:animate-flicker lg:block" />
        <Floodlight id="lamp-glow-right" className="absolute right-[3%] top-20 hidden motion-safe:animate-flicker lg:block" delay="-2.7s" />
        <span className="absolute left-[2%] top-16 h-[140%] w-56 origin-top rotate-[28deg] bg-[linear-gradient(180deg,rgba(255,240,196,0.32),rgba(255,240,196,0.06)_50%,transparent_78%)] blur-2xl motion-safe:animate-beam" />
        <span className="absolute right-[2%] top-16 h-[140%] w-56 origin-top -rotate-[28deg] bg-[linear-gradient(180deg,rgba(255,240,196,0.28),rgba(255,240,196,0.05)_50%,transparent_78%)] blur-2xl [animation-delay:-3.5s] motion-safe:animate-beam" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-1/3 skew-x-[-18deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.07),transparent)] motion-safe:animate-sweep" />
        </div>

        {/* Gold sparks rising */}
        {sparks.map(([left, size, delay, duration], i) => (
          <span
            key={i}
            className="absolute bottom-0 rounded-full bg-gold opacity-0 shadow-[0_0_10px_rgba(217,174,86,0.9)] motion-safe:animate-rise"
            style={{ left: `${left}%`, width: size, height: size, animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
          />
        ))}

        {/* A ball hit across the ground every few seconds: X moves straight, Y arcs, the ball spins */}
        <div className="absolute inset-0 hidden sm:block motion-safe:animate-ball-x">
          <div className="absolute inset-0 motion-safe:animate-ball-y">
            <span className="absolute left-0 top-[80%] block -translate-x-full opacity-0 motion-safe:animate-ball-fade">
              <span className="absolute right-[60%] top-1/2 h-1 w-28 -translate-y-1/2 rounded-full bg-gradient-to-l from-white/45 to-transparent" />
              <svg viewBox="0 0 24 24" className="relative size-6 drop-shadow-[0_4px_10px_rgba(178,34,52,0.6)] motion-safe:animate-[spin_0.7s_linear_infinite]">
                <circle cx="12" cy="12" r="11" fill="#b22234" />
                <path d="M5 4.5c3 2.5 3 12.5 0 15M19 4.5c-3 2.5-3 12.5 0 15" stroke="#f6e7c8" strokeWidth="1.2" strokeDasharray="1.6 1.6" fill="none" />
                <circle cx="8.5" cy="8" r="3" fill="rgba(255,255,255,0.25)" />
              </svg>
            </span>
          </div>
        </div>

        <div className="absolute -bottom-40 left-1/4 size-[520px] rounded-full bg-gold/15 blur-[130px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(0deg,rgba(4,15,42,0.6),transparent)]" />
      </div>

      <Ribbon items={ribbon} tone="gold" className="-rotate-[1.2deg] mt-6" />

      <div className={cn("mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-14 sm:px-6 lg:gap-10 lg:pb-24 lg:pt-16", d?.poster && "lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.85fr)]")}>
        <ChampionshipCopy t={t} d={d} eyebrow="Next championship" size="xl" />
        {d?.poster ? (
          <div className="order-first px-8 pt-6 sm:px-0 lg:order-none lg:pt-0">
            <PosterShowcase poster={d.poster} ticket={ticket} badge={badge} id={`badge-${t.slug}-home`} className="max-w-[250px] sm:max-w-[300px] lg:max-w-[360px]" />
          </div>
        ) : null}
      </div>

      <Ribbon items={ribbon} tone="navy" reverse className="mb-6 rotate-[0.8deg]" />
    </section>
  );
}
