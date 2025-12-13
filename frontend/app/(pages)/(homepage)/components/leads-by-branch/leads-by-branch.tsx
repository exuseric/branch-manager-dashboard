import {
  getAgentStatsAction,
  getAgentWithLeads,
  getBranchWithLeadsAction,
} from "@/app/(pages)/(homepage)/actions/actions";
import { ChartSectionHeader, Heading } from "@/components/shared/chart-section-header";
import { DataSection, LeftSection, RightSection, SectionHeader } from "@/components/shared/data-section";
import DonutChart from "@/components/shared/donut-chart";
import LineChart from "@/components/shared/line-chart";
import { groupByDay, toOrdinal } from "@/lib/format-date-data";
import { getDonutChartData } from "@/lib/utils";
import { Lead } from "@/types";

const donutChartData = [
  {
    id: "open",
    label: "Open",
    value: 40,
    color: "var(--chart-1)",
  },
  {
    id: "closed",
    label: "Closed",
    value: 15,
    color: "var(--chart-2)",
  },
  {
    id: "product/service sold",
    label: "Product/service sold",
    value: 5,
    color: "var(--chart-3)",
  },
  {
    id: "to callback later",
    label: "To Callback Later",
    value: 1,
    color: "var(--chart-4)",
  },
];

export const lineChartData = [
  {
    id: "Conversion rate",
    color: "var(--chart-5)",
    data: [
      { x: "1st", y: 300 },
      { x: "2nd", y: 2600 },
      { x: "3rd", y: 1800 },
      { x: "4th", y: 2400 },
      { x: "5th", y: 4800 },
      { x: "6th", y: 2700 },
      { x: "7th", y: 3900 },
    ],
  },
  {
    id: "Leads",
    color: "var(--chart-1)",
    data: [
      { x: "1st", y: 800 },
      { x: "2nd", y: 4200 },
      { x: "3rd", y: 2800 },
      { x: "4th", y: 3300 },
      { x: "5th", y: 6000 },
      { x: "6th", y: 4100 },
      { x: "7th", y: 5000 },
    ],
  },
];

export default async function LeadsByBranch() {
  const { unformatted: stats } = await getAgentStatsAction();
  const { leads: agentLeads } = await getAgentWithLeads();
  const { leads } = await getBranchWithLeadsAction();
  // const stats = await getBranchesAction()
  //
  console.log(agentLeads, stats);

  const groupedByDay = groupByDay(leads);
  const sortedDays = Object.keys(groupedByDay).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());

  const leadsSeries = sortedDays.map((date) => ({
    x: toOrdinal(new Date(date).getDate()),
    y: groupedByDay[date].length,
  }));

  const conversionSeries = sortedDays.map((date) => {
    const dayLeads = groupedByDay[date];
    const converted = dayLeads.filter((lead: Lead) => lead.contacted === true || lead.status === "closed").length;

    return {
      x: toOrdinal(new Date(date).getDate()),
      y: Math.round((converted / dayLeads.length) * 100), // percentage
    };
  });

  const lineChartData = [
    {
      id: "Conversion rate",
      color: "var(--chart-5)",
      data: conversionSeries,
    },
    {
      id: "Leads",
      color: "var(--chart-1)",
      data: leadsSeries,
    },
  ];

  const donutChartData = getDonutChartData(agentLeads);

  return (
    <DataSection>
      <LeftSection>
        <SectionHeader>
          <h3>Leads by branch</h3>
          {/* <SectionFilters>
            <DropdownFilter label="Branch" />
            <DropdownFilter label="Filter By..." />
          </SectionFilters> */}
        </SectionHeader>
        <LineChart data={lineChartData} />
      </LeftSection>
      <RightSection>
        <ChartSectionHeader>
          <Heading>
            <h3>Leads Status</h3>
            <p className="uppercase text-sm font-semibold">Total Leads: {stats.totalLeads}</p>
          </Heading>
        </ChartSectionHeader>
        <DonutChart data={donutChartData} />
      </RightSection>
    </DataSection>
  );
}
