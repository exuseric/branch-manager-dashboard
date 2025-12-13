import type { Agent, AgentQueryResult } from "@/types/agent-types.ts";
import { agentAggregator } from "@/services/agent-service/utils/agent-aggregator.ts";
import type { Lead } from "@/types.ts";
import { contacedtLeads, conversionRate, turnaroundDays } from "@/utils/aggregators.ts";

export function buildAgentResult(
  agent: Agent,
  where: any
): AgentQueryResult {
  
  return agentAggregator({ agent, where })
}


export function buildAgentStats(leads: Lead[]) {
  return {
    totalLeads: leads.length,
    contactedLeads: contacedtLeads(leads),
    conversionRate: conversionRate(leads),
    turnaroundDays: turnaroundDays(leads),
  }
}
