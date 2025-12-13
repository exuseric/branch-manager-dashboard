import { getAgentStatsAction } from "@/app/(pages)/(homepage)/actions/actions";
import Stat from "./stat";

export default async function StatsBanner() {
  const { formatted } = await getAgentStatsAction();
  return (
    <div className="stats-banner default-banner  gap-y-8">
      <Stat defaultData={formatted} />
    </div>
  );
}
