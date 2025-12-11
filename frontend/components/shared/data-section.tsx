import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { ChartSectionHeader, Filters, Heading } from "./chart-section-header";

export function DataSection({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("border-r border-r-neutral-200 bg-background w-full chart-banner", className)}>{children}</div>
  );
}

export function LeftSection({ children, className }: { children?: ReactNode; className?: string }) {
  return <div className={cn("border-r border-r-neutral-200 p-4", className)}>{children}</div>;
}

export function RightSection({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("p-4", className)}>{children}</div>;
}

export function SectionHeader({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ChartSectionHeader className={cn("", className)}>
      <Heading>{children}</Heading>
    </ChartSectionHeader>
  );
}

export function SectionFilters({ children, className }: { children: ReactNode; className?: string }) {
  return <Filters className={cn("", className)}>{children}</Filters>;
}
