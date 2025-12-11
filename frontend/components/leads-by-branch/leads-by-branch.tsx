import DonutChart from "@/components/shared/donut-chart";
import LineChart from "@/components/shared/line-chart";
import DropdownFilter from "@/components/shared/dropdown-filter";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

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

export default function LeadsByBranch() {
  return (
    <div className="chart-banner">
      <div className="chart min-h-60 p-4">
        <header className="flex flex-row justify-between items-center w-full">
          <h3 className="text-lg font-normal">Leads Status</h3>
          <div className="flex flex-row items-center justify-end gap-x-4">
            <DropdownFilter label="Branch" />
            <DropdownFilter label="Filter By..." />
            <Button size="icon">
              <Download />
            </Button>
          </div>
        </header>
        <LineChart data={lineChartData} />
      </div>

      <div className="chart min-h-60 h-max py-3 px-4 border-l border-l-neutral-200">
        <header className="flex flex-row justify-between items-center pb-4">
          <h3 className="text-lg font-normal">Leads Status</h3>
          <div className="flex flex-row items-center justify-end gap-x-4">
            <p className="uppercase text-sm">
              Total Leads: {donutChartData.reduce((acc, curr) => acc + curr.value, 0)}
            </p>
            <Button size="icon">
              <Download />
            </Button>
          </div>
        </header>
        <DonutChart data={donutChartData} />
      </div>
    </div>
  );
}
