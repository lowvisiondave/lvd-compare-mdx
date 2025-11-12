import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface DataTableProps {
  data: Array<Record<string, string | number>>;
  columns: string[];
}

/**
 * DataTable - demonstrates rendering large datasets with shadcn Table
 */
export function DataTable({ data, columns }: DataTableProps) {
  return (
    <div className="my-6">
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column}>{column}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row) => {
            const rowKey = `row-${columns.map((col) => row[col]).join("-")}`;
            return (
              <TableRow key={rowKey}>
                {columns.map((column) => (
                  <TableCell key={column}>{row[column]}</TableCell>
                ))}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
