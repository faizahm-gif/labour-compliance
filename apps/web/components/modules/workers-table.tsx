"use client"

import { useMemo, useState } from "react"
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
} from "@tanstack/react-table"
import type { WorkerRow } from "@/lib/mock-data"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { StatusBadge } from "@/components/status-badge"

const helper = createColumnHelper<WorkerRow>()

const columns = [
  helper.accessor("fullName", { header: "Name" }),
  helper.accessor("trade", { header: "Trade" }),
  helper.accessor("skillCategory", {
    header: "Skill",
    cell: (info) => info.getValue().replaceAll("_", " "),
  }),
  helper.accessor("status", {
    header: "Status",
    cell: (info) => <StatusBadge value={info.getValue()} />,
  }),
  helper.accessor("contractorName", { header: "Contractor" }),
  helper.accessor("aadhaarLast4", {
    header: "Aadhaar",
    cell: (info) => `•••• ${info.getValue()}`,
  }),
]

export function WorkersTable({ rows }: { rows: WorkerRow[] }) {
  const [q, setQ] = useState("")
  const data = useMemo(() => rows, [rows])
  const table = useReactTable({
    data,
    columns,
    state: { globalFilter: q },
    onGlobalFilterChange: setQ,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  })

  return (
    <div className="space-y-3">
      <Input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search name, trade, contractor"
        className="max-w-sm"
      />
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              {group.headers.map((header) => (
                <TableHead key={header.id}>
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
