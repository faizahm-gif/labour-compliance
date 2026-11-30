"use client"

import { toast } from "sonner"
import { EXAMPLE_PAYSLIP, PAYROLL_RUNS } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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

export function PayrollPanel({ canApprove }: { canApprove?: boolean }) {
  const run = PAYROLL_RUNS[0]
  const slip = EXAMPLE_PAYSLIP

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Run {run.id} <StatusBadge value={run.status} />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>{run.period}</p>
          <p>
            {run.contractorName} · {run.siteName}
          </p>
          <p>
            Gross <MoneyText paise={run.grossPaise} /> · Net{" "}
            <MoneyText paise={run.netPaise} />
          </p>
          {canApprove ? (
            <div className="flex gap-2 pt-2">
              <Button
                type="button"
                onClick={() =>
                  toast.message("Queued for API", {
                    description:
                      "Payroll approval is a server state machine. This UI does not lock a run.",
                  })
                }
              >
                Approve
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => toast.message("Cancel stays on the server")}
              >
                Cancel
              </Button>
            </div>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payslip — {slip.workerName}</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Calculation</TableHead>
                <TableHead>Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Base</TableCell>
                <TableCell>{slip.dayUnits} × ₹750</TableCell>
                <TableCell>
                  <MoneyText paise={slip.basePaise} />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Overtime</TableCell>
                <TableCell>(750 / 8) × 2 × 6 hours</TableCell>
                <TableCell>
                  <MoneyText paise={slip.otPaise} />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Gross</TableCell>
                <TableCell>—</TableCell>
                <TableCell>
                  <MoneyText paise={slip.grossPaise} />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>PF 12%</TableCell>
                <TableCell>on base, overtime excluded</TableCell>
                <TableCell>
                  <MoneyText paise={slip.pfPaise} />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>ESI 0.75%</TableCell>
                <TableCell>on gross, rounded up</TableCell>
                <TableCell>
                  <MoneyText paise={slip.esiPaise} />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Advance</TableCell>
                <TableCell>instalment</TableCell>
                <TableCell>
                  <MoneyText paise={slip.advancePaise} />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Net payable</TableCell>
                <TableCell>{slip.ruleVersion}</TableCell>
                <TableCell className="font-medium">
                  <MoneyText paise={slip.netPaise} />
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
