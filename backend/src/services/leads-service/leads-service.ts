import { BaseStateManager } from "@/services/base-state-manager.ts";
import type { DashboardFilters as Filters } from "@/types.ts";
import { LeadsRepository } from "./leads-repository.ts";

const DEFAULT_STATE: Filters = {
  aggregateBy: "agent",
};

export class LeadsStateManager extends BaseStateManager<typeof DEFAULT_STATE> {
  byAgentId(id: Filters["agentId"]) {
    return this.with({ agentId: id });
  }

  get value() {
    return this.state;
  }
}

class LeadsService {
  constructor(private state = new LeadsStateManager(DEFAULT_STATE)) {}

  byAgentId(agentId: Filters["agentId"]) {
    return new LeadsService(this.state.byAgentId(agentId));
  }

  async get() {
    const state = this.state.value;

    const defaultKeys = Object.keys(DEFAULT_STATE);
    const currentKeys = Object.keys(state);

    const hasExtraState = currentKeys.length > defaultKeys.length;

    const repository = new LeadsRepository();
    return hasExtraState ? repository.findMany(state) : repository.findAll();
  }
}

export default function leadsService() {
  return new LeadsService();
}
