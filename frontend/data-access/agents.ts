import { formatAgentStats } from "@/lib/format-agent-stats";
import { Agent, Stats } from "@/types";
import { cache } from "react";

export const fetchAgent = cache(async (id: Agent["id"]) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/agents/${id}`);
  const { data } = await res.json();
  return data;
});

export const fetchAgentStats = async (id: Agent["id"]) => {
  const { agent } = await fetchAgent(id);

  return {
    formatted: formatAgentStats(agent.stats),
    unformatted: agent.stats as Stats,
  };
};

export const fetchAgents = cache(async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/agents`);
  const { data } = await res.json();
  return data;
});

export const fetchAgentWithLeads = cache(async (id: Agent["id"]) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/agents/${id}/leads`);
  const { data } = await res.json();
  return data;
});

export const fetchFiltered = async (filters: string) => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/api/dashboard${filters}`;
  const res = await fetch(url);
  const { data } = await res.json();
  console.log(data);
  return data;
};
