import type { Branch, BranchQueryResult } from "@/types/branch-types.ts";
import { branchAggregator } from "@/services/branch-service/utils/branch-aggregator.ts";
import type { Lead } from "@/types.ts";
import { contacedtLeads, conversionRate, turnaroundDays } from "@/utils/aggregators.ts";

export function buildBranchResult(
  branch: Branch,
  where: any
): BranchQueryResult {
  
  return branchAggregator({ branch, where })
}


export function buildBranchStats(leads: Lead[]) {
  return {
    totalLeads: leads.length,
    contactedLeads: contacedtLeads(leads),
    conversionRate: conversionRate(leads),
    turnaroundDays: turnaroundDays(leads),
  }
}
