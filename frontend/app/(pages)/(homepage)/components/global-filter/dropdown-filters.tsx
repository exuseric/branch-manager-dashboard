import DropdownFilter from "@/components/shared/dropdown-filter";
import { CalendarFilter } from "./calendar-filter";

const filters = ["Agent", "Branch", "Product", "Segment", "Campaign"];

export default function DropdownFilters() {
  return (
    <>
      <CalendarFilter />
      {filters.map((filter, idx) => (
        <DropdownFilter key={idx} label={filter} />
      ))}
    </>
  );
}
