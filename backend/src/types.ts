export type SuccessResponse<T = void> = {
  success: true;
  message: string;
} & (T extends void ? {} : { data: T });

export type ErrorResponse = {
  success: false;
  error: string;
};

export type Agent = {
  id: number;
  name: string;
  branchId: string;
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

export type DashboardFilters = {
  agentId?: number;
  branchId?: number;
  productId?: number;
  leadId?: number;
  segment?: string;
  campaign?: string;
  startDate?: string;
  endDate?: string;
  search?: string;
  aggregateBy?: "branch" | "agent" | "product" | "status" | "country";
};
