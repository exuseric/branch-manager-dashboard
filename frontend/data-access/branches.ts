import { formatBranchStats } from "@/lib/format-branch-stats";
import { Branch, Stats } from "@/types";
import { cache } from "react";

export const fetchBranch = cache(async (id: Branch["id"]) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/branches/${id}`);
  const { data } = await res.json();
  return data;
});

export const fetchBranchStats = cache(async (id: Branch["id"]): Promise<Stats> => {
  const { branch } = await fetchBranch(id);
  return branch.stats;
});

export const fetchBranches = cache(async (): Promise<Branch[]> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/branches`);
  const { data } = await res.json();
  return data;
});

export const fetchBranchWithLeads = cache(async (id: Branch["id"]) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/branches/${id}/leads`);
  const { data } = await res.json();
  return data;
});

export const fetchBranchWithAgents = cache(async (id: Branch["id"]) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/branches/${id}/agents`);
  const { data } = await res.json();
  return data;
});

export const fetchBranchWithProducts = cache(async (id: Branch["id"]) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/branches/${id}/products`);
  const { data } = await res.json();
  return data;
});
