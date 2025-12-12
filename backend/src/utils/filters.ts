import { db } from "@/data/index.ts";
import type { DashboardFilters, Lead } from "@/types.ts";
import { conversionRate, contacedtLeads, turnaroundDays } from "@/utils/aggregators.ts";

export function filterByAgentId(id: DashboardFilters["agentId"]) {
  const agent = db.agents.find((agent) => agent.id === Number(id));
  const branch = db.branches.filter((branch) => branch.id === Number(agent?.branchId));
  const leads = db.leads.filter((lead) => lead.agentId === Number(id));
  const products = db.products.filter((product) => leads.some((lead) => lead.productId === product.id));

  const result = {
    agent,
    branch,
    leads,
    products,
    totalLeads: leads.length,
    contactedLeads: contacedtLeads(leads),
    conversionRate: conversionRate(leads),
    turnaroundDays: turnaroundDays(leads),
  };
  return result;
}

export function convertedLeads(leads: Lead[]) {
  return leads.filter((lead) => lead.status === "product/service sold" || lead.status === "closed");
}
