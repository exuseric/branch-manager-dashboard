import { Button } from "@/components/ui/button";
import DropdownFilters from "./dropdown-filters";

export default function GlobalFilter() {
  return (
    <div className="global-filter default-banner">
      <DropdownFilters />
      <Button variant="default" size="lg">
        Apply Filter
      </Button>
    </div>
  );
}
