import type { Lead } from "@/types.ts";
import type { Agent, AgentRequestState } from "@/types/agent-types.ts";
import { convertedLeads } from "@/utils/filters.ts";

export function conversionRate(leads: Lead[]): number {
  const totalLeads = leads.length;
  if (totalLeads === 0) return 0;

  const converted = convertedLeads(leads).length;

  const rate = ((converted / totalLeads) * 100).toFixed(2);

  return parseFloat(rate);
}

export function contacedtLeads(leads: Lead[]) {
  return leads.filter((lead) => lead.contacted).length;
}

export function turnaroundDays(leads: Lead[]) {
  // Filter only converted leads
  const converted = convertedLeads(leads);
  if (converted.length === 0) return 0;

  const totalDays = converted.reduce((sum, lead) => {
    // skip if no closed date
    if (!lead.lastUpdated) return sum;

    const created = new Date(lead.createdAt);
    const closed = new Date(lead.lastUpdated);
    const diffDays = (closed.getTime() - created.getTime()) / (1000 * 60 * 60 * 24);
    return sum + diffDays;
  }, 0);

  return +(totalDays / converted.length).toFixed(2);
}



