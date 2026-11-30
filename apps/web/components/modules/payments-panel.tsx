"use client"

import { toast } from "sonner"
import { PAYMENTS } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { MoneyText } from "@/components/money-text"
import { StatusBadge } from "@/components/status-badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function PaymentsPanel({
  canReview,
  canConfirm,
}: {
  canReview?: boolean
  canConfirm?: boolean
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Worker</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Mode</TableHead>
          <TableHead>UTR</TableHead>
          <TableHead>Evidence</TableHead>
          <TableHead>Status</TableHead>
          <TableHead />
        </TableRow>
      </TableHeader>
      <TableBody>
        {PAYMENTS.map((row) => (
          <TableRow key={row.id}>
            <TableCell>{row.workerName}</TableCell>
            <TableCell>
              <MoneyText paise={row.amountPaise} />
            </TableCell>
            <TableCell>{row.mode}</TableCell>
            <TableCell className="font-mono text-xs">
              {row.utr ?? "—"}
            </TableCell>
            <TableCell>Level {row.evidenceLevel}</TableCell>
            <TableCell>
              <StatusBadge value={row.status} />
            </TableCell>
            <TableCell className="space-x-2">
              {canReview ? (
                <Button
                  size="sm"
                  variant="outline"
                  type="button"
                  onClick={() =>
                    toast.message("Review stays with Finance + rules engine", {
                      description:
                        "A language model cannot mark a payment verified.",
                    })
                  }
                >
                  Review
                </Button>
              ) : null}
              {canConfirm ? (
                <Button
                  size="sm"
                  type="button"
                  onClick={() =>
                    toast.success("Worker confirmation is recorded on the API")
                  }
                >
                  Confirm received
                </Button>
              ) : null}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
