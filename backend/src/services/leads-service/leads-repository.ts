import { db } from "@/data/index.ts";
import agentService from "@/services/agent-service/agent-service.ts";
import type { DashboardFilters } from "@/types.ts";

export class LeadsRepository {
  async findAll() {
    const [data] = await Promise.all([db]);
    return data;
  }

  async findMany(state: DashboardFilters) {
    let data = {};

    if (state.agentId) {
      const agent = await agentService().find(state.agentId);
      Object.assign(data, agent);
    }
    return data;
  }
}
