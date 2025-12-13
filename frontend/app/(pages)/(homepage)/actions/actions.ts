"use server";

import { fetchAgent, fetchAgents, fetchAgentStats, fetchAgentWithLeads, fetchFiltered } from "@/data-access/agents";
import {
  fetchBranch,
  fetchBranches,
  fetchBranchStats,
  fetchBranchWithAgents,
  fetchBranchWithLeads,
  fetchBranchWithProducts,
} from "@/data-access/branches";
import getCurrentUser from "@/lib/get-current-user";
import { Branch } from "@/types";
import { parseAsString } from "nuqs/server";

export async function getAgentStatsAction(agentId?: number | null) {
  let id;

  if (agentId) {
    id = agentId;
  } else {
    const { id: currentId } = await getCurrentUser();
    id = currentId;
  }

  return fetchAgentStats(id);
}

export async function getAgentWithLeads(agentId?: number | null) {
  let id;

  if (agentId) {
    id = agentId;
  } else {
    const { id: currentId } = await getCurrentUser();
    id = currentId;
  }

  return fetchAgentWithLeads(id);
}

export async function getCurrentAgentAction() {
  const { id } = await getCurrentUser();
  return fetchAgent(id);
}

export async function getAgentsAction() {
  return fetchAgents();
}

export async function getFilteredAction(searchParams: Record<string, string>) {
  const agentId = parseAsString.parse(searchParams.agentId);
  const branchId = parseAsString.parse(searchParams.branchId);
  const dateRange = parseAsString.parse(searchParams.dateRange);
  const params = new URLSearchParams();

  if (agentId && agentId !== "") params.set("agentId", agentId);
  if (branchId && branchId !== "") params.set("branchId", branchId);

  if (dateRange) {
    const [from, to] = dateRange.split("..");
    if (from) params.set("from", from);
    if (to) params.set("to", to);
  }

  return fetchFiltered(`?${params.toString()}`);
}

export async function getBranchStatsAction(branchId?: Branch["id"] | null) {
  let id;

  if (branchId) {
    id = branchId;
  } else {
    const { branchId } = await getCurrentUser();
    id = branchId;
  }

  return fetchBranchStats(id);
}

export async function getBranchesAction() {
  return fetchBranches();
}

export async function getBranchAction(branchId?: Branch["id"] | null) {
  let id;

  if (branchId) {
    id = branchId;
  } else {
    const { branchId } = await getCurrentUser();
    id = branchId;
  }

  return fetchBranch(id);
}

export async function getBranchWithLeadsAction(branchId?: Branch["id"] | null) {
  let id;

  if (branchId) {
    id = branchId;
  } else {
    const { branchId } = await getCurrentUser();
    id = branchId;
  }

  return fetchBranchWithLeads(id);
}

export async function getBranchWithAgentsAction(branchId?: Branch["id"] | null) {
  let id;

  if (branchId) {
    id = branchId;
  } else {
    const { branchId } = await getCurrentUser();
    id = branchId;
  }

  return fetchBranchWithAgents(id);
}

export async function getBranchWithProductsAction(branchId?: Branch["id"] | null) {
  let id;

  if (branchId) {
    id = branchId;
  } else {
    const { branchId } = await getCurrentUser();
    id = branchId;
  }

  return fetchBranchWithProducts(id);
}
