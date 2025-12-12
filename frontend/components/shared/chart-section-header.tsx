import { Divide, Download } from "lucide-react";
import { Button } from "../ui/button";
import type { ReactNode } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "../ui/dropdown-menu";
import { cn } from "@/lib/utils";

export function ChartSectionHeader({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <header className={cn("flex w-full items-center justify-between gap-x-8", className)}>
      <div className="flex items-center gap-4 w-full">{children}</div>

      <div className="flex flex-row flex-wrap items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="icon">
              <Download size={18} />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuGroup>
              <DropdownMenuItem>Download JPEG Image</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuGroup>
              <DropdownMenuItem>Download XLS</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

export function Heading({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "text-lg font-normal capitalize flex flex-row flex-wrap justify-between items-center w-full",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Filters({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center flex-row max-sm:flex-wrap md:justify-end gap-4 w-fit", className)}>
      {children}
    </div>
  );
}
