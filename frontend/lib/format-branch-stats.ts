import type { Stats } from "@/types";

export function formatBranchStats(data: Stats) {
  const stats = [
    {
      title: `${data.turnaroundDays} (days)`,
      description: "Turn around time",
      detail: `Was 0(min) 31 days ago`,
      trend: data.turnaroundDays < 2 ? "up" : "down",
    },
    {
      title: `${data.conversionRate}%`,
      description: "Conversion Rate",
      detail: `Was 0(%) 31 days ago`,
      trend: data.conversionRate > 40 ? "up" : "down",
    },
    {
      title: `${data.contactedLeads}`,
      description: "Total Leads",
      detail: `No change from 31 days ago`,
      trend: data.contactedLeads > 0 ? "up" : "down",
    },
    {
      title: `${data.totalLeads}`,
      description: "Total Leads",
      detail: `No change from 31 days ago`,
      trend: data.totalLeads > 0 ? "up" : "down",
    },
  ];

  return stats;
}
