import type { Agent, AgentQueryResult, AgentRequestState } from "@/types/agent-types.ts";
import { filterByAgent } from "@/utils/filters.ts";
import { buildAgentStats } from "@/services/agent-service/utils/agent-factory.ts";

export function agentAggregator({agent, where}:{agent: Agent, where: AgentRequestState}) {
  const result: AgentQueryResult = {};

  const agentData = {
    ...agent,
    stats: buildAgentStats(filterByAgent.leads(agent.id))
  }

  Object.assign(result, {agent: agentData})

  if (where.includeLeads) {
    const leads = filterByAgent.leads(agent.id)
    Object.assign(result, {leads})
  }

  return result;
}
