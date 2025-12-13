import { formatBranchStats } from "@/lib/format-branch-stats";
import { handleResponse } from "@/lib/handle-response";
import { Branch, Stats } from "@/types";
import { cache } from "react";

export const fetchBranch = cache(async (id: Branch["id"]) => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/branches/${id}`);
    const { data } = await handleResponse<{ data: unknown }>(res);
    return data;
  } catch (error) {
    console.error(`Failed to fetch branch ${id}:`, error);
    throw error;
  }
});

export const fetchBranchStats = cache(async (id: Branch["id"]): Promise<Stats> => {
  try {
    const { branch } = await fetchBranch(id);
    return branch.stats;
  } catch (error) {
    console.error(`Failed to fetch branch stats for ${id}:`, error);
    throw error;
  }
});

export const fetchBranches = cache(async (): Promise<Branch[]> => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/branches`);
    const { data } = await handleResponse<{ data: unknown }>(res);
    return data;
  } catch (error) {
    console.error("Failed to fetch branches:", error);
    throw error;
  }
});

export const fetchBranchWithLeads = cache(async (id: Branch["id"]) => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/branches/${id}/leads`);
    const { data } = await handleResponse<{ data: unknown }>(res);
    return data;
  } catch (error) {
    console.error(`Failed to fetch branch leads for ${id}:`, error);
    throw error;
  }
});

export const fetchBranchWithAgents = cache(async (id: Branch["id"]) => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/branches/${id}/agents`);
    const { data } = await handleResponse<{ data: unknown }>(res);
    return data;
  } catch (error) {
    console.error(`Failed to fetch branch agents for ${id}:`, error);
    throw error;
  }
});

export const fetchBranchWithProducts = cache(async (id: Branch["id"]) => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/branches/${id}/products`);
    const { data } = await handleResponse<{ data: unknown }>(res);
    return data;
  } catch (error) {
    console.error(`Failed to fetch branch products for ${id}:`, error);
    throw error;
  }
});
