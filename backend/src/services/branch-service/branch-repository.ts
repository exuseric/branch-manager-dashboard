import { db } from "@/data/index.ts";
import type { BranchRequestState } from "@/types/branch-types.ts";
import type { Branch } from "@/types/types.ts";
import { BranchBuilder } from "./branch-service.ts";
import { buildBranchResult } from "./utils/branch-factory.ts";

export class BranchRepository {
  find(state: BranchRequestState) {
    const { where } = new BranchBuilder(state).build();
    const branch: Branch | undefined = db.branches.find((b: Branch) => b.id === Number(state.branchId));

    if (!branch) {
      throw new Error(`Branch with id ${state.branchId} not found`);
    }

    return Promise.resolve(buildBranchResult(branch, where));
  }

  findMany(state: BranchRequestState) {
    const { where } = new BranchBuilder(state).build();

    return Promise.resolve(db.branches.map((branch: Branch) => buildBranchResult(branch, where)));
  }
}
