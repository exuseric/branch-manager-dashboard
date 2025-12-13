export type AgentStats = {
  totalLeads: number;
  contactedLeads: number;
  conversionRate: number;
  turnaroundDays: number;
}

export type AgentStatsFormatted = {
  title: string
  description: string
  detail: string
  trend: string
}