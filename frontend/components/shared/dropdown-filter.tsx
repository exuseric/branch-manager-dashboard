import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";
import { ChevronDown } from "lucide-react";

export default function DropdownFilter({ label, filters }: { label: string; filters?: [] }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="lg" className="max-w-36 w-full justify-between">
          {label}
          <ChevronDown size={18} className="ml-2 h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
    </DropdownMenu>
  );
}
