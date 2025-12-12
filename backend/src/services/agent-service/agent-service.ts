import type { Agent } from "@/types.ts";
import { filterByAgentId } from "@/utils/filters.ts";

class AgentRepository {
  async find(id: Agent["id"]) {
    const agent = await Promise.resolve(filterByAgentId(id));
    return agent;
  }
}

class AgentService {
  async find(id: Agent["id"]) {
    return new AgentRepository().find(id);
  }
}

export default function agentService() {
  return new AgentService();
}
