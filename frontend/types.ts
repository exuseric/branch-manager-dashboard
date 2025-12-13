export type Stats = {
  totalLeads: number;
  contactedLeads: number;
  conversionRate: number;
  turnaroundDays: number;
};

export type StatsFormatted = {
  title: string;
  description: string;
  detail: string;
  trend: string;
};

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

export type BranchQueryResult = {
  branch?: Branch;
  agents?: Agent[];
  leads?: Lead[];
  products?: Product[];
};

export type Lead = {
  id: number;
  agentId: number;
  productId: number;
  customerName: string;
  status: string;
  createdAt: string;
  lastUpdated: string;
  notes: string;
  revenue: number;
  contactedAt?: string;
  convertedAt?: string;
  campaign?: string;
  contacted: boolean;
};

export type Branch = {
  id: number;
  name: string;
};

export type Product = {
  id: number;
  name: string;
  category: string;
  segment: string;
  avgProcessingTimeDays: number;
  revenuePerConversion: number;
};
