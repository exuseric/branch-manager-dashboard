import DropdownFilter from "@/components/shared/dropdown-filter";
import { CalendarFilter } from "./calendar-filter";
import { getAgentsAction, getBranchesAction } from "@/app/(pages)/(homepage)/actions/actions";

export default async function DropdownFilters() {
  const agentData = await getAgentsAction();
  const agents = agentData.map(({ agent }) => agent);

  const branchData = await getBranchesAction();
  const branches = branchData.map(({ branch }) => branch);

  const filters = [
    {
      id: "branches-filter",
      label: "Branch",
      paramKey: "branchId",
      values: branches,
    },
    {
      id: "agents-filter",
      label: "Agent",
      paramKey: "agentId",
      values: agents,
    },
    {
      id: "product-filter",
      label: "Product",
      paramKey: "productId",
      values: [],
    },
    {
      id: "segment-filter",
      label: "Segment",
      paramKey: "segmentId",
      values: [],
    },
  ];

  const allParamKeys = filters.map((f) => f.paramKey);

  return (
    <>
      <CalendarFilter />
      {filters.map((filter) => (
        <DropdownFilter
          key={filter.id}
          label={filter.label}
          filters={filter.values}
          paramKey={filter.paramKey}
          allParamKeys={allParamKeys}
        />
      ))}
    </>
  );
}
