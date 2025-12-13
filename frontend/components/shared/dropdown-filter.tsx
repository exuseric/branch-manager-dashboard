"use client";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useFilterStore } from "@/store/filter-store";
import { ChevronDown } from "lucide-react";

export default function DropdownFilter({
  label,
  filters = [],
  paramKey,
  allParamKeys,
}: {
  label: string;
  filters: any[];
  paramKey: string;
  allParamKeys: string[];
}) {
  const selectedValue = useFilterStore((state) => state.filters[paramKey] ?? "");
  const setFilter = useFilterStore((state) => state.setFilter);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="lg" className="max-w-36 w-full justify-between">
          {label}
          <ChevronDown size={18} className="ml-2 h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="max-h-40">
        <RadioGroup value={selectedValue} onValueChange={(value) => setFilter(paramKey, value)}>
          {filters?.map((filter) => (
            <div className="flex items-center gap-3 p-2 hover:bg-muted rounded-md" key={filter.id}>
              <RadioGroupItem value={filter.id} id={filter.id} />
              <Label htmlFor={filter.id}>{filter.name}</Label>
            </div>
          ))}
        </RadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
