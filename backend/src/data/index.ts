import agents from "@/data/agents.json" with { type: "json" };
import branches from "@/data/branches.json" with { type: "json" };
import leads from "@/data/leads.json" with { type: "json" };
import products from "@/data/products.json" with { type: "json" };

export const db = {
  agents: agents.agents,
  branches: branches.branches,
  leads: leads.leads,
  products: products.products,
};
