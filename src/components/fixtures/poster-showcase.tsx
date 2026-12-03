import Image from "next/image";
import type { ChampionshipDetails } from "@/lib/data/championships";
import { cn } from "@/lib/utils";
import { Tilt } from "./tilt";

/** Round badge with text running round a spinning ring and the SSCFI emblem in the middle. */
export function SpinBadge({ text, id, className }: { text: string; id: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("grid place-items-center rounded-full bg-navy-deep/90 shadow-[0_16px_36px_rgba(4,15,42,0.55)] ring-1 ring-gold/50 backdrop-blur", className)}
    >
      <svg viewBox="0 0 120 120" className="absolute inset-0 size-full motion-safe:animate-[spin_18s_linear_infinite]">
        <defs>
          <path id={id} d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
        </defs>
        <text fill="#d9ae56" fontSize="9.5" fontWeight="700" letterSpacing="1.2">
          <textPath href={`#${id}`} textLength="276" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="relative size-[46%] overflow-hidden rounded-full bg-white ring-2 ring-gold">
        <Image src="/brand/logo-emblem.png" alt="" width={64} height={64} className="size-full object-cover" />
      </span>
    </span>
  );
}

/**
 * The official poster, presented like a banner: a slowly turning gold aura, a gold border that runs
 * round the frame, a 3D tilt and glare that follow the mouse, fanned cards behind it, a spinning
 * badge on one corner and a floating date ticket on the other.
 */
export function PosterShowcase({
  poster,
  badge,
  ticket,
  id,
  className,
}: {
  poster: ChampionshipDetails["poster"];
  badge?: string;
  ticket?: { big: string; small: string };
  /** Unique per page: names the badge's text path. */
  id: string;
  className?: string;
}) {
  return (
    <div className={cn("relative mx-auto w-full", className)}>
      {/* Aura: two colours turning slowly behind everything */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-12 rounded-full bg-[conic-gradient(from_0deg,transparent,rgba(217,174,86,0.55),transparent_32%,rgba(44,103,196,0.65),transparent_68%,rgba(217,174,86,0.4),transparent)] opacity-80 blur-3xl motion-safe:animate-[spin_14s_linear_infinite]"
      />

      <Tilt>
        <a
          href={poster.src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the official poster (new tab)"
          className="group/poster relative block focus-visible:outline-none"
        >
          <span aria-hidden="true" className="absolute inset-0 -rotate-6 rounded-[1.6rem] bg-gold/15 ring-1 ring-gold/40 transition duration-700 ease-out group-hover/poster:-rotate-9" />
          <span aria-hidden="true" className="absolute inset-0 rotate-6 rounded-[1.6rem] bg-white/[0.05] ring-1 ring-white/15 transition duration-700 ease-out group-hover/poster:rotate-9" />
          <span className="relative block motion-safe:animate-float">
            {/* Gold border running round the frame: a spinning gradient seen through a 3px gap */}
            <span className="relative block rotate-2 overflow-hidden rounded-[1.5rem] p-[3px] shadow-[0_34px_70px_rgba(0,0,0,0.5)] transition duration-500 ease-out group-hover/poster:rotate-0 group-focus-visible/poster:ring-4 group-focus-visible/poster:ring-gold">
              <span aria-hidden="true" className="absolute -inset-[50%] bg-[conic-gradient(from_0deg,#d9ae56,#fff3cf,#1c4fa0,#0b2550,#d9ae56)] motion-safe:animate-[spin_5s_linear_infinite]" />
              <span className="relative block overflow-hidden rounded-[1.3rem]">
                <Image src={poster.src} alt={poster.alt} width={poster.width} height={poster.height} sizes="(min-width: 1024px) 360px, 290px" className="h-auto w-full" />
                {/* Glare that follows the pointer (Tilt sets --gx/--gy) */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_var(--gx,50%)_var(--gy,0%),rgba(255,255,255,0.35),transparent_45%)] opacity-0 transition-opacity duration-300 group-hover/poster:opacity-100"
                />
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1/2 -translate-x-[150%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-1000 ease-out group-hover/poster:translate-x-[320%]" />
              </span>
            </span>
          </span>
        </a>
      </Tilt>

      {badge ? <SpinBadge text={badge} id={id} className="absolute -left-12 -top-12 size-20 sm:-left-16 sm:-top-14 sm:size-24 lg:-left-20 lg:-top-16 lg:size-32" /> : null}

      {ticket ? (
        <span aria-hidden="true" className="absolute -right-3 bottom-[18%] motion-safe:animate-float-slow sm:-right-8">
          <span className="relative block -rotate-6 rounded-2xl bg-[linear-gradient(135deg,#f3d58c,#d9ae56_45%,#c99b43)] px-4 py-3 text-center text-navy shadow-[0_18px_40px_rgba(4,15,42,0.5)] ring-1 ring-white/50">
            {/* Ticket notches */}
            <span className="absolute -left-2 top-1/2 size-4 -translate-y-1/2 rounded-full bg-navy-deep" />
            <span className="absolute -right-2 top-1/2 size-4 -translate-y-1/2 rounded-full bg-navy-deep" />
            <span className="block font-heading text-2xl font-bold leading-none sm:text-3xl">{ticket.big}</span>
            <span className="mt-1 block border-t border-dashed border-navy/30 pt-1 text-[10px] font-bold uppercase tracking-[0.2em]">{ticket.small}</span>
          </span>
        </span>
      ) : null}

      <span className="absolute -bottom-5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-navy px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-gold shadow-[0_10px_24px_rgba(4,15,42,0.5)] ring-1 ring-gold/40">
        Official poster
      </span>
    </div>
  );
}
