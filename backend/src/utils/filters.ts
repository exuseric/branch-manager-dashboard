import { db } from "@/data/index.ts";
import type { Lead, Branch } from "@/types.ts";
import type { Agent } from "@/types/agent-types.ts";
import { contacedtLeads, conversionRate, turnaroundDays } from "@/utils/aggregators.ts";

export const filterByAgent = {
  agent: (id: Agent["id"]) => db.agents.find((agent) => agent.id === Number(id)),
  branch: (agentBranchId: Agent["branchId"]) => db.branches.filter((branch) => branch.id === Number(agentBranchId)),
  leads: (id: Agent["id"]) => db.leads.filter((lead) => lead.agentId === Number(id)),
  products: (leads: Lead[]) => db.products.filter((product) => leads.some((lead: Lead) => lead.productId === product.id))
}

export const filterByBranch = {
  branch: (id: Branch["id"]) => db.branches.find((branch) => branch.id === Number(id)),
  agents: (id: Branch["id"]) => db.agents.filter((agent) => agent.branchId === Number(id)),
  leads: (id: Branch["id"]) => {
    const branchAgentIds = db.agents.filter((agent) => agent.branchId === Number(id)).map((agent) => agent.id);
    return db.leads.filter((lead) => branchAgentIds.includes(lead.agentId));
  },
  products: (leads: Lead[]) => db.products.filter((product) => leads.some((lead: Lead) => lead.productId === product.id))
}

export function convertedLeads(leads: Lead[]) {
  return leads.filter((lead) => lead.status === "product/service sold" || lead.status === "closed");
}
