import ApplyFilter from "./apply-filter";
import DropdownFilters from "./dropdown-filters";

export default async function GlobalFilter() {
  return (
    <div className="global-filter default-banner flex-row! flex-wrap! gap-4!">
      <DropdownFilters />
      <ApplyFilter />
    </div>
  );
}
