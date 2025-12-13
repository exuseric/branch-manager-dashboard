import type { Branch, Lead, Product } from "@/types/types.ts";
import type { Agent } from "@/types/agent-types.ts";

export type BranchQueryResult = {
  branch?: Branch;
  agents?: Agent[];
  leads?: Lead[];
  products?: Product[];
};

export type BranchManyBuilderResult = BranchQueryResult[];

export type BranchRequestState = {
  branchId?: Branch["id"];
  includeAgents?: boolean;
  includeLeads?: boolean;
  includeProducts?: boolean;
};
