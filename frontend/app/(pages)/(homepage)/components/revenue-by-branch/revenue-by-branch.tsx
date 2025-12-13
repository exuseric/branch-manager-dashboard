import { getBranchWithLeadsAction } from "@/app/(pages)/(homepage)/actions/actions";
import { DataSection, LeftSection, RightSection, SectionHeader } from "@/components/shared/data-section";
import LineChart from "@/components/shared/line-chart";
import TabTable from "@/components/shared/tab-table/tab-table";
import { getLeadsRevenueData } from "@/lib/utils";

const lineChartData = [
  {
    id: "Conversion rate",

    color: "var(--chart-4)",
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

  const lineChartData = getLeadsRevenueData(leads);

  console.log(lineChartData);

  return (
    <DataSection>
      <LeftSection>
        <SectionHeader>
          <h3>Revenue by branch</h3>
          {/* <SectionFilters>
            <DropdownFilter label="Branch" />
          </SectionFilters> */}
        </SectionHeader>
        <LineChart data={lineChartData} legend={false} />
      </LeftSection>

      <RightSection className="p-0">
        <TabTable data={rankings} />
      </RightSection>
    </DataSection>
  );
}
