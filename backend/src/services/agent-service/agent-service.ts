import type { Agent, AgentQueryResult, AgentRequestState } from "@/types/agent-types.ts";
import { BaseStateManager } from "../base-state-manager.ts";
import { AgentRepository } from "./agent-repository.ts";

const DEFAULT_AGENT_STATE = {
  agentId: 0,
  includeBranch: false,
  includeLeads: false,
  includeProducts: false
}

export class AgentBuilder {
  constructor(private state: AgentRequestState) { }

  build() {
    const where: AgentRequestState = {}
    if (this.state.includeLeads) {
      Object.assign(where, { includeLeads: this.state.includeLeads })
    }

    return {
      where
    }
  }

}


class AgentStateManager extends BaseStateManager<typeof DEFAULT_AGENT_STATE> {
  find(id: Agent["id"]) {
    return this.with({agentId: id})
  }

  withLeads() {
    return this.with({includeLeads: true})
  }
}



class AgentService {
  constructor(private state =  new AgentStateManager(DEFAULT_AGENT_STATE)) { }
  
  withLeads() {
    return new AgentService(this.state.withLeads())
  }
  
  find(id: Agent["id"]) {
    return new AgentService(this.state.find(id))
  }

  findMany() {
    return new AgentService();
  }

  async execute(): Promise<AgentQueryResult | AgentQueryResult[]> {
    const state = this.state.value
    const repository = new AgentRepository()

    if (state.agentId) {
      return repository.find(state)
    }

    return repository.findMany(state)
  }
}

export default function agentService() {
  return new AgentService();
}