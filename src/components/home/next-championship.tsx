import { championshipFor } from "@/lib/data/championships";
import { getNextTournament } from "@/lib/queries/fixtures";
import { ChampionshipSpotlight } from "./championship-spotlight";

/** Home-page banner for the next championship, full width right under the ground. Disappears once it has finished. */
export async function NextChampionship() {
  const t = await getNextTournament();
  if (!t) return null;
  return <ChampionshipSpotlight t={t} d={championshipFor(t.slug)} />;
}
