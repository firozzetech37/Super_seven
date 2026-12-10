/**
 * Extra details for a championship page, the home-page banner and the Fixtures page, keyed by the
 * tournament's web address (slug in Admin → Fixtures). Name, dates and venue come from the database;
 * this adds what the circular says. A tournament without an entry here still gets its normal page.
 */

export type KeyDate = { when: string; title: string; text: string };

export type TeamNote = {
  icon: "flag" | "bed" | "sun" | "rupee" | "scale" | "trophy";
  title: string;
  text: string;
};

export type ChampionshipDetails = {
  /** The banner title in two lines: a white lead-in and the big gold name. */
  headline: { lead: string; main: string };
  /** "21st" */
  edition: string;
  /** "Men" */
  category: string;
  /** First ball for the countdown (India time). The circular gives no start time, so midnight. */
  startsAt: string;
  /** End of the last day (India time); the banner says "Live now" until then. */
  endsAt: string;
  poster: { src: string; width: number; height: number; alt: string };
  organiser: string;
  circular: { label: string; reference: string; dated: string; href: string; pages: number; size: string };
  keyDates: KeyDate[];
  forTeams: TeamNote[];
  /** Names and roles only; phone numbers stay in the circular. */
  contacts: { name: string; role: string }[];
  /**
   * Pop-up when someone opens the website: shown once a day per visitor, between `from` and `until`
   * (India dates, both included), closing itself after `seconds`. Leave out for no pop-up.
   */
  popup?: { from: string; until: string; seconds: number };
};

export const championships: Record<string, ChampionshipDetails> = {
  "senior-national-puri-2026-27": {
    headline: { lead: "21st Senior National", main: "Super 7 Cricket Championship" },
    edition: "21st",
    category: "Men",
    startsAt: "2027-01-24T00:00:00+05:30",
    endsAt: "2027-01-27T23:59:59+05:30",
    poster: {
      src: "/tournaments/senior-national-puri-2026-27/poster-puri-2027.jpg",
      width: 1170,
      height: 1280,
      alt: "Poster: 21st Senior National Super 7 Cricket Championship, Men 2026-27, 24 to 27 January 2027 at Jagannath Cricket Stadium, Puri, Odisha",
    },
    organiser: "Odisha Super Seven Cricket Association, under the guidance of SSCFI",
    circular: {
      label: "Circular No. 03",
      reference: "C-03/SSCFI/2026-27",
      dated: "1 December 2026",
      href: "https://rxhnebkkjtmhbpxdelyo.supabase.co/storage/v1/object/public/documents/files/1671db9d-6d2f-45a6-ab08-96a54cb55e83.pdf",
      pages: 2,
      size: "2.9 MB",
    },
    keyDates: [
      {
        when: "By 5 Jan 2027",
        title: "Send arrival details",
        text: "Officials, members and teams tell the Organising Committee and the SSCFI Secretary General their train, arrival date and time.",
      },
      {
        when: "23 Jan 2027 · by 1:00 pm",
        title: "Teams report in Puri",
        text: "State secretaries hand in signed entry forms with two stamp-size colour photos of every player. The Technical Committee draws the fixtures at the venue.",
      },
      {
        when: "24–27 Jan 2027",
        title: "The championship",
        text: "Four days at Jagannath Cricket Stadium, with a march past of every state. Trophies and medals at the closing ceremony.",
      },
      {
        when: "27 Jan 2027 · evening",
        title: "Teams released",
        text: "Teams travel home on their own return reservations, booked at their own expense.",
      },
    ],
    forTeams: [
      {
        icon: "flag",
        title: "Uniform and flags",
        text: "Bring two flags of your state or unit for the march past. Players wear numbered uniforms in state colours; no team plays without one.",
      },
      {
        icon: "bed",
        title: "Boarding and meals",
        text: "Free unfurnished boarding and lodging for 14 per team (12 players, a manager and a coach), from a day before to half a day after. Meals with mess coupons given at registration.",
      },
      {
        icon: "sun",
        title: "Weather and kit",
        text: "Normal weather, 16°C to 29°C. Bring your own bedding and essentials.",
      },
      {
        icon: "rupee",
        title: "Fees and dues",
        text: "Team entry ₹2,000 and registration ₹14,000 per team, plus the ₹2,000 annual subscription if not yet paid. Teams with dues outstanding cannot play.",
      },
      {
        icon: "scale",
        title: "Rules and protests",
        text: "SSCFI rules apply. The Technical Committee settles disputes: a protest, with the observer's report and a ₹2,500 fee, within one hour of the match.",
      },
      {
        icon: "trophy",
        title: "Trophies and medals",
        text: "Certificates and challenge trophies with medals for the winner, runner-up and second runner-up, presented at the closing ceremony.",
      },
    ],
    popup: { from: "2026-12-10", until: "2026-12-19", seconds: 8 },
    contacts: [
      { name: "Umakant Nayak", role: "Organising President" },
      { name: "Pradipta Sahoo", role: "Organising Secretary" },
      { name: "Umesh Mishra", role: "Convener" },
    ],
  },
};

export const championshipFor = (slug: string): ChampionshipDetails | undefined => championships[slug];
