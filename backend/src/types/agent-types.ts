import type { Branch, Lead, Product } from "@/types.ts";

export type Agent = {
    id: number;
    name: string;
    branchId: number;
  };

export type AgentQueryResult = {
    agent?: Agent;
    branch?: Branch;
    leads?: Lead[];
    products?: Product[];
  };
  
  export type AgentManyBuilderResult = AgentQueryResult[];
  
  export type AgentRequestState = {
    agentId?: Agent["id"];
    includeBranch?: boolean;
    includeLeads?: boolean;
    includeProducts?: boolean;
  }