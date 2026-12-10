import { championshipText, championshipWindow } from "@/components/fixtures/championship-banner";
import { dateRange } from "@/components/fixtures/tournament-card";
import { championshipFor } from "@/lib/data/championships";
import { getNextTournament } from "@/lib/queries/fixtures";
import { ChampionshipPopup } from "./championship-popup";

/** Puts the next championship's pop-up on every site page when its details ask for one (data/championships.ts). */
export async function ChampionshipPopupGate() {
  const t = await getNextTournament();
  const d = t ? championshipFor(t.slug) : undefined;
  if (!t || !d?.popup) return null;
  const { headline } = championshipText(t, d);
  const when = championshipWindow(t, d);
  return (
    <ChampionshipPopup
      data={{
        slug: t.slug,
        lead: headline.lead,
        main: headline.main,
        dates: dateRange(t, "long"),
        venue: t.venue ?? t.city ?? "",
        poster: d.poster,
        circular: { label: d.circular.label, href: d.circular.href },
        ...when,
        ...d.popup,
      }}
    />
  );
}
