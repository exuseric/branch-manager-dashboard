import BarChart from "@/components/shared/bar-chart";
import {
  DataSection,
  LeftSection,
  RightSection,
  SectionFilters,
  SectionHeader,
} from "@/components/shared/data-section";
import DropdownFilter from "@/components/shared/dropdown-filter";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { EllipsisVertical } from "lucide-react";

const barChartData = [
  {
    agent: "Agent 1",
    performance: 10564,
  },
  {
    agent: "Agent 2",
    performance: 4200,
  },
  {
    agent: "Agent 3",
    performance: 7500,
  },
  {
    agent: "Agent 4",
    performance: 19000,
  },
  {
    agent: "Agent 5",
    performance: 18850,
  },
  {
    agent: "Agent 6",
    performance: 1500,
  },
  {
    agent: "Agent 7",
    performance: 9856,
  },
  {
    agent: "Agent 8",
    performance: 10500,
  },
  {
    agent: "Agent 9",
    performance: 15000,
  },
  {
    agent: "Agent 10",
    performance: 13200,
  },
  {
    agent: "Agent 11",
    performance: 7600,
  },
  {
    agent: "Agent 12",
    performance: 16800,
  },
  {
    agent: "Agent 13",
    performance: 6000,
  },
];

export default function AgentPerformance() {
  return (
    <DataSection>
      <LeftSection>
        <SectionHeader>
          <h3>Agent Performance</h3>
          {/* <SectionFilters>
            <DropdownFilter label="Branch" />
          </SectionFilters> */}
        </SectionHeader>
        <BarChart data={barChartData} legend={false} indexKey="agent" valueKey="performance" />
      </LeftSection>

      <RightSection className="p-0">
        <header className="p-4 border-b border-b-neutral-200">
          <h3>Top Performing Agents</h3>
        </header>
        <Table>
          <TableBody>
            {Array.from({ length: 6 }).map((_, idx) => (
              <TableRow key={idx} className="px-1">
                <TableCell className="py-2 text-sm">Jane Doe</TableCell>
                <TableCell className="py-2 text-sm">3.48 (days) TAT</TableCell>
                <TableCell className="py-2 text-sm">1% Conversion Rate</TableCell>
                <TableCell className="py-2 text-sm">Branch</TableCell>
                <TableCell className="py-2 text-sm">
                  <Button variant="ghost" size="icon">
                    <EllipsisVertical size={18} />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </RightSection>
    </DataSection>
  );
}
