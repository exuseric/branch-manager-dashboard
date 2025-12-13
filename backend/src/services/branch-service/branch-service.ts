import type { BranchQueryResult, BranchRequestState } from "@/types/branch-types.ts";
import type { Branch } from "@/types/types.ts";
import { BaseStateManager } from "../base-state-manager.ts";
import { BranchRepository } from "./branch-repository.ts";

const DEFAULT_BRANCH_STATE = {
  branchId: 0,
  includeAgents: false,
  includeLeads: false,
  includeProducts: false,
};

export class BranchBuilder {
  constructor(private state: BranchRequestState) {}

  build() {
    const where: BranchRequestState = {};
    if (this.state.includeLeads) {
      Object.assign(where, { includeLeads: this.state.includeLeads });
    }
    if (this.state.includeAgents) {
      Object.assign(where, { includeAgents: this.state.includeAgents });
    }
    if (this.state.includeProducts) {
      Object.assign(where, { includeProducts: this.state.includeProducts });
    }

    return {
      where,
    };
  }
}

class BranchStateManager extends BaseStateManager<typeof DEFAULT_BRANCH_STATE> {
  find(id: Branch["id"]) {
    return this.with({ branchId: id });
  }

  withLeads() {
    return this.with({ includeLeads: true });
  }

  withAgents() {
    return this.with({ includeAgents: true });
  }

  withProducts() {
    return this.with({ includeProducts: true });
  }
}

class BranchService {
  constructor(private state = new BranchStateManager(DEFAULT_BRANCH_STATE)) {}

  withLeads() {
    return new BranchService(this.state.withLeads());
  }

  withAgents() {
    return new BranchService(this.state.withAgents());
  }

  withProducts() {
    return new BranchService(this.state.withProducts());
  }

  find(id: Branch["id"]) {
    return new BranchService(this.state.find(id));
  }

  findMany() {
    return new BranchService();
  }

  async execute(): Promise<BranchQueryResult | BranchQueryResult[]> {
    const state = this.state.value;
    const repository = new BranchRepository();

    if (state.branchId) {
      return repository.find(state);
    }

    return repository.findMany(state);
  }
}

export default function branchService() {
  return new BranchService();
}
