import Image from "next/image";
import { ArrowUpRight, BedDouble, FileText, Flag, IndianRupee, Scale, Sun, Trophy, UsersRound, type LucideIcon } from "lucide-react";
import { GroundWatermark } from "@/components/layout/ground-watermark";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";
import type { ChampionshipDetails, KeyDate, TeamNote } from "@/lib/data/championships";
import { cn } from "@/lib/utils";

const noteIcons: Record<TeamNote["icon"], LucideIcon> = { flag: Flag, bed: BedDouble, sun: Sun, rupee: IndianRupee, scale: Scale, trophy: Trophy };

/**
 * The circular's key dates as a timeline: a row of four steps on the Fixtures page (stacked on phones),
 * a vertical list on the championship page. A gold line draws through the numbered stops.
 */
export function KeyDates({ items, layout = "column" }: { items: KeyDate[]; layout?: "row" | "column" }) {
  const row = layout === "row";
  return (
    <Reveal as="ol" stagger={110} className={cn("relative", row ? "grid gap-6 md:grid-cols-4 md:gap-5" : "space-y-2")}>
      {items.map((k, i) => (
        <li key={k.title} className={cn("group relative flex gap-4", row ? "md:flex-col md:gap-0" : "pb-6 last:pb-0")}>
          {/* Connector to the next stop */}
          {i < items.length - 1 ? (
            <span
              aria-hidden="true"
              className={cn(
                "absolute bg-[linear-gradient(180deg,#d9ae56,rgba(217,174,86,0.15))]",
                row
                  ? "left-[1.375rem] top-12 h-[calc(100%-1.5rem)] w-px md:left-12 md:top-[1.375rem] md:h-px md:w-[calc(100%-1.75rem)] md:bg-[linear-gradient(90deg,#d9ae56,rgba(217,174,86,0.15))]"
                  : "left-[1.375rem] top-12 h-[calc(100%-2.5rem)] w-px",
              )}
            />
          ) : null}
          <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full bg-navy font-heading text-lg font-bold text-gold shadow-[0_0_0_5px_rgba(217,174,86,0.18),0_10px_22px_rgba(15,46,99,0.25)] ring-2 ring-gold transition duration-300 group-hover:scale-110">
            {i + 1}
          </span>
          <div className={cn("min-w-0 rounded-2xl transition duration-300", row ? "md:mt-5" : "pt-1")}>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-royal">{k.when}</p>
            <h3 className="mt-1 font-heading text-xl font-bold leading-snug text-navy">{k.title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{k.text}</p>
          </div>
        </li>
      ))}
    </Reveal>
  );
}

/** The circular, the poster and the organising committee beside the key dates on the championship page. */
function Sidebar({ d }: { d: ChampionshipDetails }) {
  return (
    <div className="space-y-5">
      <Reveal from="right">
        <a
          href={d.circular.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative isolate flex items-center gap-4 overflow-hidden rounded-3xl bg-stadium p-5 text-white shadow-[0_24px_50px_rgba(15,46,99,0.28)] ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_rgba(15,46,99,0.35)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold sm:p-6"
        >
          <GroundWatermark className="absolute -right-16 -top-12 -z-10 w-64 text-white/[0.07] transition-transform duration-700 group-hover:-rotate-3 group-hover:scale-110" />
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold text-navy shadow-[0_10px_24px_rgba(217,174,86,0.35)] transition duration-300 group-hover:-rotate-6">
            <FileText className="size-7" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-gold">Official circular</span>
            <span className="mt-0.5 block font-heading text-xl font-bold">{d.circular.label}</span>
            <span className="mt-1 block text-sm text-white/65">
              Ref. {d.circular.reference} · {d.circular.dated}
            </span>
            <span className="block text-sm text-white/65">
              PDF · {d.circular.pages} pages · {d.circular.size}
            </span>
          </span>
          <ArrowUpRight className="size-5 shrink-0 text-gold transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </Reveal>

      <Reveal from="right" delay={100} className="grid grid-cols-[auto_1fr] items-center gap-5 rounded-3xl bg-white p-5 shadow-[0_12px_30px_rgba(15,46,99,0.07)] ring-1 ring-line sm:p-6">
        <a href={d.poster.src} target="_blank" rel="noopener noreferrer" className="group block w-28 overflow-hidden rounded-2xl shadow-[0_14px_30px_rgba(15,46,99,0.2)] ring-1 ring-line sm:w-32">
          <Image src={d.poster.src} alt={d.poster.alt} width={d.poster.width} height={d.poster.height} sizes="128px" className="h-auto w-full transition duration-500 group-hover:scale-105" />
          <span className="sr-only">Open the full poster (new tab)</span>
        </a>
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-royal">Organised by</p>
          <p className="mt-1 font-bold leading-snug text-navy">{d.organiser}</p>
          <ul className="mt-4 space-y-2.5">
            {d.contacts.map((c) => (
              <li key={c.name} className="flex items-center gap-2.5 text-sm">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-royal/10 text-royal">
                  <UsersRound className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-bold text-navy">{c.name}</span>
                  <span className="block text-xs text-slate-500">{c.role}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-slate-500">Phone numbers for travel and local queries are in the circular.</p>
        </div>
      </Reveal>
    </div>
  );
}

/** Key dates, circular and organisers, then what every team needs to know, for a championship page. */
export function ChampionshipGuide({ d }: { d: ChampionshipDetails }) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-white py-14 lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-40 size-[520px] rounded-full bg-royal/[0.06] blur-3xl" />
        </div>
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="From the circular" title="Key dates" description="What happens when, from arrival details to the closing ceremony." />
            <div className="mt-10">
              <KeyDates items={d.keyDates} />
            </div>
          </div>
          <div className="lg:pt-24">
            <Sidebar d={d} />
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-stadium py-14 text-white lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(60%_70%_at_75%_40%,#000,transparent)]" />
          <GroundWatermark className="parallax-slow absolute -right-60 -top-16 w-[900px] text-white/[0.05]" />
          <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(217,174,86,0.7)_20%,rgba(217,174,86,0.7)_80%,transparent)]" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading tone="dark" eyebrow="For participating teams" title="Before you travel" description="The essentials from the circular. The full text, with bank details for fees, is in the PDF." />
          <Reveal stagger={90} as="ul" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {d.forTeams.map((n) => {
              const Icon = noteIcons[n.icon];
              return (
                <li
                  key={n.title}
                  className="group relative overflow-hidden rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/[0.09] hover:ring-gold/40"
                >
                  <span aria-hidden="true" className="absolute inset-x-6 top-0 h-[3px] origin-left scale-x-0 rounded-b-full bg-gradient-to-r from-gold to-gold-deep transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="grid size-12 place-items-center rounded-2xl bg-gold/15 text-gold ring-1 ring-gold/30 transition duration-300 group-hover:-rotate-6 group-hover:bg-gold group-hover:text-navy">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-xl font-bold">{n.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/70">{n.text}</p>
                </li>
              );
            })}
          </Reveal>
        </div>
      </section>
    </>
  );
}
