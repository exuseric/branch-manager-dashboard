"use client";

import { formatDateRange } from "@/lib/format-date";
import { Calendar as CalendarIcon } from "lucide-react";
import { type DateRange } from "react-day-picker";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function CalendarFilter() {
  const [range, setRange] = useState<DateRange | undefined>();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" id="dates" className="min-w-36 w-max justify-between font-normal">
          {range?.from && range?.to
            ? formatDateRange(range.from, range.to, {
                today: new Date(),
              })
            : "Select date"}
          <CalendarIcon size={18} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <Calendar
          mode="range"
          selected={range}
          captionLayout="dropdown"
          onSelect={(range) => {
            setRange(range);
          }}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
