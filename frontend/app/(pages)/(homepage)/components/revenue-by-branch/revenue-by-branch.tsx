import { getBranchesAction, getBranchWithLeadsAction } from "@/app/(pages)/(homepage)/actions/actions";
import {
  DataSection,
  LeftSection,
  RightSection,
  SectionFilters,
  SectionHeader,
} from "@/components/shared/data-section";
import LineChart from "@/components/shared/line-chart";
import TabTable from "@/components/shared/tab-table/tab-table";
import { getLeadsRevenueData } from "@/lib/utils";
import DropdownFilter from "@/components/shared/dropdown-filter";

export const rankings = [
  {
    id: 1,
    agentName: "Jane Doe",
    branch: {
      target: 4000,
      realised: 3500,
      trend: "up", // or "down"
    },
    country: {
      target: 4000,
      realised: 3500,
      trend: "down",
    },
  },
  {
    id: 2,
    agentName: "Jane Doe",
    branch: {
      target: 4000,
      realised: 3500,
      trend: "up",
    },
    country: {
      target: 4000,
      realised: 3500,
      trend: "down",
    },
  },
  {
    id: 3,
    agentName: "Jane Doe",
    branch: {
      target: 4000,
      realised: 3500,
      trend: "up",
    },
    country: {
      target: 4000,
      realised: 3500,
      trend: "down",
    },
  },
  {
    id: 4,
    agentName: "Jane Doe",
    branch: {
      target: 4000,
      realised: 3500,
      trend: "up",
    },
    country: {
      target: 4000,
      realised: 3500,
      trend: "down",
    },
  },
  {
    id: 5,
    agentName: "Jane Doe",
    branch: {
      target: 4000,
      realised: 3500,
      trend: "up",
    },
    country: {
      target: 4000,
      realised: 3500,
      trend: "down",
    },
  },
  {
    id: 6,
    agentName: "Jane Doe",
    branch: {
      target: 4000,
      realised: 3500,
      trend: "up",
    },
    country: {
      target: 4000,
      realised: 3500,
      trend: "down",
    },
  },
];

export default async function RevenueByBranch() {
  const { leads } = await getBranchWithLeadsAction();
  const branchData = await getBranchesAction();
  const branches = branchData.map(({ branch }) => branch);
  const lineChartData = getLeadsRevenueData(leads);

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
          <h3>Revenue by branch</h3>
          <SectionFilters>
            {filters.map((filter) => (
              <DropdownFilter key={filter.id} label={filter.label} filters={filter.values} paramKey={filter.paramKey} />
            ))}
          </SectionFilters>
        </SectionHeader>
        <LineChart data={lineChartData} legend={false} />
      </LeftSection>

      <RightSection className="p-0">
        <TabTable data={rankings} />
      </RightSection>
    </DataSection>
  );
}
