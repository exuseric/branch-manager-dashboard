import {
  getAgentStatsAction,
  getAgentWithLeads,
  getBranchesAction,
  getBranchWithLeadsAction,
} from "@/app/(pages)/(homepage)/actions/actions";
import { ChartSectionHeader, Heading } from "@/components/shared/chart-section-header";
import {
  DataSection,
  LeftSection,
  RightSection,
  SectionFilters,
  SectionHeader,
} from "@/components/shared/data-section";
import DonutChart from "@/components/shared/donut-chart";
import DropdownFilter from "@/components/shared/dropdown-filter";
import LineChart from "@/components/shared/line-chart";
import { getDonutChartData, getLeadsConversionData } from "@/lib/utils";
export default async function LeadsByBranch() {
  const { unformatted: stats } = await getAgentStatsAction();
  const { leads: agentLeads } = await getAgentWithLeads();
  const { leads } = await getBranchWithLeadsAction();
  const branchData = await getBranchesAction();
  const branches = branchData.map(({ branch }) => branch);

  const lineChartData = getLeadsConversionData(leads);
  const donutChartData = getDonutChartData(agentLeads);

  const filters = [
    {
      id: "branches-filter",
      label: "Branch",
      paramKey: "branchId",
      values: branches,
    },
  ];
  return (
    <DataSection>
      <LeftSection>
        <SectionHeader>
          <h3>Leads by branch</h3>
          <SectionFilters>
            {filters.map((filter) => (
              <DropdownFilter key={filter.id} label={filter.label} filters={filter.values} paramKey={filter.paramKey} />
            ))}
          </SectionFilters>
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
