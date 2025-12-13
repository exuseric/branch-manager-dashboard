import agentService from "@/services/agent-service/agent-service.ts";
import dashboardService from "@/services/dashboard-service/dashboard-service.ts";
import type { DashboardFilters } from "@/types.ts";
import { Hono } from "hono";
const dashboard = new Hono().basePath("/api/dashboard");

dashboard.get("/", async (c) => {
  const params = c.req.query() as DashboardFilters;
  const service = dashboardService();
  console.log(params)
  const data = await service.query(params);

  return c.json({ data }, 200);
});

dashboard.get("/agents/:agentId", async (c) => {
  const params = c.req.param()
  const service = agentService().find(Number(params.agentId));

  const data = await service.execute();

  return c.json({ data }, 200);
});


dashboard.get("/agents", async (c) => {

  const service = agentService().findMany()

  const data = await service.execute()

  return c.json({data}, 200)

})

dashboard.get("/agents/:agentId/leads", async (c) => {
  const params = c.req.param()
  const service = agentService().find(Number(params.agentId)).withLeads()

  const data = await service.execute();

  return c.json({data}, 200)
})

export default dashboard;
