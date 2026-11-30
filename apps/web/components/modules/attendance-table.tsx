import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { StatusBadge } from "@/components/status-badge"
import type { AttendanceRow } from "@/lib/mock-data"

export function AttendanceTable({ rows }: { rows: AttendanceRow[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Worker</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>OT (min)</TableHead>
          <TableHead>Method</TableHead>
          <TableHead>Exception</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={`${row.workerId}-${row.workDate}`}>
            <TableCell>{row.workerName}</TableCell>
            <TableCell className="font-mono">{row.workDate}</TableCell>
            <TableCell>
              <StatusBadge value={row.status} />
            </TableCell>
            <TableCell>{row.otMinutes}</TableCell>
            <TableCell>{row.method}</TableCell>
            <TableCell>
              {row.exception ? (
                <StatusBadge value={row.exception} />
              ) : (
                "—"
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
