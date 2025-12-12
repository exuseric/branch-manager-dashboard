import { Button } from "@/components/ui/button";
import DropdownFilters from "./dropdown-filters";

export default function GlobalFilter() {
  return (
    <div className="global-filter default-banner flex-row! flex-wrap! gap-4!">
      <DropdownFilters />
      <Button variant="default" size="lg" className="w-full md:w-fit">
        Apply Filter
      </Button>
    </div>
  );
}
