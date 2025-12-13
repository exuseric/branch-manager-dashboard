import { db } from "@/data/index.ts";
import type { Agent, AgentRequestState } from "@/types/agent-types.ts";
import { AgentBuilder } from "./agent-service.ts";
import { buildAgentResult } from "./utils/agent-factory.ts";

export class AgentRepository {
    find(state: AgentRequestState) {
        const { where } = new AgentBuilder(state).build()
        const agent: Agent | undefined = db.agents.find((a) => a.id === Number(state.agentId))
        
        if (!agent) {
            throw new Error(`Agent with id ${state.agentId} not found`);
        }
        
        return Promise.resolve(buildAgentResult(agent, where));
    }

    findMany(state: AgentRequestState) {
        const { where } = new AgentBuilder(state).build()

        return Promise.resolve(
            db.agents.map(agent => buildAgentResult(agent, where))
          );
    }
}