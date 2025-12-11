import { Button } from "../ui/button";
import DropdownFilters from "./dropdown-filters";

export default function GlobalFilter() {
  return (
    <div className="global-filter bg-background py-4 px-12 w-full h-30 rounded-md border border-neutral-200 flex flex-row items-center justify-between">
      <DropdownFilters />
      <Button variant="default" size="lg">
        Apply Filter
      </Button>
    </div>
  );
}
