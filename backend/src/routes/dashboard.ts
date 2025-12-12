import { Hono } from "hono";
const dashboard = new Hono().basePath("/api/dashboard");
import dashboardService from "@/services/dashboard-service/dashboard-service.ts";
import type { DashboardFilters } from "@/types.ts";

dashboard.get("/", async (c) => {
  const params = c.req.query();
  const service = dashboardService();

  const data = await service.query(params);

  return c.json({ data }, 200);
});

export default dashboard;
