import BarChart from "@/components/shared/bar-chart";
import { DataSection, LeftSection, RightSection, SectionHeader } from "@/components/shared/data-section";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { EllipsisVertical } from "lucide-react";
import {
  getAgentsAction,
  getAgentStatsAction,
  getBranchAction,
  getBranchWithAgentsAction,
} from "../../actions/actions";
import { Agent, AgentQueryResult } from "@/types";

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

export default async function AgentPerformance() {
  const data = await getAgentsAction();

  const barChartData = data.map(({ agent }) => ({ agent: agent.name, performance: agent.stats.totalLeads * 10000 }));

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
        <div className="max-h-75 overflow-y-auto">
          <Table>
            <TableBody>
              {data.map((agent, idx) => (
                <TableRow key={idx} className="px-1">
                  <TableCell className="py-2 text-sm">{agent.agent.name}</TableCell>
                  <TableCell className="py-2 text-sm">{agent.agent.stats.turnaroundDays} (days) TAT</TableCell>
                  <TableCell className="py-2 text-sm">{agent.agent.stats.conversionRate}% Conversion Rate</TableCell>
                  {/*<TableCell className="py-2 text-sm">{async () => await agentBranch(agent.agent.branchId)}</TableCell>*/}
                  <BranchCell branchId={agent.agent.branchId} />
                  <TableCell className="py-2 text-sm">
                    <Button variant="ghost" size="icon">
                      <EllipsisVertical size={18} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </RightSection>
    </DataSection>
  );
}

async function BranchCell({ branchId }: { branchId: number }) {
  const branch = await getBranchAction(branchId);
  return <TableCell className="py-2 text-sm">{branch.name}</TableCell>;
}
