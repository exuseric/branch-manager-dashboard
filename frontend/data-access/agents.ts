import { formatAgentStats } from "@/lib/format-agent-stats";
import { Agent, Stats } from "@/types";
import { cache } from "react";

class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public statusText: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const errorText = await res.text().catch(() => res.statusText);
    throw new ApiError(
      errorText || `API request failed with status ${res.status}`,
      res.status,
      res.statusText
    );
  }
  return res.json();
}

export const fetchAgent = cache(async (id: Agent["id"]) => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/agents/${id}`);
    const { data } = await handleResponse<{ data: unknown }>(res);
    return data;
  } catch (error) {
    console.error(`Failed to fetch agent ${id}:`, error);
    throw error;
  }
});

export const fetchAgentStats = async (id: Agent["id"]) => {
  try {
    const { agent } = await fetchAgent(id);
    return {
      formatted: formatAgentStats(agent.stats),
      unformatted: agent.stats as Stats,
    };
  } catch (error) {
    console.error(`Failed to fetch agent stats for ${id}:`, error);
    throw error;
  }
};

export const fetchAgents = cache(async () => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/agents`);
    const { data } = await handleResponse<{ data: unknown }>(res);
    return data;
  } catch (error) {
    console.error("Failed to fetch agents:", error);
    throw error;
  }
});

export const fetchAgentWithLeads = cache(async (id: Agent["id"]) => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/agents/${id}/leads`);
    const { data } = await handleResponse<{ data: unknown }>(res);
    return data;
  } catch (error) {
    console.error(`Failed to fetch agent leads for ${id}:`, error);
    throw error;
  }
});

export const fetchFiltered = async (filters: string) => {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/api/dashboard${filters}`;
    const res = await fetch(url);
    const { data } = await handleResponse<{ data: unknown }>(res);
    return data;
  } catch (error) {
    console.error("Failed to fetch filtered data:", error);
    throw error;
  }
};
