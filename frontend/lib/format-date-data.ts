import { Lead } from "@/types";

export const toOrdinal = (n: number) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

export const formatDay = (date: string) => toOrdinal(new Date(date).getDate());

export const groupByDay = (leads: Lead[]) =>
  leads.reduce((acc, lead) => {
    const date = new Date(lead.createdAt);
    const key = date.toISOString().split("T")[0]; // yyyy-mm-dd

    acc[key] ??= [];
    acc[key].push(lead);

    return acc;
  }, {});
