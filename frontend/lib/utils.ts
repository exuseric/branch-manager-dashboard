import { Lead } from "@/types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { groupByDay, toOrdinal } from "./format-date-data";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateTickSteps(maxY: number, targetTicks = 5) {
  if (maxY <= 0) return 1;

  const roughStep = maxY / targetTicks;
  const magnitude = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const residual = roughStep / magnitude;

  let niceResidual;
  if (residual <= 1) niceResidual = 1;
  else if (residual <= 2) niceResidual = 2;
  else if (residual <= 5) niceResidual = 5;
  else niceResidual = 10;

  return niceResidual * magnitude;
}

export function getDonutChartData(leads: Lead[]) {
  const counts = leads?.reduce<Record<string, number>>((acc, lead) => {
    acc[lead.status] = (acc[lead.status] || 0) + 1;
    return acc;
  }, {});

  const COLORS: Record<string, string> = {
    open: "var(--chart-1)",
    closed: "var(--chart-2)",
    "product/service sold": "var(--chart-3)",
    "to callback later": "var(--chart-4)",
  };

  return Object?.entries(counts).map(([status, value]) => ({
    id: status,
    label: status.charAt(0).toUpperCase() + status.slice(1),
    value,
    color: COLORS[status],
  }));
}
export function getLeadsConversionData(leads: Lead[]) {
  const groupedByDay = groupByDay(leads);
  const sortedDays = Object.keys(groupedByDay).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());

  const leadsSeries = sortedDays.map((date) => ({
    x: toOrdinal(new Date(date).getDate()),
    y: groupedByDay[date].length,
  }));

  const conversionSeries = sortedDays.map((date) => {
    const dayLeads = groupedByDay[date];
    const converted = dayLeads.filter(
      (lead: Lead) => lead.contacted === true || lead.status === "closed" || lead.status === "product/service sold",
    ).length;
    return {
      x: toOrdinal(new Date(date).getDate()),
      y: Math.round((converted / dayLeads.length) * 100), // percentage
    };
  });

  return [
    {
      id: "Leads",
      color: "var(--chart-1)",
      data: leadsSeries,
    },
    {
      id: "Conversion rate",
      color: "var(--chart-5)",
      data: conversionSeries,
    },
  ];
}

export function getLeadsRevenueData(leads: Lead[]) {
  const groupedByDay = groupByDay(leads);
  const sortedDays = Object.keys(groupedByDay).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());

  const leadsSeries = sortedDays.map((date) => ({
    x: toOrdinal(new Date(date).getDate()),
    y: groupedByDay[date].length,
  }));

  const revenueSeries = sortedDays.map((date) => {
    const dayLeads = groupedByDay[date];
    const converted = dayLeads.filter(
      (lead: Lead) =>
        (lead.contacted === true || lead.status === "closed" || lead.status === "product/service sold") &&
        lead.revenue > 0,
    );
    const revenue = converted.reduce((acc, lead) => acc + lead.revenue, 0);

    return {
      x: toOrdinal(new Date(date).getDate()),
      y: revenue,
    };
  });

  return [
    {
      id: "Leads",
      color: "var(--chart-4)",
      data: leadsSeries,
    },
    {
      id: "Revenue",
      color: "var(--chart-1)",
      data: revenueSeries,
    },
  ];
}
