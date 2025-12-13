import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import formatCurrency from "@/lib/format-currency";
import { TrendDownIcon, TrendUpIcon } from "@phosphor-icons/react/dist/ssr";
import { EllipsisVertical } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";
import { getBranchWithAgentsAction } from "@/app/(pages)/(homepage)/actions/actions";

export default async function TabTable({ data }) {
  const branchAgent = await getBranchWithAgentsAction();
  console.log(branchAgent);

  const branchRankings = data.map((agent) => ({
    id: agent.id,
    agentName: agent.agentName,
    target: formatCurrency(agent.branch.target),
    realised: formatCurrency(agent.branch.realised),
    trend: agent.branch.trend,
  }));

  const countryRankings = data.map((agent) => ({
    id: agent.id,
    agentName: agent.agentName,
    target: formatCurrency(agent.country.target),
    realised: formatCurrency(agent.country.realised),
    trend: agent.country.trend,
  }));

  return (
    <Tabs defaultValue="agent" className="w-full bg-background">
      <TabsList className="w-full">
        <TabsTrigger value="agent" className="w-full">
          Branch Agent Ranking
        </TabsTrigger>
        <TabsTrigger value="country" className="w-full">
          Country Ranking
        </TabsTrigger>
      </TabsList>
      <TabsContent value="agent">
        <Table>
          <TableBody>
            {branchRankings.map((data) => (
              <TableRow key={data.id} className="px-4">
                <TableCell className="font-medium">{data.agentName}</TableCell>
                <TableCell className="py-2">
                  <div className="flex flex-row items-center justify-start gap-x-1">
                    <span>Target {data.target}</span>
                    <span className="text-badge-green">
                      <TrendUpIcon weight="fill" size={18} />
                    </span>
                  </div>
                </TableCell>
                <TableCell className="py-2">
                  <div className="flex flex-row items-center justify-start gap-x-1">
                    <span>Realised {data.realised}</span>
                    <span className="text-destructive">
                      <TrendDownIcon weight="fill" size={18} />
                    </span>
                  </div>
                </TableCell>
                <TableCell className="py-2">
                  <Button variant="ghost" size="icon">
                    <EllipsisVertical size={18} />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TabsContent>
      <TabsContent value="country">
        <Table>
          <TableBody>
            {countryRankings.map((data) => (
              <TableRow key={data.id} className="px-4">
                <TableCell className="font-medium">{data.agentName}</TableCell>
                <TableCell className="py-2">
                  <div className="flex flex-row items-center justify-start gap-x-1">
                    <span>Target {data.target}</span>
                    <span className="text-badge-green">
                      <TrendUpIcon weight="fill" size={18} />
                    </span>
                  </div>
                </TableCell>
                <TableCell className="py-2">
                  <div className="flex flex-row items-center justify-start gap-x-1">
                    <span>Realised {data.realised}</span>
                    <span className="text-destructive">
                      <TrendDownIcon weight="fill" size={18} />
                    </span>
                  </div>
                </TableCell>
                <TableCell className="py-2">
                  <Button variant="ghost" size="icon">
                    <EllipsisVertical size={18} />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TabsContent>
    </Tabs>
  );
}
