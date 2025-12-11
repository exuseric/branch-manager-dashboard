import { Table, TableBody } from "@/components/ui/table";
import { ReactNode } from "react";

export default function DataTable({ children }: { children: ReactNode }) {
  return (
    <Table>
      <TableBody>{children}</TableBody>
    </Table>
  );
}
