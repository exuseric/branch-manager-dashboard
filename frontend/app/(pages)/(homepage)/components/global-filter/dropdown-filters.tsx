import DropdownFilter from "@/components/shared/dropdown-filter";
import { CalendarFilter } from "./calendar-filter";
import { getAgentsAction } from "@/app/(pages)/(homepage)/actions/actions";

export default async function DropdownFilters() {
  const data = await getAgentsAction()
  const agents = data.map(({ agent }) => agent)
  
  const filters = [{
    id: "agents-filter",
    label: "Agent",
    paramKey: "agentId",
    values: agents
  }]

  const allParamKeys = filters.map((f) => f.paramKey);

  return (
    <>
      <CalendarFilter />
      {filters.map((filter) => (
        <DropdownFilter key={filter.id} label={filter.label} filters={filter.values} paramKey={filter.paramKey} allParamKeys={allParamKeys} />
      ))}
    </>
  );
}
