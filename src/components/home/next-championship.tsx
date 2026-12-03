import { ChampionshipBanner } from "@/components/fixtures/championship-banner";
import { championshipFor } from "@/lib/data/championships";
import { getNextTournament } from "@/lib/queries/fixtures";

/** Home-page banner for the next championship, right under the ground. Disappears once it has finished. */
export async function NextChampionship() {
  const t = await getNextTournament();
  if (!t) return null;
  return (
    <section aria-label="Next championship" className="bg-white pt-10 lg:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ChampionshipBanner t={t} d={championshipFor(t.slug)} />
      </div>
    </section>
  );
}
