import AgentPerformance from "@/app/(pages)/(homepage)/components/agent-performance/agent-performance";
import GlobalFilter from "@/app/(pages)/(homepage)/components/global-filter/global-filter";
import InfoBanner from "@/app/(pages)/(homepage)/components/info-banner/info-banner";
import LeadsByBranch from "@/app/(pages)/(homepage)/components/leads-by-branch/leads-by-branch";
import RevenueByBranch from "@/app/(pages)/(homepage)/components/revenue-by-branch/revenue-by-branch";
import StatsBanner from "@/app/(pages)/(homepage)/components/stats-banner/stats-banner";

export default function Home({ searchParams }: { searchParams: Record<string, string> }) {
  return (
    <section className="flex flex-col items-center justify-start gap-y-4 min-h-screen w-full h-full py-8 isolate container">
      <GlobalFilter searchParams={searchParams} />
      <StatsBanner searchParams={searchParams} />
      <InfoBanner />
      <LeadsByBranch />
      <RevenueByBranch />
      <AgentPerformance />
    </section>
  );
}
