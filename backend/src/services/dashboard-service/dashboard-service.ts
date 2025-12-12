import type { DashboardFilters } from "@/types.ts";
import leadsService from "@/services/leads-service/leads-service.ts";

/**
 * The Facade Service. It inspects the requested filters and delegates the task to the appropriate domain service (Agent, Branch, or Leads).
 */
class DashboardFacade {
  async query(filters: DashboardFilters = {}) {
    // Default: Find Many Leads
    const hasFilters = Object.keys(filters).length > 0;

    if (!hasFilters) {
      const data = await leadsService().get();
      return data;
    }

    let service = leadsService();
    if (filters.agentId) service = service.byAgentId(filters.agentId);

    return service.get();
  }
}

// Public API
export default function dashboardService() {
  return new DashboardFacade();
}
