import type { BranchQueryResult, BranchRequestState } from "@/types/branch-types.ts";
import type { Branch } from "@/types/types.ts";
import { filterByBranch } from "@/utils/filters.ts";
import { buildBranchStats } from "@/services/branch-service/utils/branch-factory.ts";

export function branchAggregator({ branch, where }: { branch: Branch; where: BranchRequestState }) {
  const result: BranchQueryResult = {};

  const branchData = {
    ...branch,
    stats: buildBranchStats(filterByBranch.leads(branch.id)),
  };

  Object.assign(result, { branch: branchData });

  if (where.includeAgents) {
    const agents = filterByBranch.agents(branch.id);
    Object.assign(result, { agents });
  }

  if (where.includeLeads) {
    const leads = filterByBranch.leads(branch.id);
    Object.assign(result, { leads });
  }

  if (where.includeProducts) {
    const leads = filterByBranch.leads(branch.id);
    const products = filterByBranch.products(leads);
    Object.assign(result, { products });
  }

  return result;
}
