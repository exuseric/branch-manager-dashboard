"use server";

import { fetchAgent, fetchAgents, fetchAgentStats, fetchFiltered } from "@/data-access/agents";
import getCurrentUser from "@/lib/get-current-user";
import { parseAsString } from "nuqs/server";

export async function getAgentStatsAction(agentId?: number | null) {
  let id;

  if (agentId) {
    id = agentId;
  } else {
    const { id: currentId } = await getCurrentUser();
    id = currentId;
  }

  // const {id} = await getCurrentUser(); //Mock a logged in user
  return fetchAgentStats(id);
}

export async function getCurrentAgentAction() {
  const { id } = await getCurrentUser(); //Mock a logged in user
  return fetchAgent(id);
}

export async function getAgentsAction() {
  return fetchAgents();
}

export async function getFilteredAction(searchParams: Record<string, string>) {
  const agentId = parseAsString.parse(searchParams.agentId);
  const dateRange = parseAsString.parse(searchParams.dateRange);
  const params = new URLSearchParams();

  if (agentId && agentId !== "") params.set("agentId", agentId);

  if (dateRange) {
    const [from, to] = dateRange.split("..");
    if (from) params.set("from", from);
    if (to) params.set("to", to);
  }

  return fetchFiltered(`?${params.toString()}`);
}
