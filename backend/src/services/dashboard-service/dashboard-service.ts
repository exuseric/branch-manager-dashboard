import type { DashboardFilters } from "@/types.ts";
import leadsService from "@/services/leads-service/leads-service.ts";
import agentService from "@/services/agent-service/agent-service.ts";
import branchService from "@/services/branch-service/branch-service.ts";

/**
 * The Facade Service. It inspects the requested filters and delegates the task to the appropriate domain service (Agent, Branch, or Leads).
 */
class DashboardFacade {
  async query(filters: DashboardFilters = {}) {
    // Default: Find Many Leads
    const hasFilters = Object.keys(filters).length > 0;
    let results = []

    if (!hasFilters) {
      const data = await leadsService().get();
      return data;
    }

    
    if (filters.branchId) {
      const data = await branchService().find(filters.branchId).execute()

      results.push(data)
    }

    if (filters.agentId) {
      const data = await agentService().find(filters.agentId).execute()

      results.push(data)
    }
    
    return results
  }
}

// Public API
export default function dashboardService() {
  return new DashboardFacade();
}
